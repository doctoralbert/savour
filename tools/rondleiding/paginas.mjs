// De pagina's van de rondleiding, één per taal: tools/rondleiding/pagina.html met de teksten uit
// rondleiding/stappen.json. Wordt gedraaid door tools/build-seo.mjs (die daarna de ?v=-nummers zet).
import fs from 'node:fs';

const ROOT = new URL('../../', import.meta.url);
const LOCALE = { nl: 'nl_NL', en: 'en_GB', de: 'de_DE', es: 'es_ES', fr: 'fr_FR' };
const CONTACT = { nl: '/contact', en: '/en/contact', de: '/de/kontakt', es: '/es/contacto', fr: '/fr/contact' };
const NAAM = { nl: 'Nederlands', en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français' };
export const TALEN = Object.keys(LOCALE);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function maakPaginas() {
  const data = JSON.parse(fs.readFileSync(new URL('rondleiding/stappen.json', ROOT), 'utf8'));
  const sjabloon = fs.readFileSync(new URL('tools/rondleiding/pagina.html', ROOT), 'utf8');
  for (const taal of TALEN) {
    const { pad, pagina } = data[taal];
    const thuis = taal === 'nl' ? '/' : `/${taal}`;
    const tekst = Object.fromEntries(Object.entries(pagina).map(([k, v]) => [k, esc(v)]));
    const waarden = {
      ...tekst,
      taal,
      pad,
      thuis,
      locale: LOCALE[taal],
      contactpad: CONTACT[taal],
      demopad: `${thuis}?demo=1`,
      taalkeuze: tekst.taal,
      einde: pagina.einde.map(([a, b]) => `\n      <li><b>${esc(a)}</b> ${esc(b)}</li>`).join(''),
      talen: TALEN.map(
        t =>
          `<a href="${data[t].pad}" lang="${t}" hreflang="${t}"${t === taal ? ' aria-current="page"' : ''}>${NAAM[t]}</a>`
      ).join('')
    };
    const html = sjabloon.replace(/\{\{(\w+)\}\}/g, (_, k) => {
      if (waarden[k] == null) throw new Error(`Rondleiding: "${k}" ontbreekt voor taal ${taal}.`);
      return waarden[k];
    });
    // Nederlands staat naast de speler, de rest in site/ zoals elke vertaalde pagina (rewrites in vercel.json).
    const uit = new URL(taal === 'nl' ? 'rondleiding/index.html' : `site${pad}/index.html`, ROOT);
    fs.mkdirSync(new URL('./', uit), { recursive: true });
    fs.writeFileSync(uit, html, 'utf8');
  }
}
