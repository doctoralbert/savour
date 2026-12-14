// AI-kosten uit OpenAI (admin-sleutel): per maand in euro (voor de winst) en in dollar (zoals op de factuur), en per
// dag. Lukt het niet, dan de reden, zodat het beheer laat zien wat er mis is in plaats van stil niets te tellen.
//
// OpenAI staat hooguit 30 aanvragen per minuut toe (anders foutcode 429), en het beheer vroeg de kosten bij elke keer
// openen meerdere keren op. Daarom bewaren we het antwoord een uur in admin_settings. Lukt het ophalen niet, dan
// blijven de laatst bekende bedragen staan (met de reden en het tijdstip) en proberen we het na vijf minuten opnieuw.
import { select, upsert } from './supabase-admin.js';

export const EUR_PER_USD = 0.92; // Vaste afronding: OpenAI rekent in dollars.
const CACHE_KEY = 'openai_costs_cache';
const CACHE_MS = 60 * 60000;
const RETRY_MS = 5 * 60000;
let pending = null; // twee schermen tegelijk: samen één aanvraag

const age = since => Date.now() - (Date.parse(since || '') || 0);

// months: alle maanden van het overzicht, de oudste eerst. Geeft { eur, usd, days, rate, at } en/of { error }.
export async function openAiMonths(months) {
  if (!process.env.OPENAI_ADMIN_KEY) return { error: 'OPENAI_ADMIN_KEY staat niet in Vercel.' };
  const rows = await select('admin_settings', `key=eq.${CACHE_KEY}&select=value`).catch(() => []);
  let saved = {};
  try {
    saved = JSON.parse(rows?.[0]?.value || '{}') || {};
  } catch {
    // onleesbaar: opnieuw ophalen
  }
  // Oudere kosten ingevoerd, dan begint het overzicht eerder: de bewaarde cijfers zijn dan niet compleet.
  if (saved.from !== months[0]) saved = {};
  if (saved.usd && !saved.error && age(saved.at) < CACHE_MS) return saved;
  if (saved.error && age(saved.tried) < RETRY_MS) return saved;
  pending ||= fetchMonths(months)
    .catch(error => {
      console.error('OpenAI-kosten', error);
      return { error: 'OpenAI-kosten niet opgehaald: geen verbinding met OpenAI.' };
    })
    .finally(() => (pending = null));
  const fresh = await pending;
  const now = new Date().toISOString();
  const next = fresh.error
    ? { ...saved, from: months[0], error: fresh.error, tried: now }
    : { ...fresh, from: months[0], at: now };
  await upsert('admin_settings', [{ key: CACHE_KEY, value: JSON.stringify(next) }], 'key').catch(error =>
    console.error('OpenAI-kosten bewaren', error)
  );
  return next;
}

async function fetchMonths(months) {
  const start = Math.floor(Date.parse(`${months[0]}-01T00:00:00Z`) / 1000);
  const eur = {};
  const usd = {};
  const days = {};
  let pageToken = '';
  for (let page = 0; page < 6; page++) {
    const response = await fetch(
      `https://api.openai.com/v1/organization/costs?start_time=${start}&bucket_width=1d&limit=180${pageToken}`,
      { headers: { Authorization: `Bearer ${process.env.OPENAI_ADMIN_KEY}` } }
    );
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      console.error('OpenAI-kosten', response.status, body?.error?.message || '');
      const why =
        {
          401: 'de sleutel wordt niet geaccepteerd (verlopen, ingetrokken of geen admin-sleutel)',
          403: 'de sleutel mag de kosten niet inzien (maak een admin-sleutel met leesrechten)',
          429: 'er zijn even te veel aanvragen gedaan; Savour probeert het over vijf minuten opnieuw'
        }[response.status] || `OpenAI gaf foutcode ${response.status}`;
      return { error: `OpenAI-kosten niet opgehaald: ${why}.` };
    }
    const data = await response.json();
    for (const bucket of data.data || []) {
      const day = new Date(bucket.start_time * 1000).toISOString().slice(0, 10);
      const month = day.slice(0, 7);
      const amount = (bucket.results || []).reduce((t, r) => t + (Number(r.amount?.value) || 0), 0);
      usd[month] = (usd[month] || 0) + amount;
      eur[month] = (eur[month] || 0) + amount * EUR_PER_USD;
      days[day] = (days[day] || 0) + amount;
    }
    if (!data.has_more || !data.next_page) break;
    pageToken = `&page=${encodeURIComponent(data.next_page)}`;
  }
  return { eur, usd, days, rate: EUR_PER_USD };
}
