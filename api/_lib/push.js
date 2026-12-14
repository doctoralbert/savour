// Pop-upmeldingen voor de beheerder (web push, 2026-12-14): nieuwe mail of bericht, nieuwe gebruiker, nieuwe
// betalende gebruiker. De beheerder zet ze aan in /admin (knop Meldingen); elk apparaat staat in
// admin_push_subs (supabase/2026-12-14-meldingen.sql). Sleutels (VAPID) in admin_settings 'push_vapid', alleen de
// server leest ze. Een mislukte melding mag nooit iets anders tegenhouden: alle fouten worden hier opgevangen.
import webpush from 'web-push';
import { timingSafeEqual } from 'node:crypto';
import { select, insert, remove, upsert } from './supabase-admin.js';

const VAPID_KEY = 'push_vapid';
const HOOK_KEY = 'push_hook_secret';

async function setting(key) {
  const rows = await select('admin_settings', `key=eq.${key}&select=value`).catch(() => []);
  return rows?.[0]?.value || '';
}

// De sleutels maakt Savour de eerste keer zelf en bewaart ze.
async function vapid() {
  let keys = null;
  try {
    keys = JSON.parse((await setting(VAPID_KEY)) || 'null');
  } catch {
    keys = null;
  }
  if (!keys?.publicKey) {
    keys = webpush.generateVAPIDKeys();
    await insert('admin_settings', { key: VAPID_KEY, value: JSON.stringify(keys) });
  }
  return keys;
}

export async function pushPublicKey() {
  return { key: (await vapid()).publicKey };
}

export async function pushSubscribe(body = {}) {
  const sub = body.subscription;
  if (!sub?.endpoint || !/^https:\/\//.test(sub.endpoint) || !sub.keys?.p256dh || !sub.keys?.auth)
    throw new Error('Ongeldige aanmelding voor meldingen.');
  await upsert(
    'admin_push_subs',
    [{ endpoint: sub.endpoint, sub, device: String(body.device || '').slice(0, 120) || null }],
    'endpoint'
  );
  return { ok: true };
}

export async function pushUnsubscribe(body = {}) {
  if (body.endpoint) await remove('admin_push_subs', `endpoint=eq.${encodeURIComponent(body.endpoint)}`);
  return { ok: true };
}

export async function pushStatus() {
  const rows = await select('admin_push_subs', 'select=endpoint,device,created_at').catch(() => []);
  return { devices: rows || [] };
}

// Naar elk aangemeld apparaat. Een apparaat dat niet meer bestaat (404/410) gaat uit de lijst.
export async function pushAdmin({ title, body = '', url = '/admin', tag = '' }) {
  try {
    const subs = await select('admin_push_subs', 'select=endpoint,sub');
    if (!subs?.length) return { sent: 0 };
    const keys = await vapid();
    webpush.setVapidDetails('mailto:contact@savour.page', keys.publicKey, keys.privateKey);
    const payload = JSON.stringify({ title, body: String(body).slice(0, 300), url, tag });
    let sent = 0;
    for (const s of subs) {
      try {
        await webpush.sendNotification(s.sub, payload, { TTL: 24 * 3600 });
        sent++;
      } catch (e) {
        if (e?.statusCode === 404 || e?.statusCode === 410)
          await remove('admin_push_subs', `endpoint=eq.${encodeURIComponent(s.endpoint)}`).catch(() => {});
        else console.error('Melding versturen', e?.statusCode, e?.body || e?.message);
      }
    }
    return { sent };
  } catch (e) {
    console.error('Meldingen', e);
    return { sent: 0 };
  }
}

// Seintje van de database (trigger op een nieuw account, zie supabase/2026-12-14-meldingen.sql). Alleen met het
// geheim uit admin_settings 'push_hook_secret'.
export async function pushHook(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const secret = await setting(HOOK_KEY);
  const given = String(req.headers['x-savour-hook'] || '');
  const ok =
    secret && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(String(secret)));
  if (!ok) return res.status(401).json({ error: 'Geen toegang' });
  const b = req.body || {};
  if (b.soort === 'gebruiker') {
    const email = String(b.email || '');
    // Werkvloer (inlognaam zonder e-mail) is geen nieuwe gebruiker.
    if (/@medewerker\.savour\.page$/i.test(email)) return res.status(200).json({ ok: true, skipped: true });
    const name = String(b.name || '').trim();
    await pushAdmin({
      title: 'Nieuwe gebruiker',
      body: name ? `${name} (${email})` : email,
      url: '/admin#accounts',
      tag: 'gebruiker'
    });
  }
  return res.status(200).json({ ok: true });
}
