// Drie taken (één route, zodat Vercel niet meer functies hoeft te bouwen):
// - standaard: een uitnodigingsmail naar een collega die net aan Savour Zakelijk is toegevoegd. Alleen de eigenaar
//   van het abonnement, en alleen voor een adres dat al in het team staat (toevoegen gaat via savour_team_add_member).
// - action "lid-maken": de eigenaar van een keukenteam maakt zelf een account voor een medewerker (Werkvloer of Kok,
//   supabase/2026-12-05-werkvloer.sql). Met een eigen e-mailadres, of met alleen een inlognaam ("lisa.ijsboerinneke")
//   voor wie geen e-mail wil of heeft. Het wachtwoord kiest de eigenaar meteen, of de medewerker zelf via de mail.
// - action "inlog": de eigenaar wijzigt naam, wachtwoord en (bij een inlognaam) de inlognaam, alleen voor medewerkers
//   die hij zelf voor dit keukenteam heeft aangemaakt (app_metadata.created_by). Een account dat iemand zelf al had,
//   kan hij nooit overnemen: dat wijzigt die persoon zelf.
// - action "inlognaam" (zonder inloggen): een medewerker met een inlognaam én een eigen e-mailadres logt in met de
//   inlognaam. Het account heeft dan het e-mailadres; de inlognaam staat in app_metadata.login_name. De server geeft
//   het adres alleen terug als het wachtwoord klopt (supabase/2026-12-08-teamleden-naam-uit-account.sql).
import { getUserFromRequest, passwordMatches } from './_lib/auth.js';
import {
  select,
  hasServiceRole,
  rpc,
  ensureUser,
  findUserByEmail,
  passwordLink,
  insertIgnore,
  update,
  createUserWithPassword,
  updateAuthUser,
  getAuthUser
} from './_lib/supabase-admin.js';
import { sendMail, teamInviteMail, teamMemberMail, LOGIN_NAME_DOMAIN } from './_lib/mail.js';
import { siteOrigin } from './_lib/origin.js';

// Hooguit zoveel leden per keukenteam via deze route (tegen misbruik; de echte teams zijn veel kleiner).
const MAX_TEAM_MEMBERS = 60;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// Inlognaam: kleine letters, cijfers, punt, streepje en liggend streepje; 3 tot 40 tekens.
const LOGIN = /^[a-z0-9][a-z0-9._-]{1,38}[a-z0-9]$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!hasServiceRole()) return res.status(503).json({ error: 'Mail is nog niet ingesteld.', code: 'not_configured' });
  if (req.body?.action === 'inlognaam') return loginNameEmail(req, res);
  const user = await getUserFromRequest(req);
  if (!user) return res.status(401).json({ error: 'Log opnieuw in.' });
  if (req.body?.action === 'lid-maken') return createMember(req, res, user);
  if (req.body?.action === 'inlog') return changeMemberLogin(req, res, user);
  const email = String(req.body?.email || '')
    .trim()
    .toLowerCase();
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Ongeldig e-mailadres.' });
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

// Het keukenteam van de eigenaar, en of die Pro heeft. Geeft een foutantwoord terug, of { map }.
async function ownTeam(res, user, mapId) {
  if (!/^[0-9a-f-]{36}$/i.test(mapId)) return { fail: res.status(400).json({ error: 'Onbekend keukenteam.' }) };
  const [map] = await select(
    'shared_maps',
    `id=eq.${encodeURIComponent(mapId)}&owner_id=eq.${encodeURIComponent(user.id)}&select=id,name`
  );
  if (!map)
    return { fail: res.status(403).json({ error: 'Alleen de eigenaar van dit keukenteam kan leden beheren.' }) };
  if (!(await rpc('savour_is_pro', { _user: user.id })))
    return { fail: res.status(403).json({ error: 'Een keukenteam werkt met Savour Pro.', code: 'pro_required' }) };
  return { map };
}

