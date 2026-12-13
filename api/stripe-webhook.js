// Stripe meldt hier betalingen en wijzigingen in abonnementen. Alleen meldingen met een geldige
// handtekening (STRIPE_WEBHOOK_SECRET) worden verwerkt; daarna wordt public.subscriptions bijgewerkt.
//
// Instellen in Stripe → Developers → Webhooks → Add endpoint: https://savour.page/api/stripe-webhook
// met de gebeurtenissen checkout.session.completed en customer.subscription.created/updated/deleted.
import { stripe, verifyStripeSignature, readRawBody, planForSubscription, TEAM_SEATS } from './_lib/stripe.js';
import { upsertSubscription, findSubscriptionByCustomer, update, select } from './_lib/supabase-admin.js';
import { sendMail, thankYouMail } from './_lib/mail.js';
import { applyPendingReferralDays } from './_lib/referral-reward.js';
import { notifySubscriptionChange } from './_lib/abonnement-melding.js';

// De ruwe body is nodig voor de handtekening, dus niet automatisch laten omzetten.
export const config = { api: { bodyParser: false } };

async function applySubscription(sub, userId) {
  if (!userId) return;
  const item = sub.items?.data?.[0];
  // Nieuwere Stripe-versies zetten de periode op het abonnementsitem, oudere op het abonnement zelf.
  const periodEnd = sub.current_period_end ?? item?.current_period_end;
  // Opzeggen: oudere Stripe-versies zetten cancel_at_period_end, nieuwere vullen cancel_at (de einddatum).
  const endsAt = sub.cancel_at || (sub.cancel_at_period_end ? periodEnd : null);
  const until = endsAt || periodEnd ? new Date((endsAt || periodEnd) * 1000).toISOString() : null;
  // Savour Zakelijk: het team bijwerken, niet het persoonlijke abonnement.
  if (sub.metadata?.organization_id) {
    const plan = planForSubscription(sub);
    await update('organizations', `id=eq.${encodeURIComponent(sub.metadata.organization_id)}`, {
      status: sub.status,
      ...(plan ? { plan, seats: TEAM_SEATS[plan.split('_')[0]] } : {}),
      stripe_subscription_id: sub.id,
      current_period_end: until,
      cancel_at_period_end: !!endsAt,
      updated_at: new Date().toISOString()
    });
    return;
  }
  await upsertSubscription({
    user_id: userId,
    status: sub.status,
    plan: planForSubscription(sub) || 'month',
    stripe_customer_id: sub.customer,
    stripe_subscription_id: sub.id,
    current_period_end: until,
    cancel_at_period_end: !!endsAt
  });
  await applyPaymentDue(sub, userId);
}

// Betaling mislukt (past_due): bewaren sinds wanneer de factuur openstaat en de betaallink van Stripe. De app
// toont dan een melding met een knop naar de factuur; na 3 dagen staat Pro op pauze tot de betaling rond is
// (supabase/2026-12-10-betaling-mislukt.sql). Apart bijgewerkt en fouten opgevangen: zonder die SQL of als
// Stripe even niet antwoordt, mag het abonnement zelf nooit blijven hangen.
async function applyPaymentDue(sub, userId) {
  try {
    let due = { payment_due_since: null, invoice_url: null };
    if (sub.status === 'past_due') {
      const invoiceId = typeof sub.latest_invoice === 'string' ? sub.latest_invoice : sub.latest_invoice?.id;
      if (!invoiceId) return;
      const invoice = await stripe(`invoices/${invoiceId}`, null, 'GET');
      if (invoice?.status !== 'open') return;
      const since = invoice.status_transitions?.finalized_at || invoice.created;
      due = {
        payment_due_since: new Date(since * 1000).toISOString(),
        invoice_url: invoice.hosted_invoice_url || null
      };
    }
    await update('subscriptions', `user_id=eq.${encodeURIComponent(userId)}`, due);
  } catch (error) {
    console.error('Openstaande betaling', error);
  }
}

