// Unieke bezoekers voor de grafiek in het beheer, per periode: maand en 3 maanden per dag, jaar en alles per week zolang
// er minder dan een half jaar te zien is en daarna per maand. Per punt telt elk apparaat één keer, en het totaal van de
// periode is apart geteld (dagen optellen zou iemand die vaker komt dubbel tellen).
const DAY = 86400000;
const at = day => Date.parse(`${day}T12:00:00Z`);
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const short = ms =>
  new Intl.DateTimeFormat('nl-NL', { timeZone: 'UTC', day: 'numeric', month: 'short' }).format(new Date(ms));
const monthName = ms =>
  new Intl.DateTimeFormat('nl-NL', { timeZone: 'UTC', month: 'short', year: 'numeric' }).format(new Date(ms));
// Maandag van de week waar deze dag in valt.
const monday = ms => ms - ((new Date(ms).getUTCDay() + 6) % 7) * DAY;

// visits: [{ day: '2026-12-14', who: 'id' }], today: de dag van vandaag (Nederlandse tijd).
export function visitorRanges(visits, today) {
  const end = at(today);
  const first = visits.reduce((min, v) => (v.day < min ? v.day : min), today);
  const range = (days, byDay) => {
    // Nooit vóór het eerste gemeten bezoek: nullen uit die tijd zeggen niets.
    const start = Math.max(at(first), days ? end - (days - 1) * DAY : 0);
    const from = iso(start);
    const unit = byDay ? 'dag' : end - start < 182 * DAY ? 'week' : 'maand';
    const keyOf = ms => (unit === 'dag' ? iso(ms) : unit === 'week' ? iso(monday(ms)) : iso(ms).slice(0, 7));
    const points = new Map();
    for (let ms = start; ms <= end; ms += DAY) {
      const key = keyOf(ms);
      const p = points.get(key) || { from: ms, people: new Set() };
      p.to = ms;
      points.set(key, p);
    }
    const all = new Set();
    for (const v of visits) {
      if (v.day < from || v.day > today) continue;
      all.add(v.who);
      points.get(keyOf(at(v.day)))?.people.add(v.who);
    }
    return {
      unit,
      from,
      unique: all.size,
      rows: [...points.values()].map(p => ({
        label: unit === 'maand' ? monthName(p.from) : short(p.from),
        tip: unit === 'week' ? (p.to > p.from ? `${short(p.from)} t/m ${short(p.to)}` : short(p.from)) : undefined,
        count: p.people.size
      }))
    };
  };
  return { month: range(30, true), quarter: range(90, true), year: range(365, false), all: range(0, false) };
}