// Het e-mailadres van het account met deze inlognaam (app_metadata.login_name), of null. Zonder de SQL: null.
async function emailOfLoginName(login) {
  const email = await rpc('savour_login_name_email', { _login: login }).catch(() => null);
  return typeof email === 'string' && email ? email.toLowerCase() : null;
}

// Is deze inlognaam vrij (of al van dit account)? Zowel het interne adres login@medewerker... als een gekoppelde
// inlognaam van een account met een eigen e-mailadres tellen.
async function loginNameFree(login, userId = null) {
  const direct = await findUserByEmail(`${login}@${LOGIN_NAME_DOMAIN}`);
  if (direct && direct.id !== userId) return false;
  const linked = await emailOfLoginName(login);
  if (!linked) return true;
  const owner = await findUserByEmail(linked);
  return !!owner && owner.id === userId;
}

// Inloggen met een inlognaam bij een account dat een e-mailadres heeft: geeft dat adres terug als het wachtwoord
// klopt; daarna logt de app gewoon in met adres en wachtwoord (js/features/auth.js). Altijd dezelfde foutmelding,
// zodat niemand kan uitproberen welke inlognamen bestaan.
async function loginNameEmail(req, res) {
  const login = String(req.body?.login || '')
    .trim()
    .toLowerCase();
  const password = String(req.body?.password || '');
  const wrong = () => res.status(401).json({ error: 'Invalid login credentials' });
  if (!LOGIN.test(login) || !password || password.length > 72) return wrong();
  try {
    const email = await emailOfLoginName(login);
    if (!email || !(await passwordMatches(email, password))) return wrong();
    return res.status(200).json({ email });
  } catch (error) {
    console.error('Inlognaam opzoeken', error);
    return wrong();
  }
}

// Heeft deze eigenaar een lopend jaarabonnement Savour Zakelijk?
async function hasYearlyBusiness(userId) {
  const orgs = await select(
    'organizations',
    `owner_id=eq.${encodeURIComponent(userId)}&select=plan,status,current_period_end`
  ).catch(() => []);
  const now = Date.now();
  // Zelfde regel als savour_org_active in de database.
  return (orgs || []).some(
    o =>
      String(o.plan || '').endsWith('_year') &&
      ['active', 'trialing', 'past_due'].includes(o.status) &&
      (!o.current_period_end || new Date(o.current_period_end).getTime() > now)
  );
}

function passwordProblem(password) {
  if (password.length < 8) return 'Kies een wachtwoord van minstens 8 tekens.';
  if (password.length > 72) return 'Kies een korter wachtwoord (hooguit 72 tekens).';
  return '';
}