// Bedankmail na een geslaagde aankoop. Een mislukte mail mag het abonnement nooit tegenhouden.
async function sendThankYou(session, sub, userId) {
  try {
    const to = session.customer_details?.email || session.customer_email;
    if (!to) return;
    const plan = planForSubscription(sub) || '';
    const team = plan.startsWith('team');
    let name = session.customer_details?.name || '';
    if (userId) {
      const [profile] = await select('profiles', `id=eq.${encodeURIComponent(userId)}&select=name`).catch(() => []);
      name = profile?.name || name;
    }
    await sendMail({ to, ...thankYouMail({ name, team, seats: team ? TEAM_SEATS[plan.split('_')[0]] : 0 }) });
  } catch (error) {
    console.error('Bedankmail', error);
  }
}

// Wat is er met de opzegging gebeurd? 'opgezegd', 'teruggedraaid', 'afgelopen' of null (iets anders veranderd).
function subscriptionChangeKind(event, obj) {
  if (event.type === 'customer.subscription.deleted') return 'afgelopen';
  if (event.type !== 'customer.subscription.updated') return null;
  const prev = event.data?.previous_attributes || {};
  if (!('cancel_at_period_end' in prev) && !('cancel_at' in prev)) return null;
  const was =
    !!(prev.cancel_at_period_end ?? obj.cancel_at_period_end) ||
    !!('cancel_at' in prev ? prev.cancel_at : obj.cancel_at);
  const now = !!obj.cancel_at_period_end || !!obj.cancel_at;
  if (now && !was) return 'opgezegd';
  if (!now && was) return 'teruggedraaid';
  return null;
}

async function userIdFor(sub) {
  if (sub.metadata?.user_id) return sub.metadata.user_id;
  const row = await findSubscriptionByCustomer(sub.customer);
  return row?.user_id || null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const raw = await readRawBody(req);
  if (!verifyStripeSignature(raw, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET))
    return res.status(400).json({ error: 'Ongeldige handtekening' });
  try {
    const event = JSON.parse(raw);
    const obj = event.data?.object || {};
    if (event.type === 'checkout.session.completed' && obj.mode === 'subscription' && obj.subscription) {
      const sub = await stripe(`subscriptions/${obj.subscription}`, null, 'GET');
      const userId = obj.client_reference_id || (await userIdFor(sub));
      await applySubscription(sub, userId);
      // Import service: de aanvraag staat op betaald en de klant kan aanleveren. Geen bedankmail: de accounts
      // krijgen pas een mail als de beheerder de organisatie vrijgeeft (api/admin.js).
      const intakeId = obj.metadata?.intake_id || sub.metadata?.intake_id;
      if (intakeId && /^\d+$/.test(intakeId))
        await update('recipe_intakes', `id=eq.${intakeId}&status=eq.goedgekeurd`, {
          status: 'betaald',
          paid_at: new Date().toISOString()
        });
      else await sendThankYou(obj, sub, userId);
      // Melding aan de eigenaar (contact@savour.page): er is een abonnement afgesloten.
      await notifySubscriptionChange('nieuw', { sub, userId, session: obj, intake: !!intakeId });
    } else if (event.type?.startsWith('customer.subscription.')) {
      // Meldingen kunnen dubbel of in de verkeerde volgorde komen: daarom de actuele stand bij Stripe opvragen.
      const sub = await stripe(`subscriptions/${obj.id}`, null, 'GET').catch(() => obj);
      const userId = await userIdFor(sub);
      await applySubscription(sub, userId);
      // Abonnement afgelopen: bewaarde cadeau-dagen voor het uitnodigen van collega's laten ingaan.
      if (sub.status === 'canceled' && userId && !sub.metadata?.organization_id)
        await applyPendingReferralDays(userId).catch(e => console.error('Cadeau-dagen collega', e));
      // Melding aan de eigenaar bij opzeggen, intrekken van een opzegging en het echte einde. Alleen als deze
      // melding de opzegging zelf verandert (previous_attributes), zodat andere wijzigingen geen mail geven.
      const kind = subscriptionChangeKind(event, obj);
      if (kind) await notifySubscriptionChange(kind, { sub, userId });
    }
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Stripe webhook', error);
    // 500 laat Stripe het later opnieuw proberen.
    return res.status(500).json({ error: 'Verwerken mislukt' });
  }
}
