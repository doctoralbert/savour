// Beheer → Berichten als mailbox (2026-12-14): nieuwe mail schrijven, beantwoorden en doorsturen met cc/bcc en
// bijlagen, concepten bewaren, verzonden mails terugzien, prullenbak, en een eigen handtekening (tekst en afbeelding).
// Versturen via Resend vanaf contact@savour.page; antwoorden komen in het gewone postvak van contact@savour.page.
// Tabellen: admin_mails, admin_settings 'mail_signature' (supabase/2026-12-14-mailbox.sql). Alleen via api/admin.js.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { select, insertReturning, update, remove, storageUpload } from './supabase-admin.js';
import { SAVOUR_CONTACT, LOGIN_NAME_DOMAIN } from './mail.js';
import { pushAdmin } from './push.js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://qmzfqfmpylkgcnxsedse.supabase.co';
// Sinds 24 december 2026 gewone tekst zonder foto en zonder groet (die typ je zelf, in de taal van de mail). De oude
// handtekening staat nog onder 'mail_signature'.
const SIGNATURE_KEY = 'mail_signature_tekst';
const DEFAULT_SIGNATURE = {
  text: 'Jop Schreurs\nSavour · savour.page\n\n+31 6 37 37 36 38\ncontact@savour.page',
  image: '',
  width: 600
};
const NO_SIGNATURE = { text: '', image: '' };
const MAX_ATTACH_BYTES = 3 * 1024 * 1024; // Vercel neemt hooguit 4,5 MB per aanvraag aan

const esc = v =>
  String(v ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

function fail(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

// "a@b.nl, Naam <c@d.nl>; e@f.nl" → ['a@b.nl', 'Naam <c@d.nl>', 'e@f.nl']; alleen geldige adressen.
function addresses(value) {
  const list = String(value || '')
    .split(/[,;\n]/)
    .map(x => x.trim())
    .filter(Boolean);
  for (const a of list) {
    const mail = (a.match(/<([^>]+)>/) || [, a])[1].trim();
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail)) throw fail(`Geen geldig e-mailadres: ${a}`);
    if (mail.toLowerCase().endsWith('@' + LOGIN_NAME_DOMAIN))
      throw fail(`${mail} is een inlognaam van een medewerker, geen e-mailadres.`);
  }
  return list;
}

async function getSignature() {
  const rows = await select('admin_settings', `key=eq.${SIGNATURE_KEY}&select=value`).catch(() => []);
  try {
    return { ...DEFAULT_SIGNATURE, ...JSON.parse(rows?.[0]?.value || '{}') };
  } catch {
    return DEFAULT_SIGNATURE;
  }
}

