// Beheer → Berichten als mailbox (2026-12-14): nieuwe mail schrijven, beantwoorden en doorsturen met cc/bcc en
// bijlagen, concepten bewaren, verzonden mails terugzien, prullenbak, en een eigen handtekening (tekst en afbeelding).
// Versturen via Resend vanaf contact@savour.page; antwoorden komen in het gewone postvak van contact@savour.page.
// Tabellen: admin_mails, admin_settings 'mail_signature' (supabase/2026-12-14-mailbox.sql). Alleen via api/admin.js.
import { select, insertReturning, update, remove, storageUpload } from './supabase-admin.js';
import { SAVOUR_CONTACT, LOGIN_NAME_DOMAIN } from './mail.js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://qmzfqfmpylkgcnxsedse.supabase.co';
const SIGNATURE_KEY = 'mail_signature';
const DEFAULT_SIGNATURE = {
  text: 'Met vriendelijke groet,\n\nJop Schreurs\nSavour',
  image: 'https://savour.page/assets/mail/handtekening-jop.jpg',
  width: 600
};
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

function mailHtml(text, sig) {
  const [own, quoted] = splitQuote(text);
  const sigText = sig.text ? `<div style="margin-top:18px">${esc(sig.text).replace(/\n/g, '<br>')}</div>` : '';
  const sigImage = sig.image
    ? `<img src="${esc(sig.image)}" width="${sig.width}" alt="Jop Schreurs · Savour" style="display:block;width:100%;max-width:${sig.width}px;height:auto;border:0;margin-top:16px;border-radius:8px">`
    : '';
  const rest = quoted ? `<div style="margin-top:22px;color:#6b665c">${bodyHtml(quoted.replace(/^\n+/, ''))}</div>` : '';
  return `<!doctype html><html><body style="margin:0;padding:0"><div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1d1b17;max-width:680px">${bodyHtml(own)}${sigText}${sigImage}${rest}</div></body></html>`;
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
  const sig = body.signature === false ? { text: '', image: '' } : await getSignature();
  const row = {
    ...draftRow(body),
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
    'select=id,status,to_addr,cc,bcc,subject,body,reply_to_message,attachments,error,created_at,updated_at,sent_at,deleted_at&order=updated_at.desc&limit=500'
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
  throw fail('Onbekende actie.');
}
