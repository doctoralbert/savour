import { insert, hasServiceRole, findUserByEmail } from './_lib/supabase-admin.js';
import { sendMail } from './_lib/mail.js';
import { pushAdmin } from './_lib/push.js';

// Bugmeldingen én contactberichten (kind: 'contact') van de publieke pagina's, per mail naar contact@savour.page.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { name, email, subject, message, screenshot, screenshotName, page, language, kind, website } = req.body || {};
    // Nieuw account: alleen mailen als het account echt bestaat en net is gemaakt, zodat dit niet te misbruiken is.
    if (kind === 'signup') {
      const user = hasServiceRole() ? await findUserByEmail(email) : null;
      if (user && Date.now() - new Date(user.created_at).getTime() < 15 * 60 * 1000) {
        const who = user.user_metadata?.name || '';
        const lines = [
          `E-mail: ${user.email}`,
          who && `Naam: ${who}`,
          `Taal: ${String(language || 'nl').slice(0, 10)}`
        ].filter(Boolean);
        await sendMail({
          to: process.env.BUG_REPORT_TO || 'contact@savour.page',
          subject: `Nieuw Savour-account: ${user.email}`,
          html: `<h2>Nieuw account op Savour</h2><p>${lines.map(esc).join('<br>')}</p>`,
          text: lines.join('\n')
        });
      }
      return res.status(200).json({ ok: true });
    }
    // Verborgen veld dat alleen spambots invullen: niets versturen, wel 'gelukt' melden.
    if (website) return res.status(200).json({ ok: true });
    const isContact = kind === 'contact';
    const label = isContact ? 'contactbericht' : 'bugmelding';
    const clean = v => String(v ?? '').trim();
    const n = clean(name),
      e = clean(email),
      s = clean(subject),
      m = clean(message);
    if (!n || !e || !s || !m) return res.status(400).json({ error: 'Vul alle verplichte velden in.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return res.status(400).json({ error: 'Vul een geldig e-mailadres in.' });
    if (s.length > 180 || m.length > 12000 || n.length > 120 || e.length > 240) {
      return res.status(400).json({ error: 'De ingevoerde tekst is te lang.' });
    }
    if (screenshot && String(screenshot).length > 4_200_000) {
      return res.status(400).json({ error: 'De screenshot is te groot. Maximum 3 MB.' });
    }

    // Ook bewaren voor /admin → Berichten (supabase/2026-10-25-berichten.sql). Lukt dat niet, dan gaat de mail
    // gewoon door: het bericht mag nooit verloren gaan.
    if (hasServiceRole())
      await insert('contact_messages', {
        kind: isContact ? 'contact' : 'bug',
        name: n,
        email: e,
        subject: s,
        message: m,
        page: clean(page).slice(0, 500) || null,
        language: clean(language).slice(0, 10) || null,
        has_screenshot: !!screenshot
      }).catch(err => console.error('Bericht bewaren mislukt', err));
    // Pop-upmelding voor de beheerder (api/_lib/push.js).
    await pushAdmin({
      title: isContact ? `Nieuw bericht van ${n || e}` : `Nieuwe bugmelding van ${n || e}`,
      body: s || m.slice(0, 140),
      url: '/admin#berichten',
      tag: 'bericht'
    });

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return res.status(500).json({ error: 'De mailservice is nog niet geconfigureerd.' });
    }

    const attachments = [];
    if (screenshot) {
      const match = String(screenshot).match(/^data:(image\/(?:png|jpeg|webp));base64,(.+)$/);
      if (!match) return res.status(400).json({ error: 'Ongeldig screenshotbestand.' });
      attachments.push({ filename: clean(screenshotName) || 'screenshot.png', content: match[2] });
    }

    const to = process.env.BUG_REPORT_TO || 'contact@savour.page';
    const from = process.env.BUG_REPORT_FROM || 'Savour <contact@savour.page>';
    const safePage = clean(page) || 'onbekend';
    const safeLanguage = clean(language).slice(0, 10) || 'onbekend';
    const html = `<h2>Savour ${label}</h2><p><strong>Naam:</strong> ${esc(n)}</p><p><strong>E-mail:</strong> ${esc(e)}</p><p><strong>Onderwerp:</strong> ${esc(s)}</p><p><strong>Taal:</strong> ${esc(safeLanguage)}</p><p><strong>Pagina:</strong> ${esc(safePage)}</p><hr><p>${esc(m).replace(/\n/g, '<br>')}</p>`;
    const text = `Savour ${label}\n\nNaam: ${n}\nE-mail: ${e}\nOnderwerp: ${s}\nTaal: ${safeLanguage}\nPagina: ${safePage}\n\n${m}`;

    const mail = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: e,
        subject: `${isContact ? 'Savour contact' : 'Savour bug'}: ${s}`,
        html,
        text,
        attachments
      })
    });

    const result = await mail.json().catch(() => ({}));
    if (!mail.ok) {
      console.error('Resend bug-report error:', { status: mail.status, result });
      return res.status(502).json({
        error: result.message || result.error || 'Resend kon het bericht niet accepteren.',
        provider_status: mail.status
      });
    }

    return res.status(200).json({ ok: true, id: result.id || null });
  } catch (err) {
    console.error('Bug report function error:', err);
    return res.status(500).json({ error: 'Het bericht kon niet worden verwerkt.' });
  }
}

function esc(v) {
  return String(v ?? '').replace(
    /[&<>"']/g,
    c =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      })[c]
  );
}