async function saveSignature(body) {
  const sig = {
    text: String(body.text ?? '').slice(0, 2000),
    image: /^https:\/\/[^\s"']+$/.test(String(body.image || '')) ? String(body.image) : '',
    width: Math.max(120, Math.min(700, Number(body.width) || 600))
  };
  await remove('admin_settings', `key=eq.${SIGNATURE_KEY}`);
  await insertReturning('admin_settings', [{ key: SIGNATURE_KEY, value: JSON.stringify(sig) }]);
  return { signature: sig };
}

// Nieuwe afbeelding voor onder de handtekening: in de openbare map mail-public (moet in elke mail te zien zijn).
async function signatureImage(body) {
  const type = String(body.type || '');
  if (!/^image\/(png|jpe?g|gif|webp)$/.test(type)) throw fail('Kies een PNG-, JPG-, GIF- of WebP-afbeelding.');
  const bytes = Buffer.from(String(body.data || ''), 'base64');
  if (!bytes.length || bytes.length > 2 * 1024 * 1024) throw fail('De afbeelding mag hooguit 2 MB zijn.');
  const ext = type.split('/')[1].replace('jpeg', 'jpg');
  const path = `handtekening-${Date.now()}.${ext}`;
  await storageUpload('mail-public', path, bytes, type);
  return { url: `${SUPABASE_URL}/storage/v1/object/public/mail-public/${path}` };
}

// Platte tekst van de mail → HTML. Regels die met ">" beginnen (geciteerde mail) worden grijs met een streep.
function bodyHtml(text) {
  const blocks = [];
  let quote = [];
  const flush = () => {
    if (!quote.length) return;
    blocks.push(
      `<blockquote style="margin:14px 0 0;padding:2px 0 2px 12px;border-left:3px solid #e0dccf;color:#6b665c">${quote.join('<br>')}</blockquote>`
    );
    quote = [];
  };
  for (const line of String(text || '').split('\n')) {
    if (/^>/.test(line)) {
      quote.push(esc(line.replace(/^>\s?/, '')));
      continue;
    }
    flush();
    blocks.push(line.trim() ? `${esc(line)}<br>` : '<br>');
  }
  flush();
  return blocks.join('');
}

// Handtekening tussen je eigen tekst en de geciteerde of doorgestuurde mail eronder, zoals in een mailprogramma.
function splitQuote(text) {
  const t = String(text || '');
  const m = t.match(/\n(Op [^\n]* schreef [^\n]*:|-{5,} Doorgestuurd bericht -{5,})\n/);
  return m ? [t.slice(0, m.index).replace(/\s+$/, ''), t.slice(m.index)] : [t.replace(/\s+$/, ''), ''];
}

// Handtekening als echte tekst: eerste regel vet, de regels eronder grijs, na een lege regel de contactgegevens.
// Telefoon, mail en website worden links. Gelijk houden aan adminSignatureHtml in js/features/admin.js (voorbeeld).
function signatureHtml(sig) {
  if (!sig?.text && !sig?.image) return '';
  const link = (href, label) => `<a href="${href}" style="color:inherit;text-decoration:none">${label}</a>`;
  const withLinks = line =>
    esc(line).replace(
      /(\+\d[\d ]{7,}\d)|([\w.+-]+@[\w-]+\.[\w.-]+)|((?:www\.)?[a-z0-9-]+\.(?:page|nl|be|de|com|eu)\b)/gi,
      (all, phone, mail) =>
        phone ? link(`tel:${phone.replace(/ /g, '')}`, all) : link(mail ? `mailto:${mail}` : `https://${all}`, all)
    );
  const [head, ...rest] = String(sig.text || '')
    .trim()
    .split(/\n\s*\n/)
    .map(block => block.split('\n'));
  const lines = list => list.map(withLinks).join('<br>');
  const text = sig.text
    ? `<div style="font-size:15px;font-weight:bold;color:#1d1b17">${withLinks(head[0])}</div>` +
      (head.length > 1 ? `<div style="font-size:13px;color:#6b665c">${lines(head.slice(1))}</div>` : '') +
      rest
        .map(b => `<div style="font-size:13px;line-height:1.7;color:#1d1b17;margin-top:10px">${lines(b)}</div>`)
        .join('')
    : '';
  const width = Number(sig.width) || 600;
  const image = sig.image
    ? `<img src="${esc(sig.image)}" width="${width}" alt="" style="display:block;width:100%;max-width:${width}px;height:auto;border:0;margin-top:16px">`
    : '';
  return `<div style="margin-top:24px;padding-top:16px;border-top:1px solid #d9c08a;max-width:${sig.image ? width : 420}px">${text}${image}</div>`;
}

function mailHtml(text, sig) {
  const [own, quoted] = splitQuote(text);
  const rest = quoted ? `<div style="margin-top:22px;color:#6b665c">${bodyHtml(quoted.replace(/^\n+/, ''))}</div>` : '';
  return `<!doctype html><html><body style="margin:0;padding:0"><div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1d1b17;max-width:680px">${bodyHtml(own)}${signatureHtml(sig)}${rest}</div></body></html>`;
}

function mailText(text, sig) {
  const [own, quoted] = splitQuote(text);
  return `${own}${sig.text ? `\n\n${sig.text}` : ''}${quoted ? `\n${quoted}` : ''}`;
}

function draftRow(body) {
  return {
    to_addr: String(body.to || '').slice(0, 2000),
    cc: String(body.cc || '').slice(0, 2000),
    bcc: String(body.bcc || '').slice(0, 2000),
    subject: String(body.subject || '').slice(0, 300),
    body: String(body.body || '').slice(0, 100000),
    reply_to_message:
      Number.isInteger(Number(body.reply_to_message)) && body.reply_to_message ? Number(body.reply_to_message) : null,
    updated_at: new Date().toISOString()
  };
}

async function saveDraft(body) {
  const row = { ...draftRow(body), status: 'concept' };
  if (body.id) {
    await update('admin_mails', `id=eq.${Number(body.id)}&status=eq.concept`, row);
    return { id: Number(body.id) };
  }
  const [saved] = await insertReturning('admin_mails', [row]);
  return { id: saved.id };
}

async function sendOne(body) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw fail('RESEND_API_KEY ontbreekt in Vercel.', 503);
  const to = addresses(body.to);
  const cc = addresses(body.cc);
  const bcc = addresses(body.bcc);
  if (!to.length) throw fail('Vul minstens één ontvanger in.');
  if (!String(body.subject || '').trim()) throw fail('Vul een onderwerp in.');
  const files = (Array.isArray(body.attachments) ? body.attachments : []).map(a => ({
    filename: String(a.name || 'bijlage').slice(0, 120),
    content: String(a.data || ''),
    size: Math.round((String(a.data || '').length * 3) / 4)
  }));
  if (files.reduce((n, f) => n + f.size, 0) > MAX_ATTACH_BYTES) throw fail('Bijlagen samen mogen hooguit 3 MB zijn.');
  const sig = body.signature === false ? NO_SIGNATURE : await getSignature();
  const row = {
    ...draftRow(body),
    signature: sig, // wat er echt onder stond; Verzonden toont dit
    attachments: files.map(f => ({ name: f.filename, size: f.size }))
  };
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.MAIL_FROM_PERSONAL || `Jop Schreurs | Savour <${SAVOUR_CONTACT}>`,
      to,
      cc: cc.length ? cc : undefined,
      bcc: bcc.length ? bcc : undefined,
      reply_to: SAVOUR_CONTACT,
      subject: String(body.subject).trim(),
      html: mailHtml(body.body, sig),
      text: mailText(body.body, sig),
      attachments: files.length ? files.map(({ filename, content }) => ({ filename, content })) : undefined
    })
  });
  const result = await response.json().catch(() => ({}));
  const sentRow = response.ok
    ? { ...row, status: 'verzonden', sent_at: new Date().toISOString(), resend_id: result.id || null, error: null }
    : { ...row, status: 'mislukt', error: String(result.message || response.status).slice(0, 500) };
  if (body.id) await update('admin_mails', `id=eq.${Number(body.id)}`, sentRow);
  else await insertReturning('admin_mails', [sentRow]);
  if (!response.ok) throw fail(`Versturen mislukt: ${sentRow.error}`, 502);
  // Antwoord op een bericht: dat bericht telt als gelezen.
  if (row.reply_to_message)
    await update('contact_messages', `id=eq.${row.reply_to_message}&read_at=is.null`, {
      read_at: new Date().toISOString()
    }).catch(() => null);
  return { ok: true };
}