async function createMember(req, res, user) {
  const mapId = String(req.body?.map_id || '');
  const name = String(req.body?.name || '')
    .trim()
    .slice(0, 80);
  const werkvloer = req.body?.werkvloer !== false;
  const password = String(req.body?.password || '');
  const login = String(req.body?.login || '')
    .trim()
    .toLowerCase();
  let email = String(req.body?.email || '')
    .trim()
    .toLowerCase();
  // Zonder e-mail: een inlognaam, en dan moet de eigenaar het wachtwoord kiezen (er gaat geen mail uit).
  if (!email) {
    if (!LOGIN.test(login))
      return res
        .status(400)
        .json({ error: 'Kies een inlognaam van 3 tot 40 tekens: letters, cijfers, punt of streepje.' });
    if (!password) return res.status(400).json({ error: 'Kies een wachtwoord voor deze medewerker.' });
    email = `${login}@${LOGIN_NAME_DOMAIN}`;
  } else if (!EMAIL.test(email) || email.endsWith('@' + LOGIN_NAME_DOMAIN))
    return res.status(400).json({ error: 'Ongeldig e-mailadres.' });
  if (password && passwordProblem(password)) return res.status(400).json({ error: passwordProblem(password) });
  if (email === String(user.email || '').toLowerCase())
    return res.status(400).json({ error: 'Dit is je eigen e-mailadres.' });
  const byLogin = email.endsWith('@' + LOGIN_NAME_DOMAIN);
  try {
    const { fail, map } = await ownTeam(res, user, mapId);
    if (fail) return fail;
    // Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk (in de code: organisatie, plan team*_year).
    // Bestaande werkvloer-leden blijven werken; dit geldt voor nieuwe. Ook de database controleert het
    // (supabase/2026-12-08-werkvloer-alleen-zakelijk-jaar.sql).
    if (werkvloer && !(await hasYearlyBusiness(user.id)))
      return res.status(403).json({
        error: 'Werkvloer-accounts horen bij een jaarabonnement Savour Zakelijk 5, 10 of 25.',
        code: 'needs_business_year'
      });
    const members = await select('shared_map_members', `shared_map_id=eq.${encodeURIComponent(mapId)}&select=user_id`);
    if (members.length >= MAX_TEAM_MEMBERS)
      return res.status(400).json({ error: 'Dit keukenteam heeft het maximale aantal leden.' });
    const found = await findUserByEmail(email);
    if (byLogin && (found || !(await loginNameFree(login))))
      return res.status(409).json({ error: 'Deze inlognaam bestaat al. Kies een andere.' });
    const existed = !!found;
    // Een bestaand account houdt altijd zijn eigen wachtwoord; dat verandert de eigenaar nooit.
    const account =
      found ||
      (password
        ? await createUserWithPassword(email, password, name, { werkvloer_team: mapId, created_by: user.id })
        : await ensureUser(email, name));
    const userId = account?.id;
    if (!userId) throw new Error('Account niet aangemaakt.');
    // Nieuw account met een e-mailadres: onthouden dat de eigenaar het maakte, zodat hij later naam en wachtwoord
    // kan wijzigen (action "inlog"). Een bestaand account blijft van de persoon zelf.
    if (!found && !password)
      await updateAuthUser(userId, { app_metadata: { werkvloer_team: mapId, created_by: user.id } }).catch(() => {});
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
    // Profiel meteen compleet (naam en adres), zodat de ledenlijst de medewerker direct goed toont.
    await insertIgnore('profiles', [{ id: userId, email, ...(name ? { name } : {}) }], 'id').catch(() => {});
    if (name) await update('profiles', `id=eq.${encodeURIComponent(userId)}&name=is.null`, { name }).catch(() => {});
    if (!existed)
      await update('profiles', `id=eq.${encodeURIComponent(userId)}&email=is.null`, { email }).catch(() => {});
    // Inlognaam: geen mail (er is geen adres). Anders een mail: met wachtwoordlink, of "log in" als het wachtwoord
    // al gekozen is of het account al bestond.
    let sent = false;
    if (!byLogin) {
      const origin = siteOrigin(req);
      const link = existed || password ? '' : await passwordLink(email, origin);
      const [profile] = await select('profiles', `id=eq.${encodeURIComponent(user.id)}&select=name`).catch(() => []);
      sent = await sendMail({
        to: email,
        replyTo: user.email || undefined,
        ...teamMemberMail({
          team: map.name,
          inviter: profile?.name || '',
          link,
          werkvloer,
          origin,
          passwordFromOwner: !!password && !existed
        })
      });
    }
    return res.status(200).json({ sent, existed, user_id: userId, login: byLogin ? login : '' });
  } catch (error) {
    console.error('Teamlid aanmaken', error);
    return res.status(500).json({ error: 'Het account kon niet worden aangemaakt.' });
  }
}

