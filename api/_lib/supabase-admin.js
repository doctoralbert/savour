// Database-aanroepen namens de server, met de service-role-sleutel (alleen op Vercel, nooit in de browser).
// Nodig voor Pro: alleen de server mag abonnementen en de AI-teller bijwerken.
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://qmzfqfmpylkgcnxsedse.supabase.co';

export function hasServiceRole() {
  return !!process.env.SUPABASE_SERVICE_ROLE_KEY;
}

async function adminFetch(path, { method = 'GET', body, prefer } = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY ontbreekt in Vercel Environment Variables.');
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {})
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) throw new Error(data?.message || `Database-fout (${response.status})`);
  return data;
}

export function rpc(name, args) {
  return adminFetch(`/rest/v1/rpc/${name}`, { method: 'POST', body: args });
}

export async function getSubscription(userId) {
  const rows = await adminFetch(`/rest/v1/subscriptions?user_id=eq.${encodeURIComponent(userId)}&select=*`);
  return rows?.[0] || null;
}

export async function findSubscriptionByCustomer(customerId) {
  const rows = await adminFetch(
    `/rest/v1/subscriptions?stripe_customer_id=eq.${encodeURIComponent(customerId)}&select=*`
  );
  return rows?.[0] || null;
}

// Algemene tabeltoegang voor de server (beheerscherm, teams).
export function select(table, query) {
  return adminFetch(`/rest/v1/${table}?${query}`);
}

// Aantal rijen in een tabel, zonder de rijen zelf op te halen (de database telt en geeft het totaal in de kop).
export async function countRows(table) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY ontbreekt in Vercel Environment Variables.');
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=id`, {
    method: 'HEAD',
    headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: 'count=exact', Range: '0-0' }
  });
  const total = Number(String(response.headers.get('content-range') || '').split('/')[1]);
  if (!response.ok || !Number.isFinite(total)) throw new Error(`Tellen mislukt (${table}, ${response.status})`);
  return total;
}

export function insert(table, row) {
  return adminFetch(`/rest/v1/${table}`, { method: 'POST', body: row, prefer: 'return=minimal' });
}

export function update(table, query, values) {
  return adminFetch(`/rest/v1/${table}?${query}`, { method: 'PATCH', body: values, prefer: 'return=minimal' });
}

export function remove(table, query) {
  return adminFetch(`/rest/v1/${table}?${query}`, { method: 'DELETE', prefer: 'return=minimal' });
}

// Nieuw account via een uitnodiging: Supabase mailt een link waarmee de gebruiker zelf een wachtwoord kiest.
export function inviteUser(email, data, redirectTo) {
  return adminFetch(`/auth/v1/invite?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: 'POST',
    body: { email, data }
  });
}

// Account definitief verwijderen uit Supabase Auth (de gegevens zijn dan al opgeruimd, zie api/admin.js).
export function deleteAuthUser(userId) {
  return adminFetch(`/auth/v1/admin/users/${encodeURIComponent(userId)}`, { method: 'DELETE' });
}

// E-mailadres van een account als bevestigd markeren (beheerder bevestigt handmatig, zie api/admin.js).
export function confirmAuthUser(userId) {
  return adminFetch(`/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
    method: 'PUT',
    body: { email_confirm: true }
  });
}

// Account met een wachtwoord dat de eigenaar van een keukenteam koos (api/team-invite.js, lid-maken). Meteen bevestigd.
export function createUserWithPassword(email, password, name, appMetadata = {}) {
  return adminFetch('/auth/v1/admin/users', {
    method: 'POST',
    body: {
      email: String(email).trim().toLowerCase(),
      password,
      email_confirm: true,
      user_metadata: name ? { name } : {},
      app_metadata: appMetadata
    }
  });
}

// Inlognaam (e-mail) en/of wachtwoord van een medewerker met een inlognaam wijzigen (zie api/team-invite.js, inlog).
export function updateAuthUser(userId, changes) {
  return adminFetch(`/auth/v1/admin/users/${encodeURIComponent(userId)}`, { method: 'PUT', body: changes });
}

// Instellingen van een account die alleen de server mag zetten (app_metadata), bijv. de eigen apparaten van de beheerder.
export function updateAppMetadata(userId, appMetadata) {
  return adminFetch(`/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
    method: 'PUT',
    body: { app_metadata: appMetadata }
  });
}

// Alle accounts (Supabase Auth), per pagina van 1000.
export async function listUsers() {
  const users = [];
  for (let page = 1; page < 50; page++) {
    const data = await adminFetch(`/auth/v1/admin/users?page=${page}&per_page=1000`);
    const batch = data?.users || [];
    users.push(...batch);
    if (batch.length < 1000) break;
  }
  return users;
}

// Het team van een eigenaar: aanmaken of bijwerken (één team per eigenaar).
export async function upsertOrganization(row) {
  const rows = await adminFetch('/rest/v1/organizations?on_conflict=owner_id', {
    method: 'POST',
    body: { ...row, updated_at: new Date().toISOString() },
    prefer: 'resolution=merge-duplicates,return=representation'
  });
  return rows?.[0] || null;
}

// Maakt of werkt de abonnementsregel van een gebruiker bij.
export function upsertSubscription(row) {
  return adminFetch('/rest/v1/subscriptions?on_conflict=user_id', {
    method: 'POST',
    body: { ...row, updated_at: new Date().toISOString() },
    prefer: 'resolution=merge-duplicates,return=minimal'
  });
}