async function listMails() {
  const rows = await select(
    'admin_mails',
    'select=id,status,to_addr,cc,bcc,subject,body,reply_to_message,attachments,signature,error,created_at,updated_at,sent_at,deleted_at&order=updated_at.desc&limit=500'
  );
  return { mails: rows || [], signature: await getSignature() };
}

async function deleteMail(body) {
  const id = Number(body.id);
  if (!Number.isInteger(id)) throw fail('Onbekende mail.');
  if (body.mode === 'definitief') await remove('admin_mails', `id=eq.${id}`);
  else
    await update('admin_mails', `id=eq.${id}`, { deleted_at: body.mode === 'terug' ? null : new Date().toISOString() });
  return { ok: true };
}

export async function mailboxAction(action, body) {
  if (action === 'mail_list') return listMails();
  if (action === 'mail_send') return sendOne(body);
  if (action === 'mail_draft') return saveDraft(body);
  if (action === 'mail_delete') return deleteMail(body);
  if (action === 'mail_signature') return saveSignature(body);
  if (action === 'mail_signature_image') return signatureImage(body);
  if (action === 'mail_setup') return inboundSetup(body);
  if (action === 'mail_attachments') {
    const rows = await select('contact_messages', `select=external_id&id=eq.${Number(body.id)}`);
    return inboundAttachments(rows?.[0]?.external_id);
  }
  throw fail('Onbekende actie.');
}

// ---- Binnenkomende mail (Resend Receiving) ----
// TransIP stuurt een kopie van elke mail aan contact@savour.page door naar inbox@post.savour.page; daar ontvangt Resend
// hem en stuurt het signaal email.received naar /api/admin?taak=inbound. Wij controleren de handtekening van Resend
// (Svix, RESEND_WEBHOOK_SECRET), halen de volledige mail op en zetten hem in Postvak IN (contact_messages, soort 'mail').
// Mails van Savour zelf (meldingen vanaf contact@savour.page) slaan we over: die staan er al.

async function rawBody(req) {
  const chunks = [];
  try {
    for await (const chunk of req) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  } catch (_) {
    // al gelezen
  }
  if (chunks.length) return Buffer.concat(chunks).toString('utf8');
  if (typeof req.body === 'string') return req.body;
  return req.body ? JSON.stringify(req.body) : '';
}

