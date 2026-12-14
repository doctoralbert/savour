// E-mail versturen via Resend (RESEND_API_KEY in Vercel), afzender contact@savour.page.
import { createHmac } from 'node:crypto';

// Het eigen adres van Savour: afzender, antwoordadres en ontvanger van interne rapporten.
export const SAVOUR_CONTACT = 'contact@savour.page';

// Medewerkers zonder e-mail (inlognaam, api/team-invite.js) hebben een adres op dit domein. Daar gaat nooit mail heen.
export const LOGIN_NAME_DOMAIN = 'medewerker.savour.page';
export const mailable = to =>
  !!to &&
  !String(to)
    .toLowerCase()
    .endsWith('@' + LOGIN_NAME_DOMAIN);

// Meerdere persoonlijke mails tegelijk (Resend: maximaal 100 per keer). Geeft terug hoeveel er zijn aangenomen.
export async function sendMailBatch(mails) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY ontbreekt in Vercel.');
  let sent = 0;
  mails = mails.filter(m => mailable(m.to));
  for (let i = 0; i < mails.length; i += 100) {
    const part = mails.slice(i, i + 100);
    const response = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(
        part.map(({ to, subject, html, text, headers }) => ({
          from: process.env.MAIL_FROM || 'Savour <contact@savour.page>',
          to: [to],
          reply_to: 'contact@savour.page',
          subject,
          html,
          text,
          headers
        }))
      )
    });
    if (!response.ok) {
      console.error('Resend batch', response.status, await response.text().catch(() => ''));
      throw new Error(`Versturen stopte na ${sent} mails. Kijk in Resend wat er misging.`);
    }
    sent += part.length;
  }
  return sent;
}

export async function sendMail({ to, subject, html, text, replyTo = 'contact@savour.page' }) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !mailable(to)) return false;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || 'Savour <contact@savour.page>',
      to: [to],
      reply_to: replyTo,
      subject,
      html,
      text
    })
  });
  if (!response.ok) console.error('Resend', response.status, await response.text().catch(() => ''));
  return response.ok;
}