// Eén account opvragen (Supabase Auth), bijv. degene die een collega uitnodigde.
export async function getAuthUser(userId) {
  try {
    return await adminFetch(`/auth/v1/admin/users/${encodeURIComponent(userId)}`);
  } catch {
    return null;
  }
}

// ---- Privé-opslag (Supabase Storage) voor de inlaadservice: bucket 'aanleveringen' ----
// Paden zijn "<aanlevering-id>/<bestandsnaam>"; elk deel wordt apart gecodeerd.
const storagePath = path => path.split('/').map(encodeURIComponent).join('/');

// Eenmalige uploadlink: de browser zet het bestand er zelf neer (PUT), zonder de service-role-sleutel te zien.
export async function storageUploadUrl(bucket, path) {
  const d = await adminFetch(`/storage/v1/object/upload/sign/${bucket}/${storagePath(path)}`, {
    method: 'POST',
    body: {}
  });
  return `${SUPABASE_URL}/storage/v1${d.url}`;
}

// Tijdelijke downloadlink (standaard een uur geldig).
export async function storageDownloadUrl(bucket, path, expiresIn = 3600) {
  const d = await adminFetch(`/storage/v1/object/sign/${bucket}/${storagePath(path)}`, {
    method: 'POST',
    body: { expiresIn }
  });
  // "download" laat de browser het bestand opslaan in plaats van openen.
  return `${SUPABASE_URL}/storage/v1${d.signedURL}&download=`;
}

// Bestanden in een map: [{ name, metadata: { size } }].
export async function storageList(bucket, prefix) {
  const rows = await adminFetch(`/storage/v1/object/list/${bucket}`, {
    method: 'POST',
    body: { prefix, limit: 1000, sortBy: { column: 'created_at', order: 'asc' } }
  });
  return (rows || []).filter(r => r.id);
}

// Een bestand in de opslag zetten (bytes, niet als JSON). upsert: een bestaand bestand overschrijven.
export async function storageUpload(bucket, path, bytes, contentType, { upsert = false } = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY ontbreekt in Vercel Environment Variables.');
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${storagePath(path)}`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': contentType || 'application/octet-stream',
      'x-upsert': upsert ? 'true' : 'false'
    },
    body: bytes
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Opslaan in ${bucket} mislukt (${response.status}): ${text.slice(0, 200)}`);
  }
  return true;
}

export function storageRemove(bucket, paths) {
  if (!paths.length) return Promise.resolve([]);
  return adminFetch(`/storage/v1/object/${bucket}`, { method: 'DELETE', body: { prefixes: paths } });
}

// ---- Accounts voor de inlaadservice ----
// Bestaand account op e-mailadres zoeken (kleine gebruikersaantallen: de hele lijst doorlopen is prima).
export async function findUserByEmail(email) {
  const want = String(email || '')
    .trim()
    .toLowerCase();
  if (!want) return null;
  return (await listUsers()).find(u => String(u.email || '').toLowerCase() === want) || null;
}

// Account aanmaken zonder mail en zonder wachtwoord; de persoon kiest later zelf een wachtwoord via een link.
export async function ensureUser(email, name) {
  const existing = await findUserByEmail(email);
  if (existing) return existing;
  return adminFetch('/auth/v1/admin/users', {
    method: 'POST',
    body: { email: String(email).trim().toLowerCase(), email_confirm: true, user_metadata: name ? { name } : {} }
  });
}

// Link om een (nieuw) wachtwoord te kiezen, zonder dat Supabase zelf mailt. De app handelt
// ?token_hash=...&type=recovery af (js/features/auth.js) en vraagt dan om een wachtwoord.
export async function passwordLink(email, origin) {
  const d = await adminFetch('/auth/v1/admin/generate_link', { method: 'POST', body: { type: 'recovery', email } });
  const hash = d?.hashed_token || d?.properties?.hashed_token;
  if (!hash) throw new Error('Kon geen wachtwoordlink maken.');
  return `${origin}/?token_hash=${encodeURIComponent(hash)}&type=recovery`;
}

// Rijen toevoegen en de nieuwe rijen terugkrijgen (voor id's van nieuwe recepten, mappen enz.).
// Eenmalige inloglink (één uur geldig) zonder wachtwoord en zonder mail; alleen voor de beheerder bij het
// inrichten via de import service (api/admin.js → intakeOwnerLink). Het wachtwoord van het account blijft gelijk.
export async function loginLink(email, origin) {
  const d = await adminFetch('/auth/v1/admin/generate_link', { method: 'POST', body: { type: 'magiclink', email } });
  const hash = d?.hashed_token || d?.properties?.hashed_token;
  if (!hash) throw new Error('Kon geen inloglink maken.');
  return `${origin}/?token_hash=${encodeURIComponent(hash)}&type=magiclink`;
}

export function insertReturning(table, rows) {
  return adminFetch(`/rest/v1/${table}`, { method: 'POST', body: rows, prefer: 'return=representation' });
}

// Rijen toevoegen; bestaat de combinatie al (on_conflict), dan niets doen.
export function insertIgnore(table, rows, onConflict) {
  return adminFetch(`/rest/v1/${table}?on_conflict=${onConflict}`, {
    method: 'POST',
    body: rows,
    prefer: 'resolution=ignore-duplicates,return=minimal'
  });
}

// Rijen toevoegen of bijwerken op een unieke combinatie (on_conflict), bijv. een beslissing over een ingrediënt.
// Geeft de opgeslagen rijen terug.
export function upsert(table, rows, onConflict) {
  return adminFetch(`/rest/v1/${table}?on_conflict=${onConflict}`, {
    method: 'POST',
    body: rows,
    prefer: 'resolution=merge-duplicates,return=representation'
  });
}