function validSignature(body, headers, secret) {
  const id = headers['svix-id'] || headers['webhook-id'];
  const ts = headers['svix-timestamp'] || headers['webhook-timestamp'];
  const sigs = String(headers['svix-signature'] || headers['webhook-signature'] || '');
  if (!secret || !id || !ts || !sigs) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const expected = createHmac('sha256', key).update(`${id}.${ts}.${body}`).digest();
  return sigs.split(' ').some(part => {
    const value = part.split(',')[1];
    if (!value) return false;
    const given = Buffer.from(value, 'base64');
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

// "Naam <adres@x.nl>" → { name, email }
function parseFrom(from) {
  const s = String(from || '').trim();
  const m = s.match(/^\s*"?([^"<]*)"?\s*<([^>]+)>/);
  return m ? { name: m[1].trim(), email: m[2].trim() } : { name: '', email: s };
}

// HTML zonder opmaak, als er geen platte tekst is.
function htmlToText(html) {
  return String(html || '')
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function receiveInbound(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = await rawBody(req);
  const secret = process.env.RESEND_WEBHOOK_SECRET || (await setting(WEBHOOK_SECRET_KEY));
  if (!validSignature(body, req.headers || {}, secret))
    return res.status(401).json({ error: 'Ongeldige handtekening' });
  let event;
  try {
    event = JSON.parse(body);
  } catch {
    return res.status(400).json({ error: 'Geen JSON' });
  }
  if (event.type !== 'email.received' || !event.data?.email_id)
    return res.status(200).json({ ok: true, skipped: true });
  const key = await resendKey();
  const id = String(event.data.email_id);
  const response = await fetch(`https://api.resend.com/emails/receiving/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${key}` }
  });
  // Lukt het ophalen niet, dan een fout: Resend probeert het later opnieuw.
  if (!response.ok) return res.status(502).json({ error: `Ophalen mislukt (${response.status})` });
  const mail = await response.json();
  const from = parseFrom(mail.from || event.data.from);
  if (from.email.toLowerCase() === SAVOUR_CONTACT) return res.status(200).json({ ok: true, skipped: 'eigen melding' });
  const text = String(mail.text || '').trim() || htmlToText(mail.html);
  const row = {
    kind: 'mail',
    external_id: id,
    name: from.name.slice(0, 200),
    email: from.email.slice(0, 320),
    subject: String(mail.subject || event.data.subject || '').slice(0, 500),
    message: text.slice(0, 100000) || '(lege mail)',
    to_addr: []
      .concat(mail.to || event.data.to || [])
      .join(', ')
      .slice(0, 1000),
    attachments: (mail.attachments || event.data.attachments || []).map(a => ({
      id: a.id,
      name: a.filename,
      type: a.content_type,
      size: a.size || null
    })),
    created_at: mail.created_at || event.data.created_at || new Date().toISOString()
  };
  try {
    await insertReturning('contact_messages', [row]);
  } catch (e) {
    // Dezelfde mail nog een keer (Resend stuurt soms dubbel): al binnen.
    if (/duplicate|23505|unique/i.test(e.message || '')) return res.status(200).json({ ok: true, duplicate: true });
    throw e;
  }
  // Pop-upmelding voor de beheerder (api/_lib/push.js).
  await pushAdmin({
    title: `Nieuwe mail van ${row.name || row.email}`,
    body: row.subject || row.message.slice(0, 140),
    url: '/admin#berichten',
    tag: `mail-${id}`
  });
  return res.status(200).json({ ok: true });
}

// Bijlagen van een binnengekomen mail: tijdelijke downloadlinks van Resend.
export async function inboundAttachments(externalId) {
  const key = await resendKey();
  if (!externalId) throw fail('Geen mail.');
  const response = await fetch(
    `https://api.resend.com/emails/receiving/${encodeURIComponent(externalId)}/attachments`,
    { headers: { Authorization: `Bearer ${key}` } }
  );
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw fail(`Bijlagen ophalen mislukt: ${result.message || response.status}`, 502);
  return {
    attachments: (result.data || []).map(a => ({ name: a.filename, url: a.download_url, size: a.size }))
  };
}

// ---- Mail ontvangen instellen (Beheer → Berichten → Mail ontvangen), vanaf elk apparaat ----
// De server regelt Resend zelf met RESEND_API_KEY: het subdomein post.savour.page alleen voor ontvangen, en de webhook
// naar /api/admin?taak=inbound. Het geheim van de webhook bewaren we in admin_settings (of RESEND_WEBHOOK_SECRET in
// Vercel). Daarna moet bij TransIP nog het MX-record van post.savour.page en de doorsturing van contact@savour.page.
const INBOUND_DOMAIN = 'post.savour.page';
export const INBOUND_ADDRESS = `inbox@${INBOUND_DOMAIN}`;
const INBOUND_ENDPOINT = 'https://savour.page/api/admin?taak=inbound';
const WEBHOOK_SECRET_KEY = 'resend_webhook_secret';

async function setting(key) {
  const rows = await select('admin_settings', `key=eq.${key}&select=value`).catch(() => []);
  return rows?.[0]?.value || '';
}

async function saveSetting(key, value) {
  await remove('admin_settings', `key=eq.${key}`);
  await insertReturning('admin_settings', [{ key, value }]);
}

// Sleutel voor ontvangen en instellen: een Resend-sleutel met volledige toegang. Plak je die in het beheer, dan staat
// hij in admin_settings 'resend_full_key' (alleen de server leest hem); anders RESEND_API_KEY uit Vercel.
const FULL_KEY = 'resend_full_key';
async function resendKey() {
  return (await setting(FULL_KEY)) || process.env.RESEND_API_KEY || '';
}

async function resend(path, { method = 'GET', body } = {}) {
  const key = await resendKey();
  if (!key) throw fail('RESEND_API_KEY ontbreekt in Vercel.', 503);
  const response = await fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const msg = String(data.message || data.name || response.status);
    if (response.status === 401 || response.status === 403 || /restricted|permission|not allowed/i.test(msg))
      throw fail(
        'De Resend-sleutel mag alleen versturen. Maak in Resend een sleutel met "Full access" en plak die hieronder.',
        403
      );
    throw fail(`Resend: ${msg}`, 502);
  }
  return data;
}

