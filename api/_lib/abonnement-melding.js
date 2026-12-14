// Melding aan de eigenaar (contact@savour.page) als iemand een abonnement neemt of opzegt. Wordt aangeroepen
// vanuit api/stripe-webhook.js. Een mislukte melding mag het verwerken van een betaling nooit tegenhouden: alle
// fouten worden hier opgevangen.
import { stripe, planForSubscription, periodOf, TEAM_SEATS } from './stripe.js';
import { select } from './supabase-admin.js';
import { sendMail, SAVOUR_CONTACT } from './mail.js';
import { pushAdmin } from './push.js';

const esc = v =>
  String(v ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

const PERIOD_NAME = { month: 'per maand', quarter: 'per 3 maanden', year: 'per jaar' };

// "Savour Pro per maand", "Savour Zakelijk 5 plekken per jaar".
function planName(plan) {
  const p = String(plan || '');
  const team = p.match(/^(team\d+)_/);
  const period = PERIOD_NAME[periodOf(p)] || '';
  if (team) return `Savour Zakelijk ${TEAM_SEATS[team[1]]} plekken ${period}`.trim();
  return p ? `Savour Pro ${period}`.trim() : 'Onbekend abonnement';
}

// Wat Stripe als reden meegeeft bij opzeggen via het klantportaal.
const FEEDBACK = {
  too_expensive: 'te duur',
  missing_features: 'mist functies',
  switched_service: 'overgestapt naar iets anders',
  unused: 'gebruikt het niet',
  customer_service: 'klantenservice',
  too_complex: 'te ingewikkeld',
  low_quality: 'kwaliteit',
  other: 'anders'
};

const money = cents => (cents == null ? '' : `€ ${(cents / 100).toFixed(2).replace('.', ',')}`);
const day = unix =>
  unix
    ? new Date(unix * 1000).toLocaleDateString('nl-NL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Europe/Amsterdam'
      })
    : '';

// Wat Stripe echt rekent per betaling (lopende abonnementen houden hun oude prijs), zonder transactiekosten.
function priceOf(sub) {
  const item = (sub?.items?.data || []).find(i => i?.price?.recurring) || sub?.items?.data?.[0];
  return item?.price?.unit_amount ?? null;
}

// Hoeveel betaalde abonnementen er nu lopen (persoonlijk en organisaties), zonder de opgezegde.
async function runningCount() {
  const live = 'status=in.(active,trialing,past_due)&stripe_subscription_id=not.is.null&select=cancel_at_period_end';
  const [subs, orgs] = await Promise.all([
    select('subscriptions', live).catch(() => null),
    select('organizations', live).catch(() => null)
  ]);
  if (!subs || !orgs) return null;
  return [...subs, ...orgs].filter(r => !r.cancel_at_period_end).length;
}

async function whoIs(sub, userId, session) {
  let email = session?.customer_details?.email || session?.customer_email || '';
  let name = session?.customer_details?.name || '';
  if (userId) {
    const [profile] = await select('profiles', `id=eq.${encodeURIComponent(userId)}&select=name`).catch(() => []);
    name = profile?.name || name;
  }
  if (!email && sub?.customer) {
    const customer = await stripe(`customers/${sub.customer}`, null, 'GET').catch(() => null);
    email = customer?.email || '';
    name = name || customer?.name || '';
  }
  return { name, email };
}

// kind: 'nieuw' (afgerekend), 'opgezegd' (loopt nog tot het einde van de periode), 'teruggedraaid' (opzegging
// ingetrokken) of 'afgelopen' (abonnement is gestopt).
export async function notifySubscriptionChange(kind, { sub, userId, session, intake } = {}) {
  try {
    const plan = planForSubscription(sub);
    const what = intake ? 'Import service' : planName(plan);
    const { name, email } = await whoIs(sub, userId, session);
    const who = name ? `${name}${email ? ` (${email})` : ''}` : email || 'onbekend account';
    const endsAt =
      sub?.cancel_at ||
      (sub?.cancel_at_period_end ? (sub?.current_period_end ?? sub?.items?.data?.[0]?.current_period_end) : null);
    const reason = [
      FEEDBACK[sub?.cancellation_details?.feedback] || sub?.cancellation_details?.feedback,
      sub?.cancellation_details?.comment
    ]
      .filter(Boolean)
      .join(' – ');
    const titles = {
      nieuw: `Nieuw abonnement: ${what}`,
      opgezegd: `Abonnement opgezegd: ${what}`,
      teruggedraaid: `Opzegging ingetrokken: ${what}`,
      afgelopen: `Abonnement afgelopen: ${what}`
    };
    const rows = [
      ['Wie', who],
      ['Abonnement', what],
      ['Prijs', priceOf(sub) != null ? `${money(priceOf(sub))} ${PERIOD_NAME[periodOf(plan)] || ''}`.trim() : ''],
      ['Loopt nog tot', kind === 'opgezegd' ? day(endsAt) : ''],
      ['Reden', kind === 'opgezegd' || kind === 'afgelopen' ? reason || 'niet opgegeven' : '']
    ].filter(([, v]) => v);
    const count = await runningCount();
    if (count != null) rows.push(['Lopende betaalde abonnementen nu', String(count)]);
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;line-height:1.5">
<p style="margin:0 0 14px"><strong>${esc(titles[kind])}</strong></p>
<table style="border-collapse:collapse">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:3px 16px 3px 0;color:#777;vertical-align:top">${esc(k)}</td><td style="padding:3px 0">${esc(v)}</td></tr>`
      )
      .join('')}</table>
<p style="margin:18px 0 0;color:#777;font-size:13px">Alles staat in /admin → Financiën en in Stripe.</p></div>`;
    const text = `${titles[kind]}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nAlles staat in /admin → Financiën en in Stripe.`;
    // Pop-upmelding voor de beheerder bij een nieuwe betalende gebruiker (api/_lib/push.js).
    if (kind === 'nieuw')
      await pushAdmin({
        title: intake ? 'Import service betaald' : 'Nieuwe betalende gebruiker',
        body: `${who} · ${what}`,
        url: '/admin#financien',
        tag: 'betaald'
      });
    await sendMail({ to: SAVOUR_CONTACT, subject: `Savour: ${titles[kind]}`, html, text });
  } catch (error) {
    console.error('Melding abonnement', error);
  }
}