async function changeMemberLogin(req, res, user) {
  const mapId = String(req.body?.map_id || '');
  const userId = String(req.body?.user_id || '');
  const password = String(req.body?.password || '');
  const login = String(req.body?.login || '')
    .trim()
    .toLowerCase();
  const name = req.body?.name == null ? null : String(req.body.name).trim().slice(0, 80);
  // Een (nieuw) eigen e-mailadres: ook voor een account met alleen een inlognaam; daarna logt die met het adres in.
  const newEmail = String(req.body?.email || '')
    .trim()
    .toLowerCase();
  if (!password && !login && !name && !newEmail) return res.status(400).json({ error: 'Er is niets veranderd.' });
  if (password && passwordProblem(password)) return res.status(400).json({ error: passwordProblem(password) });
  if (newEmail && (!EMAIL.test(newEmail) || newEmail.endsWith('@' + LOGIN_NAME_DOMAIN)))
    return res.status(400).json({ error: 'Ongeldig e-mailadres.' });
  if (newEmail && newEmail === String(user.email || '').toLowerCase())
    return res.status(400).json({ error: 'Dit is je eigen e-mailadres.' });
  if (login && !LOGIN.test(login))
    return res
      .status(400)
      .json({ error: 'Kies een inlognaam van 3 tot 40 tekens: letters, cijfers, punt of streepje.' });
  if (!/^[0-9a-f-]{36}$/i.test(userId)) return res.status(400).json({ error: 'Onbekende medewerker.' });
  try {
    const { fail } = await ownTeam(res, user, mapId);
    if (fail) return fail;
    const [member] = await select(
      'shared_map_members',
      `shared_map_id=eq.${encodeURIComponent(mapId)}&user_id=eq.${encodeURIComponent(userId)}&select=user_id`
    );
    const account = member ? await getAuthUser(userId) : null;
    const own = account && account.app_metadata?.created_by === user.id;
    if (!own)
      return res.status(403).json({
        error:
          'Deze medewerker had al een eigen Savour-account. Naam en wachtwoord wijzigt die zelf (Instellingen of Wachtwoord vergeten).'
      });
    // Inlognaam en e-mailadres naast elkaar: zonder eigen adres is het account login@medewerker...; met een eigen
    // adres is het account dat adres en blijft de inlognaam in app_metadata.login_name, zodat beide werken.
    const currentEmail = String(account.email || '').toLowerCase();
    const byLogin = currentEmail.endsWith('@' + LOGIN_NAME_DOMAIN);
    const currentLogin = byLogin ? currentEmail.split('@')[0] : String(account.app_metadata?.login_name || '');
    const nextLogin = login || currentLogin;
    if (login && login !== currentLogin && !(await loginNameFree(login, userId)))
      return res.status(409).json({ error: 'Deze inlognaam bestaat al. Kies een andere.' });
    const changes = {};
    if (password) changes.password = password;
    if (newEmail && newEmail !== currentEmail) {
      if (await findUserByEmail(newEmail))
        return res.status(409).json({ error: 'Er is al een Savour-account met dit e-mailadres.' });
      Object.assign(changes, { email: newEmail, email_confirm: true });
    } else if (byLogin && nextLogin !== currentLogin) {
      Object.assign(changes, { email: `${nextLogin}@${LOGIN_NAME_DOMAIN}`, email_confirm: true });
    }
    // Eigen adres (nu of straks): de inlognaam bewaren als tweede manier om in te loggen.
    const ownEmail = !!changes.email && !changes.email.endsWith('@' + LOGIN_NAME_DOMAIN) ? true : !byLogin;
    if (ownEmail && nextLogin && nextLogin !== String(account.app_metadata?.login_name || ''))
      changes.app_metadata = { ...(account.app_metadata || {}), login_name: nextLogin };
    if (Object.keys(changes).length) await updateAuthUser(userId, changes);
    // De ledenlijst leest het adres uit profiles (get_my_shared_map_members).
    if (changes.email)
      await update('profiles', `id=eq.${encodeURIComponent(userId)}`, { email: changes.email }).catch(() => {});
    if (name) await update('profiles', `id=eq.${encodeURIComponent(userId)}`, { name });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Inlog medewerker', error);
    return res.status(500).json({ error: 'De inlog kon niet worden aangepast.' });
  }
}
