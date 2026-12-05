// Stripe zonder extra pakket: de REST-API met fetch, en de controle van webhook-handtekeningen met crypto.
import crypto from 'node:crypto';

// Stripe verwacht formuliervelden, ook voor geneste waarden: line_items[0][price]=...
function formEncode(obj, prefix = '', out = new URLSearchParams()) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined || value === null) continue;
    const name = prefix ? `${prefix}[${key}]` : key;
    if (typeof value === 'object') formEncode(value, name, out);
    else out.append(name, String(value));
  }
  return out;
}

export function hasStripe() {
  return !!process.env.STRIPE_SECRET_KEY;
}

export async function stripe(path, params, method = 'POST') {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('STRIPE_SECRET_KEY ontbreekt in Vercel Environment Variables.');
  const response = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: method === 'GET' ? undefined : formEncode(params || {})
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.error?.message || `Stripe-fout (${response.status})`);
  return data;
}

// Controleert of een webhook echt van Stripe komt (header Stripe-Signature: t=...,v1=...).
export function verifyStripeSignature(rawBody, header, secret, toleranceSeconds = 300) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(
    String(header)
      .split(',')
      .map(p => p.split('='))
      .filter(p => p.length === 2)
  );
  const signatures = String(header)
    .split(',')
    .filter(p => p.startsWith('v1='))
    .map(p => p.slice(3));
  const timestamp = Number(parts.t);
  if (!timestamp || !signatures.length) return false;
  if (Math.abs(Date.now() / 1000 - timestamp) > toleranceSeconds) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${timestamp}.${rawBody}`, 'utf8').digest('hex');
  return signatures.some(sig => {
    const a = Buffer.from(sig, 'hex');
    const b = Buffer.from(expected, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

// Lees de ruwe body (nodig voor de handtekening). Lokaal zet local-server.mjs hem al klaar in req.rawBody.
export async function readRawBody(req) {
  if (typeof req.rawBody === 'string') return req.rawBody;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

// Abonnementen. Persoonlijk: month, quarter, year. Teams: team5/10/25 met _month, _quarter of _year.
// De prijs-ID's in Vercel (STRIPE_PRICE_MONTH, STRIPE_PRICE_TEAM10_YEAR, ...) en hieronder zijn de oude prijzen:
// lopende abonnementen houden die (er verandert nooit stil iets). Nieuwe abonnementen rekenen af met PLAN_PRICES,
// op hetzelfde Stripe-product, met de periode in de metadata (plan).
export const TEAM_SEATS = { team5: 5, team10: 10, team25: 25 };
export const PERIODS = ['month', 'quarter', 'year'];
const PLAN_ENV = {
  month: 'STRIPE_PRICE_MONTH',
  year: 'STRIPE_PRICE_YEAR',
  ...Object.fromEntries(
    Object.keys(TEAM_SEATS).flatMap(t => [
      [`${t}_month`, `STRIPE_PRICE_${t.toUpperCase()}_MONTH`],
      [`${t}_year`, `STRIPE_PRICE_${t.toUpperCase()}_YEAR`]
    ])
  )
};

// Prijzen voor nieuwe abonnementen, in centen per betaling (2026-12-05). Per maand en per 3 maanden komt er per
// betaling TRANSACTION_FEE_CENTS bij (de kosten van Stripe), als aparte regel op de factuur.
export const PLAN_PRICES = {
  month: 299,
  quarter: 849,
  year: 2999,
  team5_month: 899,
  team5_quarter: 2549,
  team5_year: 8999,
  team10_month: 1499,
  team10_quarter: 4249,
  team10_year: 14999,
  team25_month: 2999,
  team25_quarter: 8499,
  team25_year: 29999
};
export const TRANSACTION_FEE_CENTS = 29;

// Periode van een abonnement: 'month', 'quarter' of 'year' ("team10_quarter" → 'quarter', "month" → 'month').
export function periodOf(plan) {
  const p = String(plan || '');
  return PERIODS.find(x => p === x || p.endsWith('_' + x)) || '';
}

export function isPlan(plan) {
  return Object.hasOwn(PLAN_PRICES, plan);
}

// Organisaties hebben eigen producten in Stripe ("Savour Organisatie 5/10/25"), zodat klanten op de betaalpagina
// die naam zien in plaats van "Savour Pro". Prijs-ID's zijn geen geheim; deze gaan vóór Vercel.
const ORGANISATION_PRICES = {
  team5_month: 'price_1UVGde2HVpd6qtqkzsNQ3Hu5',
  team5_year: 'price_1UVGeA2HVpd6qtqkseOHiGOn',
  team10_month: 'price_1UVGfd2HVpd6qtqk9BAweKk6',
  team10_year: 'price_1UVGgT2HVpd6qtqk2kLH8gkl',
  team25_month: 'price_1UVGfv2HVpd6qtqk5hIXOQfR',
  team25_year: 'price_1UVGhs2HVpd6qtqkh1xgthy9'
};

// De oude prijs-ID van een abonnement (lopende abonnementen en om het Stripe-product te vinden).
function oldPriceFor(plan) {
  return ORGANISATION_PRICES[plan] || process.env[PLAN_ENV[plan]];
}
function familyPrices(plan) {
  const family = String(plan).includes('_') ? String(plan).split('_')[0] : '';
  return (family ? [`${family}_month`, `${family}_year`] : ['month', 'year']).map(oldPriceFor).filter(Boolean);
}

// Het Stripe-product (Savour Pro of Savour Organisatie 5/10/25), gevonden via een bestaande prijs van dat product.
const productCache = {};
async function productFor(plan) {
  const priceId = familyPrices(plan)[0];
  if (!priceId) return null;
  if (!productCache[priceId])
    productCache[priceId] = (await stripe(`prices/${encodeURIComponent(priceId)}`, null, 'GET')).product;
  return productCache[priceId];
}

// Eén product "Transactiekosten" voor de €0,29 per betaling. Bestaat het nog niet, dan maakt Savour het aan.
let feeProduct = process.env.STRIPE_FEE_PRODUCT || '';
async function transactionFeeProduct() {
  if (feeProduct) return feeProduct;
  const query = encodeURIComponent("metadata['savour']:'transactiekosten'");
  const found = await stripe(`products/search?query=${query}`, null, 'GET');
  feeProduct =
    found?.data?.[0]?.id ||
    (await stripe('products', { name: 'Transactiekosten', metadata: { savour: 'transactiekosten' } })).id;
  return feeProduct;
}

const RECURRING = {
  month: { interval: 'month', interval_count: 1 },
  quarter: { interval: 'month', interval_count: 3 },
  year: { interval: 'year', interval_count: 1 }
};

// De regels op de betaalpagina van een nieuw abonnement: het abonnement zelf en, per maand en per 3 maanden,
// de transactiekosten als aparte regel. null als dit soort abonnement nog niet in Stripe staat.
export async function lineItemsFor(plan) {
  if (!isPlan(plan)) return null;
  const product = await productFor(plan);
  if (!product) return null;
  const recurring = RECURRING[periodOf(plan)];
  const items = [{ price_data: { currency: 'eur', product, unit_amount: PLAN_PRICES[plan], recurring }, quantity: 1 }];
  if (periodOf(plan) !== 'year')
    items.push({
      price_data: {
        currency: 'eur',
        product: await transactionFeeProduct(),
        unit_amount: TRANSACTION_FEE_CENTS,
        recurring
      },
      quantity: 1
    });
  return items;
}

// Welke abonnementen kunnen nu worden afgerekend (het product staat in Stripe)? Alleen namen, geen waarden.
export function configuredPlans() {
  return hasStripe() ? Object.keys(PLAN_PRICES).filter(plan => familyPrices(plan).length > 0) : [];
}

// Oude prijs-ID → abonnement (ook de oude organisatieprijzen uit Vercel, voor abonnementen die daarop lopen).
export function planForPrice(priceId) {
  if (!priceId) return null;
  return Object.keys(PLAN_ENV).find(plan => oldPriceFor(plan) === priceId) || null;
}

// Welk abonnement is dit? Nieuwe abonnementen dragen het in de metadata, oude herkennen we aan de prijs.
export function planForSubscription(sub) {
  if (isPlan(sub?.metadata?.plan)) return sub.metadata.plan;
  for (const item of sub?.items?.data || []) {
    const plan = planForPrice(item?.price?.id);
    if (plan) return plan;
  }
  return null;
}

// Prijs per maand in euro's (zonder transactiekosten), voor de omzet in het beheerscherm. Oude jaarabonnementen
// kostten iets minder (€29, €89, €149, €299); voor een schatting maakt dat niet uit.
export const PLAN_MONTHLY_EUR = Object.fromEntries(
  Object.entries(PLAN_PRICES).map(([plan, cents]) => [
    plan,
    cents / 100 / { month: 1, quarter: 3, year: 12 }[periodOf(plan)]
  ])
);