const esc = v =>
  String(v ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

// Bedankmail na een aankoop van Savour Pro (persoonlijk of team).
export function thankYouMail({ name, team, seats }) {
  const hi = name ? `Hoi ${esc(name.split(' ')[0])},` : 'Hoi,';
  const what = team
    ? `Je team heeft nu Savour Pro, met ${seats} plekken. Jij telt zelf als eerste plek mee.`
    : "Je hebt nu Savour Pro: onbeperkt recepten, je eigen keukenteams voor je team, en AI die je handgeschreven kladjes en foto's omzet in nette recepten.";
  // Teamaankoop: in drie stappen uitleggen hoe collega's Pro krijgen.
  const teamSteps = team
    ? [
        'Open Savour en kies links in het menu <strong>Mijn team</strong> (op je telefoon: Mijn account → Abonnement).',
        `Vul het e-mailadres van een collega in. Je hebt ${seats} plekken, jij telt mee.`,
        'Je collega krijgt een uitnodiging van ons en heeft Savour Pro zodra die inlogt of zich aanmeldt met precies dat e-mailadres. Vertrekt iemand, dan geef je de plek met één klik vrij voor een ander.'
      ]
    : [];
  const teamHtml = team
    ? `<p style="margin:0 0 10px;color:#e8ca8d;font-size:12px;letter-spacing:.2em;text-transform:uppercase">Zo werkt je team</p>${teamSteps
        .map(
          (s, i) =>
            `<p style="margin:0 0 10px"><strong style="color:#e8ca8d">${i + 1}.</strong> <span style="color:#d9d3c6">${s}</span></p>`
        )
        .join(
          ''
        )}<p style="margin:16px 0 26px;text-align:center"><a href="https://savour.page/?team=1" style="display:inline-block;background:#e8ca8d;color:#111;text-decoration:none;padding:13px 24px;border-radius:999px;font-weight:bold">Team instellen</a></p>`
    : '';
  const plans = [
    [
      'Kostprijs per recept',
      'zie per gerecht en per portie wat het kost, en wat er gebeurt als de prijs van een product verandert.'
    ],
    [
      'Allergenen in één oogopslag',
      'per recept en per samengesteld gerecht, zodat je een vraag van een gast meteen kunt beantwoorden.'
    ]
  ];
  const html = `<!doctype html><html lang="nl"><body style="margin:0;background:#f5f4ef;font-family:Helvetica,Arial,sans-serif;color:#151716">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4ef;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d1314;border-radius:14px;overflow:hidden">
<tr><td style="padding:34px 34px 8px;text-align:center;font-family:Georgia,serif;letter-spacing:.34em;color:#e8ca8d;font-size:20px">SAVOUR</td></tr>
<tr><td style="padding:8px 34px 30px;color:#eee8dc;font-size:15px;line-height:1.65">
<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;color:#eee8dc;margin:18px 0 18px">Bedankt voor je aankoop!</h1>
<p style="margin:0 0 14px">${hi}</p>
<p style="margin:0 0 14px">Wat fijn dat je voor Savour Pro kiest. Savour is gemaakt door chefs, voor chefs, en met jouw steun kunnen we het platform elke week beter maken.</p>
<p style="margin:0 0 22px">${what}</p>
${team ? teamHtml : `<p style="margin:0 0 26px;text-align:center"><a href="https://savour.page" style="display:inline-block;background:#e8ca8d;color:#111;text-decoration:none;padding:13px 24px;border-radius:999px;font-weight:bold">Open Savour</a></p>`}
<p style="margin:0 0 10px;color:#e8ca8d;font-size:12px;letter-spacing:.2em;text-transform:uppercase">Waar we aan werken</p>
${plans.map(([t, d]) => `<p style="margin:0 0 10px"><strong style="color:#eee8dc">${t}</strong> <span style="color:#b9c0ba">— ${d}</span></p>`).join('')}
<p style="margin:16px 0 0;color:#b9c0ba">Heb je een idee of mis je iets in je keuken? Beantwoord deze mail gerust. We lezen alles en bouwen graag wat chefs echt nodig hebben.</p>
<p style="margin:22px 0 0">Veel kookplezier,<br>Het Savour-team</p>
</td></tr>
<tr><td style="padding:16px 34px 26px;border-top:1px solid #243031;color:#87918b;font-size:12px;line-height:1.6">Je factuur ontvang je apart van Stripe. Opzeggen of je betaalmethode wijzigen doe je via Mijn account → Abonnement beheren. Binnen 14 dagen na je eerste betaling kun je zonder reden afzien van je aankoop.<br>Savour · KvK 89674871 · Nederland · contact@savour.page</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${name ? `Hoi ${name.split(' ')[0]},` : 'Hoi,'}

Bedankt voor je aankoop! Wat fijn dat je voor Savour Pro kiest. Savour is gemaakt door chefs, voor chefs, en met jouw steun kunnen we het platform elke week beter maken.

${what}
${team ? `\nZo werkt je team:\n${teamSteps.map((s, i) => `${i + 1}. ${s.replace(/<[^>]+>/g, '')}`).join('\n')}\n\nTeam instellen: https://savour.page/?team=1` : '\nOpen Savour: https://savour.page'}

Waar we aan werken:
${plans.map(([t, d]) => `- ${t}: ${d}`).join('\n')}

Heb je een idee of mis je iets in je keuken? Beantwoord deze mail gerust.

Veel kookplezier,
Het Savour-team

Je factuur ontvang je apart van Stripe. Opzeggen doe je via Mijn account → Abonnement beheren. Binnen 14 dagen na je eerste betaling kun je zonder reden afzien van je aankoop.
Savour · KvK 89674871 · Nederland · contact@savour.page`;
  return { subject: 'Bedankt voor je aankoop — welkom bij Savour Pro', html, text };
}

// Uitnodiging voor een collega die aan een team is toegevoegd. Pro is gekoppeld aan dit e-mailadres.
export function teamInviteMail({ team, inviter, origin = 'https://savour.page' }) {
  const who = inviter ? `${esc(inviter.split(' ')[0])} heeft je` : 'Je bent';
  const whoText = inviter ? `${inviter.split(' ')[0]} heeft je` : 'Je bent';
  const teamName = esc(team || 'je team');
  const btn = (href, label, gold) =>
    `<a href="${href}" style="display:inline-block;margin:4px;${gold ? 'background:#e8ca8d;color:#111' : 'border:1px solid #e8ca8d;color:#e8ca8d'};text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold">${label}</a>`;
  const html = `<!doctype html><html lang="nl"><body style="margin:0;background:#f5f4ef;font-family:Helvetica,Arial,sans-serif;color:#151716">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4ef;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d1314;border-radius:14px;overflow:hidden">
<tr><td style="padding:34px 34px 8px;text-align:center;font-family:Georgia,serif;letter-spacing:.34em;color:#e8ca8d;font-size:20px">SAVOUR</td></tr>
<tr><td style="padding:8px 34px 30px;color:#eee8dc;font-size:15px;line-height:1.65">
<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;color:#eee8dc;margin:18px 0 18px">Je hebt Savour Pro via ${teamName}</h1>
<p style="margin:0 0 14px">${who} ${inviter ? 'toegevoegd aan' : 'toegevoegd aan'} <strong>${teamName}</strong> in Savour. Daarmee heb je Savour Pro: onbeperkt recepten, keukenteams met je collega's en AI die handgeschreven kladjes omzet in nette recepten.</p>
<p style="margin:0 0 10px;color:#e8ca8d;font-size:12px;letter-spacing:.2em;text-transform:uppercase">Zo begin je</p>
<p style="margin:0 0 10px"><strong style="color:#e8ca8d">1.</strong> <span style="color:#d9d3c6">Nog geen account? Maak er een aan met <strong>dit e-mailadres</strong>. Heb je al een account met dit adres, log dan gewoon in.</span></p>
<p style="margin:0 0 22px"><strong style="color:#e8ca8d">2.</strong> <span style="color:#d9d3c6">Je hebt direct Pro. Je hoeft niets te betalen; dat regelt je team.</span></p>
<p style="margin:0 0 22px;text-align:center">${btn(`${origin}/?auth=signup`, 'Account aanmaken', true)}${btn(`${origin}/?auth=login`, 'Inloggen', false)}</p>
<p style="margin:0;color:#b9c0ba">Gebruik je liever een ander e-mailadres? Vraag dan aan wie je heeft toegevoegd om dat adres aan het team toe te voegen.</p>
<p style="margin:22px 0 0">Veel kookplezier,<br>Het Savour-team</p>
</td></tr>
<tr><td style="padding:16px 34px 26px;border-top:1px solid #243031;color:#87918b;font-size:12px;line-height:1.6">Savour is de receptenapp voor de professionele keuken. Je ontvangt deze mail omdat iemand je e-mailadres aan een Savour-team heeft toegevoegd.<br>Savour · KvK 89674871 · Nederland · contact@savour.page</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${whoText} toegevoegd aan ${team || 'je team'} in Savour. Daarmee heb je Savour Pro.

Zo begin je:
1. Nog geen account? Maak er een aan met dit e-mailadres: ${origin}/?auth=signup
   Heb je al een account met dit adres? Log dan in: ${origin}/?auth=login
2. Je hebt direct Pro. Je hoeft niets te betalen; dat regelt je team.

Gebruik je liever een ander e-mailadres? Vraag dan aan wie je heeft toegevoegd om dat adres aan het team toe te voegen.

Het Savour-team
Savour · KvK 89674871 · Nederland · contact@savour.page`;
  return { subject: `Je hebt Savour Pro via ${team || 'je team'}`, html, text };
}

// Een eigenaar van een keukenteam maakte een account voor een medewerker (api/team-invite.js, actie "lid-maken").
// link: om een wachtwoord te kiezen (nieuw account), of leeg als het account al bestond (dan gewoon inloggen).
export function teamMemberMail({ team, inviter, link, werkvloer, passwordFromOwner, origin = 'https://savour.page' }) {
  const teamName = esc(team || 'je keukenteam');
  const who = inviter ? esc(inviter.split(' ')[0]) : 'De eigenaar';
  const whoText = inviter ? inviter.split(' ')[0] : 'De eigenaar';
  const href = link || `${origin}/?auth=login`;
  const label = link ? 'Wachtwoord kiezen' : 'Inloggen';
  const how = link
    ? 'Kies eerst een eigen wachtwoord. Daarna log je in met dit e-mailadres.'
    : passwordFromOwner
      ? `Log in met dit e-mailadres en het wachtwoord dat ${whoText} voor je heeft gekozen. Je kunt het daarna zelf veranderen bij Instellingen.`
      : 'Log in met dit e-mailadres en je eigen wachtwoord.';
  const what = werkvloer
    ? 'Je ziet meteen alle recepten van de zaak: bekijken, omrekenen naar elke batch, printen en delen. Aanpassen doet de eigenaar.'
    : 'Je ziet de recepten van het keukenteam en hebt daarnaast je eigen receptenboek.';
  const html = `<!doctype html><html lang="nl"><body style="margin:0;background:#f5f4ef;font-family:Helvetica,Arial,sans-serif;color:#151716">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4ef;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d1314;border-radius:14px;overflow:hidden">
<tr><td style="padding:34px 34px 8px;text-align:center;font-family:Georgia,serif;letter-spacing:.34em;color:#e8ca8d;font-size:20px">SAVOUR</td></tr>
<tr><td style="padding:8px 34px 30px;color:#eee8dc;font-size:15px;line-height:1.65">
<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;color:#eee8dc;margin:18px 0 18px">De recepten van ${teamName}</h1>
<p style="margin:0 0 14px">${who} heeft een Savour-account voor je klaargezet bij <strong>${teamName}</strong>. ${what}</p>
<p style="margin:0 0 22px">${esc(how)}</p>
<p style="margin:0 0 22px;text-align:center"><a href="${esc(href)}" style="display:inline-block;background:#e8ca8d;color:#111;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold">${label}</a></p>
<p style="margin:0;color:#b9c0ba">Tip: zet Savour op je telefoon of tablet in de keuken via "App installeren" in het menu.</p>
<p style="margin:22px 0 0">Veel kookplezier,<br>Het Savour-team</p>
</td></tr>
<tr><td style="padding:16px 34px 26px;border-top:1px solid #243031;color:#87918b;font-size:12px;line-height:1.6">Je ontvangt deze mail omdat de eigenaar van ${teamName} een Savour-account voor dit e-mailadres heeft aangemaakt. Klopt dat niet? Antwoord dan op deze mail.<br>Savour · KvK 89674871 · Nederland · contact@savour.page</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${whoText} heeft een Savour-account voor je klaargezet bij ${team || 'je keukenteam'}. ${what}

${how}
${href}

Het Savour-team
Savour · KvK 89674871 · Nederland · contact@savour.page`;
  return { subject: `Je Savour-account bij ${team || 'je keukenteam'}`, html, text };
}

// Nieuwsbrief uit /admin. {voornaam} wordt per persoon ingevuld. Lege regel = nieuwe alinea, regels met "- " = lijstje.
export function newsletterMail({ subject, heading, body, buttonLabel, buttonUrl, name, unsubscribeUrl, lang }) {
  const en = lang === 'en';
  const first = String(name || '')
    .trim()
    .split(/\s+/)[0];
  const fill = s => String(s || '').replace(/ ?\{voornaam\}/g, first ? ` ${first}` : '');
  const inline = s => esc(s).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" style="color:#e8ca8d">${u}</a>`);
  const blocks = fill(body)
    .split(/\n\s*\n/)
    .map(b => b.trim())
    .filter(Boolean);
  const blockHtml = b => {
    const lines = b.split('\n');
    if (lines.every(l => /^(- |\d+\. )/.test(l)))
      return lines
        .map(l => {
          const [, mark, rest] = l.match(/^(- |\d+\. )(.*)$/);
          return `<p style="margin:0 0 10px"><strong style="color:#e8ca8d">${mark === '- ' ? '•' : esc(mark.trim())}</strong> <span style="color:#d9d3c6">${inline(rest)}</span></p>`;
        })
        .join('');
    return `<p style="margin:0 0 14px">${lines.map(inline).join('<br>')}</p>`;
  };
  const button =
    buttonLabel && buttonUrl
      ? `<p style="margin:22px 0 22px;text-align:center"><a href="${esc(buttonUrl)}" style="display:inline-block;background:#e8ca8d;color:#111;text-decoration:none;padding:13px 24px;border-radius:999px;font-weight:bold">${esc(buttonLabel)}</a></p>`
      : '';
  const html = `<!doctype html><html lang="${en ? 'en' : 'nl'}"><body style="margin:0;background:#f5f4ef;font-family:Helvetica,Arial,sans-serif;color:#151716">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4ef;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d1314;border-radius:14px;overflow:hidden">
<tr><td style="padding:34px 34px 8px;text-align:center;font-family:Georgia,serif;letter-spacing:.34em;color:#e8ca8d;font-size:20px">SAVOUR</td></tr>
<tr><td style="padding:8px 34px 30px;color:#eee8dc;font-size:15px;line-height:1.65">
${heading ? `<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;color:#eee8dc;margin:18px 0 18px">${esc(fill(heading))}</h1>` : ''}
${blocks.map(blockHtml).join('\n')}
${button}
</td></tr>
<tr><td style="padding:16px 34px 26px;border-top:1px solid #243031;color:#87918b;font-size:12px;line-height:1.6">${en ? 'You are receiving this email because you have a Savour account.' : 'Je ontvangt deze mail omdat je een account hebt bij Savour.'} <a href="${esc(unsubscribeUrl)}" style="color:#87918b">${en ? 'Unsubscribe' : 'Afmelden'}</a><br>Savour · KvK 89674871 · ${en ? 'The Netherlands' : 'Nederland'} · contact@savour.page</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${heading ? `${fill(heading)}\n\n` : ''}${fill(body)}${button ? `\n\n${buttonLabel}: ${buttonUrl}` : ''}

${en ? 'Unsubscribe' : 'Afmelden'}: ${unsubscribeUrl}
Savour · KvK 89674871 · ${en ? 'The Netherlands' : 'Nederland'} · contact@savour.page`;
  return { subject: fill(subject), html, text };
}

// ---- Afmeldlink onder mails aan accounts (nieuwsbrief en herinneringen; één lijst newsletter_optout) ----
// De sleutel hangt aan de serversleutel: zonder die sleutel kan niemand een ander afmelden.
export const newsToken = id =>
  createHmac('sha256', process.env.SUPABASE_SERVICE_ROLE_KEY || '')
    .update(`afmelden:${id}`)
    .digest('hex')
    .slice(0, 32);
export const newsUnsubscribeUrl = (id, lang) =>
  `https://savour.page/api/admin?afmelden=${id}&t=${newsToken(id)}${lang && lang !== 'nl' ? `&lang=${lang}` : ''}`;

// ---- Herinneringsmail (nachtelijk onderhoud, api/_lib/onderhoud.js → sendReminderMails) ----
// kind 'concept': recepten die Savour las en als concept bewaarde, nog niet goedgekeurd.
// kind 'eerste-recepten': na een dag nog geen enkel recept. In de taal van de gebruiker (nl, en, de, es, fr).
const REMINDER_TEXT = {
  nl: {
    conceptSubject: n => (n === 1 ? 'Je hebt nog 1 recept in concept' : `Je hebt nog ${n} recepten in concept`),
    conceptHeading: first => `Je recepten staan klaar${first ? `, ${first}` : ''}`,
    conceptBody: n =>
      n === 1
        ? 'Savour heeft 1 recept voor je gelezen en bewaard als concept. Kijk het even na en keur het goed; dan staat het netjes in je receptenboek.'
        : `Savour heeft ${n} recepten voor je gelezen en bewaard als concept. Kijk ze even na en keur ze goed; dan staan ze netjes in je receptenboek.`,
    conceptButton: 'Concepten bekijken',
    firstSubject: 'Zet je eerste recepten in Savour',
    firstHeading: first => `Zet je eerste recepten erin${first ? `, ${first}` : ''}`,
    firstBody: 'Je account staat klaar, maar je receptenboek is nog leeg. Zo begin je:',
    firstSteps: [
      'Maak een foto van een kladje of een receptkaart.',
      'Of kies een Word- of pdf-bestand, of meteen een hele map.',
      'Savour leest het en zet het voor je klaar. Jij kijkt het na.'
    ],
    firstWarm:
      'Probeer het met één recept dat je toch al ergens hebt liggen. Binnen een minuut staat het netjes in Savour, en omrekenen voor 80 couverts gaat daarna met één tik. Liever dat wij je recepten inladen? Antwoord gewoon op deze mail.',
    firstButton: 'Recept toevoegen',
    tipsHeading: 'Zo haal je meer uit Savour',
    tips: [
      'Omrekenen: één tik en het recept klopt voor het aantal couverts dat je nodig hebt.',
      'Kookmodus: grote letters, en het scherm blijft aan in de keuken.',
      'Mappen: zet je recepten per kaart, post of seizoen bij elkaar.',
      'Je team: nodig je keuken uit om mee te lezen.'
    ],
    whyConcept: 'Je ontvangt deze mail omdat je recepten in concept hebt staan bij Savour.',
    whyFirst: 'Je ontvangt deze mail omdat je een account hebt bij Savour.',
    unsubscribe: 'Deze mails uitzetten',
    country: 'Nederland'
  },
  en: {
    conceptSubject: n => (n === 1 ? 'You still have 1 draft recipe' : `You still have ${n} draft recipes`),
    conceptHeading: first => `Your recipes are ready${first ? `, ${first}` : ''}`,
    conceptBody: n =>
      n === 1
        ? 'Savour read 1 recipe for you and saved it as a draft. Take a quick look and approve it; then it sits neatly in your recipe book.'
        : `Savour read ${n} recipes for you and saved them as drafts. Take a quick look and approve them; then they sit neatly in your recipe book.`,
    conceptButton: 'View drafts',
    firstSubject: 'Add your first recipes to Savour',
    firstHeading: first => `Add your first recipes${first ? `, ${first}` : ''}`,
    firstBody: 'Your account is ready, but your recipe book is still empty. Here is how to start:',
    firstSteps: [
      'Take a photo of a handwritten note or a recipe card.',
      'Or choose a Word or PDF file, or a whole folder at once.',
      'Savour reads it and gets it ready for you. You check it.'
    ],
    firstWarm:
      'Try it with one recipe you already have lying around. Within a minute it sits neatly in Savour, and scaling it for 80 covers is then a single tap. Rather have us load your recipes for you? Just reply to this email.',
    firstButton: 'Add a recipe',
    tipsHeading: 'Get more out of Savour',
    tips: [
      'Scaling: one tap and the recipe fits the number of covers you need.',
      'Cook mode: large text, and the screen stays on in the kitchen.',
      'Folders: group your recipes by menu, station or season.',
      'Your team: invite your kitchen to read along.'
    ],
    whyConcept: 'You are receiving this email because you have draft recipes in Savour.',
    whyFirst: 'You are receiving this email because you have a Savour account.',
    unsubscribe: 'Turn off these emails',
    country: 'The Netherlands'
  },
  de: {
    conceptSubject: n => (n === 1 ? 'Du hast noch 1 Rezept als Entwurf' : `Du hast noch ${n} Rezepte als Entwurf`),
    conceptHeading: first => `Deine Rezepte sind bereit${first ? `, ${first}` : ''}`,
    conceptBody: n =>
      n === 1
        ? 'Savour hat 1 Rezept für dich gelesen und als Entwurf gespeichert. Sieh es kurz durch und gib es frei; dann steht es ordentlich in deinem Rezeptbuch.'
        : `Savour hat ${n} Rezepte für dich gelesen und als Entwurf gespeichert. Sieh sie kurz durch und gib sie frei; dann stehen sie ordentlich in deinem Rezeptbuch.`,
    conceptButton: 'Entwürfe ansehen',
    firstSubject: 'Leg deine ersten Rezepte in Savour an',
    firstHeading: first => `Leg deine ersten Rezepte an${first ? `, ${first}` : ''}`,
    firstBody: 'Dein Konto ist bereit, aber dein Rezeptbuch ist noch leer. So fängst du an:',
    firstSteps: [
      'Fotografiere einen Zettel oder eine Rezeptkarte.',
      'Oder wähle eine Word- oder PDF-Datei, oder gleich einen ganzen Ordner.',
      'Savour liest es und bereitet es für dich vor. Du prüfst es.'
    ],
    firstWarm:
      'Probier es mit einem Rezept, das du sowieso schon irgendwo liegen hast. In einer Minute steht es ordentlich in Savour, und das Umrechnen auf 80 Gedecke geht danach mit einem Tipp. Sollen wir deine Rezepte für dich einladen? Antworte einfach auf diese Mail.',
    firstButton: 'Rezept hinzufügen',
    tipsHeading: 'So holst du mehr aus Savour heraus',
    tips: [
      'Umrechnen: ein Tipp, und das Rezept passt für die Anzahl Gedecke, die du brauchst.',
      'Kochmodus: große Schrift, und der Bildschirm bleibt in der Küche an.',
      'Ordner: sortiere deine Rezepte nach Karte, Posten oder Saison.',
      'Dein Team: lade deine Küche zum Mitlesen ein.'
    ],
    whyConcept: 'Du erhältst diese E-Mail, weil du Rezepte als Entwurf in Savour hast.',
    whyFirst: 'Du erhältst diese E-Mail, weil du ein Konto bei Savour hast.',
    unsubscribe: 'Diese E-Mails abbestellen',
    country: 'Niederlande'
  },
  es: {
    conceptSubject: n => (n === 1 ? 'Aún tienes 1 receta en borrador' : `Aún tienes ${n} recetas en borrador`),
    conceptHeading: first => `Tus recetas están listas${first ? `, ${first}` : ''}`,
    conceptBody: n =>
      n === 1
        ? 'Savour ha leído 1 receta por ti y la ha guardado como borrador. Revísala un momento y apruébala; así queda bien guardada en tu recetario.'
        : `Savour ha leído ${n} recetas por ti y las ha guardado como borradores. Revísalas un momento y apruébalas; así quedan bien guardadas en tu recetario.`,
    conceptButton: 'Ver borradores',
    firstSubject: 'Añade tus primeras recetas a Savour',
    firstHeading: first => `Añade tus primeras recetas${first ? `, ${first}` : ''}`,
    firstBody: 'Tu cuenta está lista, pero tu recetario todavía está vacío. Así empiezas:',
    firstSteps: [
      'Haz una foto de una nota o de una ficha de receta.',
      'O elige un archivo de Word o PDF, o una carpeta entera.',
      'Savour lo lee y te lo deja preparado. Tú lo revisas.'
    ],
    firstWarm:
      'Pruébalo con una receta que ya tengas por ahí. En un minuto estará ordenada en Savour, y escalarla para 80 cubiertos es luego un solo toque. ¿Prefieres que carguemos tus recetas por ti? Responde a este correo.',
    firstButton: 'Añadir receta',
    tipsHeading: 'Saca más partido a Savour',
    tips: [
      'Escalar: un toque y la receta sirve para los cubiertos que necesitas.',
      'Modo cocina: letra grande, y la pantalla se mantiene encendida en la cocina.',
      'Carpetas: agrupa tus recetas por carta, partida o temporada.',
      'Tu equipo: invita a tu cocina a consultarlas.'
    ],
    whyConcept: 'Recibes este correo porque tienes recetas en borrador en Savour.',
    whyFirst: 'Recibes este correo porque tienes una cuenta en Savour.',
    unsubscribe: 'Desactivar estos correos',
    country: 'Países Bajos'
  },
  fr: {
    conceptSubject: n =>
      n === 1 ? 'Il vous reste 1 recette en brouillon' : `Il vous reste ${n} recettes en brouillon`,
    conceptHeading: first => `Vos recettes sont prêtes${first ? `, ${first}` : ''}`,
    conceptBody: n =>
      n === 1
        ? 'Savour a lu 1 recette pour vous et l’a enregistrée en brouillon. Relisez-la rapidement et validez-la ; elle sera alors bien rangée dans votre livre de recettes.'
        : `Savour a lu ${n} recettes pour vous et les a enregistrées en brouillon. Relisez-les rapidement et validez-les ; elles seront alors bien rangées dans votre livre de recettes.`,
    conceptButton: 'Voir les brouillons',
    firstSubject: 'Ajoutez vos premières recettes dans Savour',
    firstHeading: first => `Ajoutez vos premières recettes${first ? `, ${first}` : ''}`,
    firstBody: 'Votre compte est prêt, mais votre livre de recettes est encore vide. Pour commencer :',
    firstSteps: [
      'Prenez en photo une note ou une fiche recette.',
      'Ou choisissez un fichier Word ou PDF, ou tout un dossier.',
      'Savour le lit et le prépare pour vous. Vous le vérifiez.'
    ],
    firstWarm:
      'Essaie avec une recette que tu as déjà sous la main. En une minute, elle est bien rangée dans Savour, et l’adapter pour 80 couverts se fait ensuite d’un seul geste. Tu préfères qu’on importe tes recettes pour toi ? Réponds simplement à ce mail.',
    firstButton: 'Ajouter une recette',
    tipsHeading: 'Tirez davantage de Savour',
    tips: [
      'Recalculer : un geste et la recette s’adapte au nombre de couverts.',
      'Mode cuisine : grands caractères, et l’écran reste allumé en cuisine.',
      'Dossiers : regroupez vos recettes par carte, poste ou saison.',
      'Votre équipe : invitez votre cuisine à consulter les recettes.'
    ],
    whyConcept: 'Vous recevez cet e-mail parce que vous avez des recettes en brouillon dans Savour.',
    whyFirst: 'Vous recevez cet e-mail parce que vous avez un compte Savour.',
    unsubscribe: 'Ne plus recevoir ces e-mails',
    country: 'Pays-Bas'
  }
};

// Eén herinneringsmail in de huisstijl (zelfde kaartje als de nieuwsbrief). Bij een testmail staat bovenaan voor wie hij
// bedoeld was (intendedFor), zodat de eigenaar hem eerst kan bekijken.
export function reminderMail({ kind, name, count = 0, lang = 'nl', unsubscribeUrl, intendedFor = '' }) {
  const L = REMINDER_TEXT[lang] ? lang : 'nl';
  const T = REMINDER_TEXT[L];
  const first = String(name || '')
    .trim()
    .split(/\s+/)[0];
  const concept = kind === 'concept';
  const subject = concept ? T.conceptSubject(count) : T.firstSubject;
  const heading = concept ? T.conceptHeading(first) : T.firstHeading(first);
  const buttonLabel = concept ? T.conceptButton : T.firstButton;
  const buttonUrl = `https://savour.page/?${concept ? 'concepten' : 'toevoegen'}=1`;
  const numbered = (s, mark) =>
    `<p style="margin:0 0 10px"><strong style="color:#e8ca8d">${mark}</strong> <span style="color:#d9d3c6">${esc(s)}</span></p>`;
  const body = concept
    ? `<p style="margin:0 0 14px">${esc(T.conceptBody(count))}</p>`
    : `<p style="margin:0 0 14px">${esc(T.firstBody)}</p>${T.firstSteps.map((s, i) => numbered(s, `${i + 1}.`)).join('')}<p style="margin:14px 0 0">${esc(T.firstWarm)}</p>`;
  const testNote = intendedFor
    ? `<tr><td style="padding:12px 34px;background:#e8ca8d;color:#111;font-size:13px">Testmail. Bedoeld voor: ${esc(intendedFor)}</td></tr>`
    : '';
  const html = `<!doctype html><html lang="${L}"><body style="margin:0;background:#f5f4ef;font-family:Helvetica,Arial,sans-serif;color:#151716">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4ef;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0d1314;border-radius:14px;overflow:hidden">
${testNote}
<tr><td style="padding:34px 34px 8px;text-align:center;font-family:Georgia,serif;letter-spacing:.34em;color:#e8ca8d;font-size:20px">SAVOUR</td></tr>
<tr><td style="padding:8px 34px 30px;color:#eee8dc;font-size:15px;line-height:1.65">
<h1 style="font-family:Georgia,serif;font-weight:normal;font-size:26px;color:#eee8dc;margin:18px 0 18px">${esc(heading)}</h1>
${body}
<p style="margin:22px 0 26px;text-align:center"><a href="${esc(buttonUrl)}" style="display:inline-block;background:#e8ca8d;color:#111;text-decoration:none;padding:13px 24px;border-radius:999px;font-weight:bold">${esc(buttonLabel)}</a></p>
<h2 style="font-family:Georgia,serif;font-weight:normal;font-size:19px;color:#e8ca8d;margin:8px 0 12px">${esc(T.tipsHeading)}</h2>
${T.tips.map(s => numbered(s, '•')).join('\n')}
</td></tr>
<tr><td style="padding:16px 34px 26px;border-top:1px solid #243031;color:#87918b;font-size:12px;line-height:1.6">${esc(concept ? T.whyConcept : T.whyFirst)} <a href="${esc(unsubscribeUrl)}" style="color:#87918b">${esc(T.unsubscribe)}</a><br>Savour · KvK 89674871 · ${esc(T.country)} · contact@savour.page</td></tr>
</table></td></tr></table></body></html>`;
  const steps = T.firstSteps.map((s, i) => `${i + 1}. ${s}`).join('\n');
  const text = [
    intendedFor ? `[Testmail. Bedoeld voor: ${intendedFor}]` : '',
    heading,
    concept ? T.conceptBody(count) : `${T.firstBody}\n${steps}\n\n${T.firstWarm}`,
    `${buttonLabel}: ${buttonUrl}`,
    `${T.tipsHeading}\n${T.tips.map(s => `- ${s}`).join('\n')}`,
    `${T.unsubscribe}: ${unsubscribeUrl}\nSavour · KvK 89674871 · ${T.country} · contact@savour.page`
  ]
    .filter(Boolean)
    .join('\n\n');
  return { subject: intendedFor ? `[Test] ${subject}` : subject, html, text };
}