async function inboundSetup(body = {}) {
  const steps = [];
  if (body.key) {
    const k = String(body.key).trim();
    if (!/^re_[\w-]{10,}$/.test(k)) throw fail('Dit lijkt geen Resend-sleutel (die begint met re_).');
    await saveSetting(FULL_KEY, k);
    steps.push('Sleutel bewaard.');
  }
  // 1. Het subdomein voor ontvangen.
  const list = await resend('/domains');
  let domain = (list.data || []).find(d => d.name === INBOUND_DOMAIN);
  if (!domain) {
    domain = await resend('/domains', {
      method: 'POST',
      body: { name: INBOUND_DOMAIN, region: 'eu-west-1', capabilities: { sending: 'disabled', receiving: 'enabled' } }
    });
    steps.push(`Subdomein ${INBOUND_DOMAIN} aangemaakt in Resend.`);
  }
  let detail = await resend(`/domains/${domain.id}`);
  if (detail.capabilities?.receiving !== 'enabled') {
    await resend(`/domains/${domain.id}`, { method: 'PATCH', body: { capabilities: { receiving: 'enabled' } } }).catch(
      () => null
    );
    detail = await resend(`/domains/${domain.id}`);
  }
  if (body.verify || detail.status !== 'verified')
    await resend(`/domains/${domain.id}/verify`, { method: 'POST' }).catch(() => null);
  // 2. De webhook naar ons beheer.
  const hooks = await resend('/webhooks').catch(() => ({ data: [] }));
  let hook = (hooks.data || []).find(h => h.endpoint === INBOUND_ENDPOINT);
  let secret = process.env.RESEND_WEBHOOK_SECRET || (await setting(WEBHOOK_SECRET_KEY));
  if (!hook) {
    hook = await resend('/webhooks', {
      method: 'POST',
      body: { endpoint: INBOUND_ENDPOINT, events: ['email.received'] }
    });
    secret = hook.signing_secret || secret;
    steps.push('Webhook naar het beheer aangemaakt.');
  } else if (!secret) {
    const full = await resend(`/webhooks/${hook.id}`).catch(() => ({}));
    secret = full.signing_secret || '';
  }
  if (secret && !process.env.RESEND_WEBHOOK_SECRET) await saveSetting(WEBHOOK_SECRET_KEY, secret);
  const records = (detail.records || []).map(r => ({
    type: r.type,
    name: String(r.name || '').replace(/\.savour\.page\.?$/, ''),
    value: r.value,
    priority: r.priority ?? null,
    status: r.status
  }));
  return {
    domain: INBOUND_DOMAIN,
    address: INBOUND_ADDRESS,
    status: detail.status,
    receiving: detail.capabilities?.receiving,
    records,
    webhook: !!hook,
    secret: !!secret,
    steps
  };
}
