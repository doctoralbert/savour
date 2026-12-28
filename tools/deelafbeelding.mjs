// Legt de deelafbeeldingen vast (tools/deelafbeelding.html): vijf talen, breed en vierkant.
//   node tools/deelafbeelding.mjs [map]     standaard assets/deel/; nodig: Playwright met Chromium
import fs from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = new URL('../', import.meta.url).pathname;
const OUT = process.argv[2] || `${ROOT}assets/deel`;
const NAME = {
  nl: 'savour-page-receptenapp-voor-koks',
  en: 'savour-page-recipe-app-for-chefs',
  de: 'savour-page-rezepte-app-fuer-koeche',
  es: 'savour-page-app-de-recetas-para-cocineros',
  fr: 'savour-page-appli-de-recettes-pour-cuisiniers'
};
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
await Promise.all(
  Object.entries(NAME).flatMap(([taal, naam]) =>
    ['breed', 'vierkant'].map(async vorm => {
      const p = await b.newPage({ viewport: { width: 1200, height: vorm === 'breed' ? 630 : 1200 } });
      await p.goto(`file://${ROOT}tools/deelafbeelding.html?vorm=${vorm}&taal=${taal}`);
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({
        path: `${OUT}/${naam}${vorm === 'breed' ? '' : '-vierkant'}.jpg`,
        type: 'jpeg',
        quality: 88
      });
    })
  )
);
await b.close();
