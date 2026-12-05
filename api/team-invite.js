// Twee taken (één route, zodat Vercel niet meer functies hoeft te bouwen):
// - standaard: een uitnodigingsmail naar een collega die net aan een teamabonnement is toegevoegd. Alleen de eigenaar
//   van het abonnement, en alleen voor een adres dat al in het team staat (toevoegen gaat via savour_team_add_member).
// - action "lid-maken": de eigenaar van een keukenteam maakt zelf een account voor een medewerker (Werkvloer of Kok,
//   supabase/2026-12-05-werkvloer.sql). Nieuw account: zonder wachtwoord, de medewerker kiest dat via de link in de mail.
import { getUserFromRequest } from './_lib/auth.js';
import {
  select,
  hasServiceRole,
  rpc,
  ensureUser,
  findUserByEmail,
  passwordLink,
  insertIgnore,
  update
} from './_lib/supabase-admin.js';
import { sendMail, teamInviteMail, teamMemberMail } from './_lib/mail.js';
import { siteOrigin } from './_lib/origin.js';

// Hooguit zoveel leden per keukenteam via deze route (tegen misbruik; de echte teams zijn veel kleiner).
const MAX_TEAM_MEMBERS = 60;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!hasServiceRole()) return res.status(503).json({ error: 'Mail is nog niet ingesteld.', code: 'not_configured' });
  const user = await getUserFromRequest(req);
  if (!user) return res.status(401).json({ error: 'Log opnieuw in.' });
  const email = String(req.body?.email || '')
    .trim()
    .toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Ongeldig e-mailadres.' });
  if (req.body?.action === 'lid-maken') return createMember(req, res, user, email);
  try {
    const [org] = await select(
      'organizations',
      `owner_id=eq.${encodeURIComponent(user.id)}&select=id,name,seats,status`
    );
    if (!org || org.status === 'inactive') return res.status(403).json({ error: 'Je hebt geen actief team.' });
    const [member] = await select(
      'organization_members',
      `organization_id=eq.${encodeURIComponent(org.id)}&email=eq.${encodeURIComponent(email)}&select=email,added_at`
    );
    if (!member) return res.status(404).json({ error: 'Dit e-mailadres staat niet in je team.' });
    const [profile] = await select('profiles', `id=eq.${encodeURIComponent(user.id)}&select=name`).catch(() => []);
    const sent = await sendMail({
      to: email,
      replyTo: user.email || undefined,
      ...teamInviteMail({
        team: org.name,
        inviter: profile?.name || '',
        origin: siteOrigin(req)
      })
    });
    return res.status(200).json({ sent });
  } catch (error) {
    console.error('Team-uitnodiging', error);
    return res.status(500).json({ error: 'Uitnodiging kon niet worden verstuurd.' });
  }
}

async function createMember(req, res, user, email) {
  const mapId = String(req.body?.map_id || '');
  const name = String(req.body?.name || '')
    .trim()
    .slice(0, 80);
  const werkvloer = req.body?.werkvloer !== false;
  if (!/^[0-9a-f-]{36}$/i.test(mapId)) return res.status(400).json({ error: 'Onbekend keukenteam.' });
  if (email === String(user.email || '').toLowerCase())
    return res.status(400).json({ error: 'Dit is je eigen e-mailadres.' });
  try {
    const [map] = await select(
      'shared_maps',
      `id=eq.${encodeURIComponent(mapId)}&owner_id=eq.${encodeURIComponent(user.id)}&select=id,name`
    );
    if (!map) return res.status(403).json({ error: 'Alleen de eigenaar van dit keukenteam kan leden aanmaken.' });
    if (!(await rpc('savour_is_pro', { _user: user.id })))
      return res.status(403).json({ error: 'Een keukenteam werkt met Savour Pro.', code: 'pro_required' });
    const members = await select('shared_map_members', `shared_map_id=eq.${encodeURIComponent(mapId)}&select=user_id`);
    if (members.length >= MAX_TEAM_MEMBERS)
      return res.status(400).json({ error: 'Dit keukenteam heeft het maximale aantal leden.' });
    const found = await findUserByEmail(email);
    const existed = !!found;
    const account = found || (await ensureUser(email, name));
    const userId = account?.id;
    if (!userId) throw new Error('Account niet aangemaakt.');
    if (members.some(m => m.user_id === userId))
      return res.status(409).json({ error: 'Deze persoon zit al in dit keukenteam.' });
    const row = { shared_map_id: mapId, user_id: userId, role: 'viewer', werkvloer };
    try {
      await insertIgnore('shared_map_members', [row], 'shared_map_id,user_id');
    } catch (e) {
      // Zonder supabase/2026-12-05-werkvloer.sql bestaat de kolom werkvloer nog niet.
      if (!/werkvloer/.test(String(e?.message || ''))) throw e;
      if (werkvloer) return res.status(503).json({ error: 'Werkvloer is nog niet ingesteld.', code: 'not_configured' });
      delete row.werkvloer;
      await insertIgnore('shared_map_members', [row], 'shared_map_id,user_id');
    }
    if (name) await update('profiles', `id=eq.${encodeURIComponent(userId)}&name=is.null`, { name }).catch(() => {});
    const origin = siteOrigin(req);
    const link = existed ? '' : await passwordLink(email, origin);
    const [profile] = await select('profiles', `id=eq.${encodeURIComponent(user.id)}&select=name`).catch(() => []);
    const sent = await sendMail({
      to: email,
      replyTo: user.email || undefined,
      ...teamMemberMail({ team: map.name, inviter: profile?.name || '', link, werkvloer, origin })
    });
    return res.status(200).json({ sent, existed, user_id: userId });
  } catch (error) {
    console.error('Teamlid aanmaken', error);
    return res.status(500).json({ error: 'Het account kon niet worden aangemaakt.' });
  }
}
