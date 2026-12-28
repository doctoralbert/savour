// Bouwt de publieke website: de startpagina (in index.html), de losse pagina's (functies, voor wie, over ons,
// prijzen, blog, FAQ, gids, contact, voorwaarden, privacy) in het Nederlands, Engels, Duits en Spaans, en sitemap.xml.
// Zoekmachines en AI-assistenten lezen deze gewone HTML zonder JavaScript.
// Teksten: tools/site-content.mjs en tools/site-blog.mjs (NL en EN), tools/site-pages-de.mjs, -es.mjs en -fr.mjs (DE, ES en FR),
// js/features/public-pages.js + de Pro-pagina (uit de app, vertaald via tools/vertalingen.mjs).
// Draai na het aanpassen van teksten:  node tools/build-i18n.mjs && node tools/build-seo.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { strings, patterns } from './vertalingen.mjs';
import { maakPaginas as maakRondleiding } from './rondleiding/paginas.mjs';
import { pagePrint } from './sitemap-datum.mjs';
import { READ_NEXT, HOME_HANDY, PAGE_MORE, POST_MORE, ALLERGEN_LIST } from './site-handig.mjs';
import { UI, KLADJE, FEATURES, AUDIENCES, STORY, HOME, POSTS } from './site-content.mjs';
import { EXTRA_LANGS } from './site-content-extra.mjs';
import { KLADJE_REAL } from './site-kladje.mjs';
import { HERO_BEURRE } from './site-hero-beurre.mjs';
import { BLOG } from './site-blog.mjs';
import { TEMP_POSTS_DE } from './site-blog-temperaturen-de.mjs';
import {
  ALLERGEN_POST,
  ALLERGEN_POST_DE,
  ALLERGEN_POST_ES,
  ALLERGEN_POST_FR,
  LIST_PAGE,
  LIST_SLUGS
} from './site-blog-allergenen.mjs';
import { NUMBERS_POST, NUMBERS_POST_DE, NUMBERS_POST_ES, NUMBERS_POST_FR } from './site-blog-cijfers.mjs';
import { COST_POST, COST_POST_DE, COST_POST_ES, COST_POST_FR } from './site-blog-kosten.mjs';
import { TEMP_QUICK } from './site-blog-temperaturen-kort.mjs';
import { FOODCOST_POST, FOODCOST_POST_DE, FOODCOST_POST_ES, FOODCOST_POST_FR } from './site-blog-foodcost.mjs';
import {
  FOODCOST_CALC_POST,
  FOODCOST_CALC_POST_DE,
  FOODCOST_CALC_POST_ES,
  FOODCOST_CALC_POST_FR
} from './site-blog-foodcost-berekenen.mjs';
import { AI_POST, AI_POST_DE, AI_POST_ES, AI_POST_FR } from './site-blog-ai.mjs';
import { COMMUNITY_POST, COMMUNITY_POST_DE, COMMUNITY_POST_ES, COMMUNITY_POST_FR } from './site-blog-community.mjs';
import { TEMP_POSTS_ES } from './site-blog-temperaturen-es.mjs';
import { TEMP_POSTS_FR } from './site-blog-temperaturen-fr.mjs';
import { DE } from './site-pages-de.mjs';
import { ES } from './site-pages-es.mjs';
import { FR } from './site-pages-fr.mjs';
import { EXTRA_FR, APP_PAGE_FR, DELIVER_FR, DELIVER_FLOW_FR, SERVICE_FR, KLADJE_FR } from './site-fr-extra.mjs';
import { stringsFr, patternsFr } from './vertalingen-fr.mjs';
import { VERDIEPING } from './site-verdieping.mjs';
import { GROEP1 } from './site-verdieping-groep1.mjs';
import { GROEP2 } from './site-verdieping-groep2.mjs';
import { GROEP3 } from './site-verdieping-groep3.mjs';
import { GROEP4 } from './site-verdieping-groep4.mjs';
import { GROEP5 } from './site-verdieping-groep5.mjs';
import { GROEP6 } from './site-verdieping-groep6.mjs';
import { VERDIEPING_TALEN } from './site-verdieping-talen.mjs';
import { BLOG_RICH } from './site-blog-rich.mjs';
import { BLOG_NU } from './site-blog-nu.mjs';
import { FEATURE_RICH } from './site-feature-rich.mjs';
import { ALLERGEN_FEATURE, ALLERGEN_FEATURE_RICH } from './site-allergenen-functie.mjs';
import { MEP_FEATURE, MEP_FEATURE_RICH } from './site-mep-functie.mjs';
import { WERKVLOER_FEATURE, WERKVLOER_FEATURE_RICH } from './site-werkvloer-functie.mjs';
import {
  FOODCOST_FEATURE,
  FOODCOST_FEATURE_RICH,
  MENUS_FEATURE,
  MENUS_FEATURE_RICH
} from './site-foodcost-functie.mjs';
import { BAR_AUDIENCE, BAR_RICH } from './site-bar.mjs';
import { PATISSERIE_AUDIENCE, PATISSERIE_RICH } from './site-patisserie.mjs';
import { CATERING_AUDIENCE, CATERING_RICH } from './site-catering.mjs';
import { IJS_AUDIENCE, IJS_RICH } from './site-ijs.mjs';
import { AUDIENCE_JARGON } from './site-vakjargon.mjs';
import { MEP_POST, MEP_POST_DE, MEP_POST_ES, MEP_POST_FR } from './site-blog-mep.mjs';
import { BAR_POST, BAR_POST_DE, BAR_POST_ES, BAR_POST_FR } from './site-blog-bar.mjs';
import {
  PATISSERIE_POST,
  PATISSERIE_POST_DE,
  PATISSERIE_POST_ES,
  PATISSERIE_POST_FR
} from './site-blog-patisserie.mjs';
import { CATERING_POST, CATERING_POST_DE, CATERING_POST_ES, CATERING_POST_FR } from './site-blog-catering.mjs';
import {
  ALLERGEN_RULES_POST,
  ALLERGEN_RULES_POST_DE,
  ALLERGEN_RULES_POST_ES,
  ALLERGEN_RULES_POST_FR
} from './site-blog-allergenen-regels.mjs';
import {
  RECIPE_SHEET_POST,
  RECIPE_SHEET_POST_DE,
  RECIPE_SHEET_POST_ES,
  RECIPE_SHEET_POST_FR
} from './site-blog-rezepturblatt.mjs';
import { PRICE_POST, PRICE_POST_DE, PRICE_POST_ES, PRICE_POST_FR } from './site-blog-verkoopprijs.mjs';
import { WERKVLOER_POST, WERKVLOER_POST_DE, WERKVLOER_POST_ES, WERKVLOER_POST_FR } from './site-blog-werkvloer.mjs';
import { SCALE_POST, SCALE_POST_DE, SCALE_POST_ES, SCALE_POST_FR } from './site-blog-omrekenen.mjs';
import { TOUR_POST, TOUR_POST_DE, TOUR_POST_ES, TOUR_POST_FR } from './site-blog-rondleiding.mjs';
import { PAPRIKA_PAGE } from './site-paprika.mjs';
import { PAPRIKA_POST, PAPRIKA_POST_DE, PAPRIKA_POST_ES, PAPRIKA_POST_FR } from './site-blog-paprika.mjs';
import { IJS_POST, IJS_POST_DE, IJS_POST_ES, IJS_POST_FR } from './site-blog-ijs.mjs';
import { WEIGHT_POST, WEIGHT_POST_DE, WEIGHT_POST_ES, WEIGHT_POST_FR } from './site-blog-gewichten.mjs';
import {
  FOODCOST_LIVE_POST,
  FOODCOST_LIVE_POST_DE,
  FOODCOST_LIVE_POST_ES,
  FOODCOST_LIVE_POST_FR
} from './site-blog-foodcost-live.mjs';
// Zeven artikelen van december 2026; alle vijf talen staan in één bestand per artikel.
import { LARGE_POST } from './site-blog-grootkeuken.mjs';
import { EXCEL_POST } from './site-blog-excel.mjs';
import { CLIENT_POST } from './site-blog-klantdelen.mjs';
import { IMPORT_HOW_POST } from './site-blog-importeren.mjs';
import { REVENUE_POST } from './site-blog-omzet.mjs';
import { BUY_POST } from './site-blog-inkoopprijzen.mjs';
import { MEP_EXAMPLE_POST } from './site-blog-mep-voorbeeld.mjs';
import { TOOLS, TOOLS_TITLE, POST_TOOL } from './site-gereedschap.mjs';
import { REZEPTUR_PAGE } from './site-rezeptur.mjs';
import { PAGE_RICH } from './site-page-rich.mjs';
import { HOME_NEXT } from './site-home.mjs';
import { APP_PAGE } from './site-app.mjs';
import { SERVICE, SERVICE_TIERS, FREE_KITCHENS } from './site-service.mjs';
import { DELIVER, DELIVER_FLOW } from './site-deliver.mjs';
import {
  GUIDE_UI,
  GUIDE_HOME,
  GUIDE,
  GUIDE_CHAPTERS,
  GUIDE_SUFFIX,
  RELEASES_PAGE,
  RELEASES
} from './site-handleiding.mjs';
const PAGES = { de: DE, es: ES, fr: FR };
// Blogs over kerntemperaturen en sous-vide in het Duits, Spaans en Frans (tools/site-blog-temperaturen-*.mjs).
Object.assign(DE.posts, TEMP_POSTS_DE);
Object.assign(ES.posts, TEMP_POSTS_ES);
Object.assign(FR.posts, TEMP_POSTS_FR);
Object.assign(DE.posts, ALLERGEN_POST_DE);
Object.assign(ES.posts, ALLERGEN_POST_ES);
Object.assign(FR.posts, ALLERGEN_POST_FR);
Object.assign(DE.posts, NUMBERS_POST_DE);
Object.assign(ES.posts, NUMBERS_POST_ES);
Object.assign(FR.posts, NUMBERS_POST_FR);
Object.assign(DE.posts, COST_POST_DE);
Object.assign(ES.posts, COST_POST_ES);
Object.assign(FR.posts, COST_POST_FR);
Object.assign(DE.posts, FOODCOST_POST_DE);
Object.assign(ES.posts, FOODCOST_POST_ES);
Object.assign(FR.posts, FOODCOST_POST_FR);
Object.assign(DE.posts, FOODCOST_CALC_POST_DE);
Object.assign(ES.posts, FOODCOST_CALC_POST_ES);
Object.assign(FR.posts, FOODCOST_CALC_POST_FR);
Object.assign(DE.posts, AI_POST_DE);
Object.assign(ES.posts, AI_POST_ES);
Object.assign(FR.posts, AI_POST_FR);
Object.assign(DE.posts, COMMUNITY_POST_DE);
Object.assign(ES.posts, COMMUNITY_POST_ES);
Object.assign(FR.posts, COMMUNITY_POST_FR);
Object.assign(DE.posts, MEP_POST_DE);
Object.assign(ES.posts, MEP_POST_ES);
Object.assign(FR.posts, MEP_POST_FR);
Object.assign(DE.posts, BAR_POST_DE);
Object.assign(ES.posts, BAR_POST_ES);
Object.assign(FR.posts, BAR_POST_FR);
for (const [P, ...rest] of [
  [
    DE,
    PATISSERIE_POST_DE,
    CATERING_POST_DE,
    ALLERGEN_RULES_POST_DE,
    RECIPE_SHEET_POST_DE,
    PRICE_POST_DE,
    WERKVLOER_POST_DE,
    SCALE_POST_DE,
    PAPRIKA_POST_DE,
    IJS_POST_DE,
    WEIGHT_POST_DE,
    FOODCOST_LIVE_POST_DE,
    TOUR_POST_DE
  ],
  [
    ES,
    PATISSERIE_POST_ES,
    CATERING_POST_ES,
    ALLERGEN_RULES_POST_ES,
    RECIPE_SHEET_POST_ES,
    PRICE_POST_ES,
    WERKVLOER_POST_ES,
    SCALE_POST_ES,
    PAPRIKA_POST_ES,
    IJS_POST_ES,
    WEIGHT_POST_ES,
    FOODCOST_LIVE_POST_ES,
    TOUR_POST_ES
  ],
  [
    FR,
    PATISSERIE_POST_FR,
    CATERING_POST_FR,
    ALLERGEN_RULES_POST_FR,
    RECIPE_SHEET_POST_FR,
    PRICE_POST_FR,
    WERKVLOER_POST_FR,
    SCALE_POST_FR,
    PAPRIKA_POST_FR,
    IJS_POST_FR,
    WEIGHT_POST_FR,
    FOODCOST_LIVE_POST_FR,
    TOUR_POST_FR
  ]
])
  Object.assign(P.posts, ...rest);
EXTRA_LANGS.fr = EXTRA_FR;
APP_PAGE.fr = APP_PAGE_FR;
DELIVER.fr = DELIVER_FR;
DELIVER_FLOW.fr = DELIVER_FLOW_FR;
SERVICE.fr = SERVICE_FR;
KLADJE_REAL.fr = KLADJE_FR;

const DEC_POSTS = [MEP_EXAMPLE_POST, BUY_POST, REVENUE_POST, IMPORT_HOW_POST, CLIENT_POST, EXCEL_POST, LARGE_POST];
for (const p of DEC_POSTS) for (const [l, P] of Object.entries(PAGES)) P.posts[p.en.slug] = p[l];

// Vragen onder een artikel ook als FAQPage, voor zoekmachines en AI-antwoorden (zelfde tekst als op de pagina).
function postFaqLd(t) {
  const plain = x => x.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '');
  const faq = t.sections.flatMap(s => (Array.isArray(s) ? s : []).flatMap(b => b?.faq || []));
  if (!faq.length) return [];
  return [
    {
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({
        '@type': 'Question',
        name: plain(q),
        acceptedAnswer: { '@type': 'Answer', text: plain(a) }
      }))
    }
  ];
}

// Nieuwste blogartikelen eerst.
POSTS.unshift(
  ...DEC_POSTS,
  FOODCOST_LIVE_POST,
  WEIGHT_POST,
  IJS_POST,
  SCALE_POST,
  TOUR_POST,
  WERKVLOER_POST,
  PAPRIKA_POST,
  PRICE_POST,
  ALLERGEN_RULES_POST,
  RECIPE_SHEET_POST,
  CATERING_POST,
  PATISSERIE_POST,
  BAR_POST,
  MEP_POST,
  FOODCOST_CALC_POST,
  COMMUNITY_POST,
  AI_POST,
  FOODCOST_POST,
  COST_POST,
  NUMBERS_POST,
  ALLERGEN_POST,
  ...BLOG
);

const ROOT = new URL('../', import.meta.url);

// Publicatiedatums van de blog (2026-11-23, op verzoek van de eigenaar): de artikelen stonden soms met drie op één
// dag. Eenmalig gespreid tussen de echte eerste blogdag (22 oktober 2026) en 23 november 2026, in dezelfde volgorde
// en nooit vóór de echte start. Vastgelegd in tools/blog-datums.json, zodat de datums niet opnieuw verschuiven als er
// een artikel bijkomt. Nieuwe artikelen krijgen gewoon hun eigen datum (en komen op verschillende dagen online).
// 2026-12-13 (controle B6, op verzoek van de eigenaar): opnieuw gespreid, nu alle artikelen tussen 22 oktober en de
// dag van het spreiden, met zoveel mogelijk dagen ertussen en nooit twee op één dag. Opnieuw spreiden (alleen als de
// eigenaar dat vraagt): BLOG_RESPREAD=1 node tools/build-seo.mjs.
const SCHEDULED = new Set();
{
  const file = new URL('tools/blog-datums.json', ROOT);
  const today =
    process.env.BLOG_TODAY || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(new Date());
  let map = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  if (!map || process.env.BLOG_RESPREAD) {
    map = spreadBlogDates(POSTS, map || {}, '2026-10-22', today);
    fs.writeFileSync(file, JSON.stringify(map, null, 2) + '\n', 'utf8');
  }
  for (const p of POSTS) if (map[p.en.slug]) p.date = map[p.en.slug];
  // Ingepland: een artikel met een datum na vandaag (Amsterdam) komt nog niet op de site. Testen of covers maken vóór
  // die dag: BLOG_TODAY=2026-11-24 node tools/build-seo.mjs (daarna gewoon opnieuw bouwen zonder BLOG_TODAY).
  for (let i = POSTS.length - 1; i >= 0; i--)
    if (POSTS[i].date > today) {
      console.log(`Ingepland, nog niet gepubliceerd: ${POSTS[i].nl.slug} (${POSTS[i].date})`);
      SCHEDULED.add(POSTS[i].id);
      POSTS.splice(i, 1);
    }
  // Weg sinds 2026-12-21: de roadmap en de aankondiging "Binnenkort: de foodcost calculator" (de foodcost is live). Ze
  // tellen als niet gepubliceerd, dus geen links meer ernaartoe; de oude adressen sturen door (vercel.json).
  for (const id of ['roadmap', 'foodcost']) {
    const i = POSTS.findIndex(p => p.id === id);
    if (i >= 0) {
      SCHEDULED.add(id);
      POSTS.splice(i, 1);
    }
  }
  // Nieuwste eerst, zoals in het blogoverzicht.
  POSTS.sort((a, b) => b.date.localeCompare(a.date));
}
// Het blog "Alternatief voor Paprika" vervangt de losse pagina (tools/site-paprika.mjs) op de dag dat het live gaat: de pagina
// verdwijnt, de oude adressen sturen door en links op de site gaan meteen naar het blog. Tot die dag blijft alles zoals het was.
const PAPRIKA_MOVED = POSTS.includes(PAPRIKA_POST)
  ? ['nl', 'en', 'de', 'es', 'fr'].map(l => ({
      source: `/${PAPRIKA_PAGE[l].slug}`,
      destination: `/${PAPRIKA_POST[l]?.slug || { de: PAPRIKA_POST_DE, es: PAPRIKA_POST_ES, fr: PAPRIKA_POST_FR }[l][PAPRIKA_POST.en.slug].slug}`,
      permanent: true
    }))
  : [];
// Achtergrondfoto achter de bovenkant van de homepage. Alleen als het bestand bestaat; zonder bestand is de
// homepage zoals eerst (terugdraaien = assets/keuken/hero-keuken.jpg weghalen en opnieuw bouwen).
const HERO_FILE = new URL('assets/keuken/hero-keuken.jpg', ROOT);
const HERO_PHOTO = fs.existsSync(HERO_FILE) ? `/assets/keuken/hero-keuken.jpg?v=${fs.statSync(HERO_FILE).size}` : '';
const SITE = 'https://savour.page';
const LANGS = ['nl', 'en', 'de', 'es', 'fr'];
const read = p => fs.readFileSync(new URL(p, ROOT), 'utf8');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const url = slug => `${SITE}/${slug}`.replace(/\/$/, '') || SITE;
const href = slug => '/' + slug;
// Alle sitepagina's met hun adres per taal (gevuld door page()). Zo wijst een link in een vertaalde tekst, die het
// Nederlandse adres gebruikt, vanzelf naar dezelfde pagina in de taal van die tekst.
const PATH_INDEX = new Map();
const localPath = (path, lang) => {
  const [p, hash] = path.split('#');
  if (p === '/' || p === '') return homePath(lang) + (hash ? `#${hash}` : '');
  const hit = PATH_INDEX.get(p.replace(/\/$/, ''));
  return (hit?.[lang] ? href(hit[lang]) : p) + (hash ? `#${hash}` : '');
};
// Deelafbeeldingen per taal (node tools/deelafbeelding.mjs): breed voor gedeelde links, vierkant voor zoekresultaten en
// AI-antwoorden. De bestandsnaam noemt savour.page, omdat er meer apps zijn die Savour heten.
const SHARE_NAME = {
  nl: 'savour-page-receptenapp-voor-koks',
  en: 'savour-page-recipe-app-for-chefs',
  de: 'savour-page-rezepte-app-fuer-koeche',
  es: 'savour-page-app-de-recetas-para-cocineros',
  fr: 'savour-page-appli-de-recettes-pour-cuisiniers'
};
const shareImage = (lang, square = false) => `/assets/deel/${SHARE_NAME[lang]}${square ? '-vierkant' : ''}.jpg`;
const SHARE_ALT = {
  nl: 'Savour (savour.page), de receptenapp voor professionele koks, op telefoon en computer',
  en: 'Savour (savour.page), the recipe app for professional chefs, on phone and computer',
  de: 'Savour (savour.page), die Rezepte-App für Profiköche, auf Handy und Computer',
  es: 'Savour (savour.page), la app de recetas para cocineros profesionales, en móvil y ordenador',
  fr: 'Savour (savour.page), l’appli de recettes des cuisiniers professionnels, sur téléphone et ordinateur'
};
const shareObjects = lang => [
  { '@type': 'ImageObject', url: SITE + shareImage(lang, true), width: 1200, height: 1200, caption: SHARE_ALT[lang] },
  { '@type': 'ImageObject', url: SITE + shareImage(lang), width: 1200, height: 630, caption: SHARE_ALT[lang] }
];
// Dezelfde organisatie als in de kop van index.html (@id), zodat zoekmachines alle pagina's aan deze Savour koppelen.
const ORG = {
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: 'Savour',
  url: SITE + '/',
  logo: { '@type': 'ImageObject', url: `${SITE}/assets/savour-icon.png` },
  email: 'contact@savour.page'
};

// ---- Teksten uit de app (bestaande informatiepagina's en de Pro-pagina) ----
const ctx = { console, fetch: () => Promise.reject(new Error('offline')), demoMode: false, recipes: [] };
vm.createContext(ctx);
vm.runInContext(read('js/core/helpers.js'), ctx);
vm.runInContext(read('js/features/public-pages.js'), ctx);
vm.runInContext(read('js/features/pro.js'), ctx);
const copy = vm.runInContext('siteCopy.nl', ctx);
const proHost = { innerHTML: '', dataset: { plansRequested: '1' }, isConnected: false };
ctx.proHost = proHost;
vm.runInContext('renderProPage(proHost)', ctx);
const proBody = proHost.innerHTML.replace(/<button[^>]*>[\s\S]*?<\/button>/g, '');

// Vertaling van die app-teksten (zelfde regels als js/core/i18n.js, per stukje tekst tussen tags).
// Kolommen in tools/vertalingen.mjs: 0 = NL, 1 = EN, 2 = DE, 3 = ES; Frans (4) komt uit tools/vertalingen-fr.mjs.
const COLUMN = { en: 1, de: 2, es: 3, fr: 4 };
const missing = { en: new Set(), de: new Set(), es: new Set(), fr: new Set() };
const allStrings = strings.map(r => [r[0], r[1], r[2], r[3], stringsFr[r[0].replace(/\s+/g, ' ').trim()]]);
const allPatterns = patterns.map(r => [r[0], r[1], r[2], r[3], patternsFr[r[0]]]);
const translators = Object.fromEntries(
  Object.entries(COLUMN).map(([lang, col]) => {
    const dict = new Map(allStrings.filter(r => r[col]).map(r => [r[0].replace(/\s+/g, ' ').trim(), r[col]]));
    const pats = allPatterns.filter(r => r[col]).map(r => [new RegExp(r[0]), r[col]]);
    const text = t => {
      const key = t.replace(/­/g, '').replace(/\s+/g, ' ').trim();
      if (!key || !/\p{L}/u.test(key)) return t;
      const direct = dict.get(key);
      if (direct) return t.replace(t.trim(), direct);
      for (const [re, to] of pats) if (re.test(key)) return t.replace(t.trim(), key.replace(re, to));
      missing[lang].add(key);
      return t;
    };
    const html = h =>
      h
        .split(/(<[^>]+>)/)
        .map(part => (part.startsWith('<') ? part : text(part)))
        .join('');
    return [lang, { text, html }];
  })
);

// ---- Bestaande informatiepagina's ----
const LEGACY = [
  {
    id: 'pro',
    nl: 'savour-pro',
    en: 'en/pro',
    title: ['Prijzen — Savour Pro en Savour Zakelijk', 'Pricing — Savour Pro and Savour Business'],
    h1: ['Prijzen', 'Pricing'],
    desc: [
      'Gratis beginnen met tot 100 recepten. Savour Pro vanaf €2,99 per maand: onbeperkt recepten, AI voor kladjes en gedeelde mappen. Ook Savour Zakelijk.',
      'Start free with up to 100 recipes. Savour Pro from €2.99 per month: unlimited recipes, AI for handwritten notes and shared folders. Savour Business too.'
    ]
  },
  {
    id: 'faq',
    nl: 'veelgestelde-vragen',
    en: 'en/faq',
    title: ['Veelgestelde vragen over Savour', 'Frequently asked questions about Savour'],
    desc: [
      'Antwoorden over Savour: recepten importeren uit Word, PDF en foto’s, gratis en Pro, gedeelde mappen en werken in de keuken.',
      'Answers about Savour: importing recipes from Word, PDF and photos, free and Pro, shared folders and working in the kitchen.'
    ]
  },
  {
    id: 'guide',
    nl: 'gids',
    en: 'en/guide',
    title: ['Gids: werken met recepten in Savour', 'Guide: working with recipes in Savour'],
    desc: [
      'Stap voor stap: je receptenboek importeren, ordenen in mappen en categorieën, opschalen, kookmodus, printen en delen met je team.',
      'Step by step: import your recipe book, organise it in folders and categories, scale, cook mode, print and share with your team.'
    ]
  },
  {
    id: 'contact',
    nl: 'contact',
    en: 'en/contact',
    title: ['Contact — Savour', 'Contact us — Savour'],
    desc: [
      'Vragen over Savour, receptbeheer voor je restaurant of Savour Zakelijk? Neem contact op via het formulier of contact@savour.page.',
      'Questions about Savour, recipe management for your restaurant or Savour Business? Get in touch via the form or at contact@savour.page.'
    ]
  },
  {
    id: 'terms',
    nl: 'voorwaarden',
    en: 'en/terms',
    title: ['Algemene voorwaarden — Savour', 'Terms and conditions — Savour'],
    desc: [
      'De algemene voorwaarden van Savour: wat geldt voor het gratis account, Savour Pro en Savour Zakelijk, hoe opzeggen werkt en je herroepingsrecht.',
      'The terms and conditions of Savour: what applies to the free account, Savour Pro and Savour Business, how cancelling works and your right of withdrawal.'
    ]
  },
  {
    id: 'privacy',
    nl: 'privacy',
    en: 'en/privacy',
    title: ['Privacybeleid — Savour', 'Privacy policy — Savour'],
    desc: [
      'Hoe Savour met je gegevens en recepten omgaat: wat we bewaren, waarvoor, met wie we werken, hoe lang we bestanden bewaren en welke rechten je hebt.',
      'How Savour handles your data and recipes: what we keep, why we keep it, who we work with, how long we store files and what rights you have as a user.'
    ]
  }
];
const legacy = id => LEGACY.find(p => p.id === id);
const CONTACT_FORM = /<h2>Stuur ons een bericht<\/h2><form[\s\S]*?<\/form>/;
const blogSlug = { nl: 'blog', en: 'en/blog' };

// Import service (tools/site-service.mjs) als kernpunt tussen de functies, vóór "Binnenkort".
{
  const svc = { id: 'inladen', service: true, nl: SERVICE.nl.feature, en: SERVICE.en.feature };
  FEATURES.splice(
    FEATURES.findIndex(f => f.soon),
    0,
    svc
  );
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = SERVICE[l].feature;
    EXTRA_LANGS[l].items.inladen = [menu, short];
    P.features.inladen = rest;
  }
}
// Allergenen per recept (tools/site-allergenen-functie.mjs), live sinds 2026-11-08: na "Printen", vóór de cloud.
{
  const A = ALLERGEN_FEATURE;
  FEATURES.splice(FEATURES.findIndex(f => f.id === 'print') + 1, 0, { id: 'allergens', nl: A.nl, en: A.en });
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = A[l];
    EXTRA_LANGS[l].items.allergens = [menu, short];
    P.features.allergens = rest;
  }
  FEATURE_RICH.allergens = ALLERGEN_FEATURE_RICH;
}
// mep-lijsten (tools/site-mep-functie.mjs), live sinds 2026-11-17: direct na "Allergenen per recept".
{
  const M = MEP_FEATURE;
  FEATURES.splice(FEATURES.findIndex(f => f.id === 'allergens') + 1, 0, { id: 'mep', nl: M.nl, en: M.en });
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = M[l];
    EXTRA_LANGS[l].items.mep = [menu, short];
    P.features.mep = rest;
  }
  FEATURE_RICH.mep = MEP_FEATURE_RICH;
}
// Werkvloer-accounts (tools/site-werkvloer-functie.mjs), 2026-12-08: direct na "Mep-lijsten".
{
  const W = WERKVLOER_FEATURE;
  FEATURES.splice(FEATURES.findIndex(f => f.id === 'mep') + 1, 0, { id: 'werkvloer', nl: W.nl, en: W.en });
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = W[l];
    EXTRA_LANGS[l].items.werkvloer = [menu, short];
    P.features.werkvloer = rest;
  }
  FEATURE_RICH.werkvloer = WERKVLOER_FEATURE_RICH;
}
// Foodcost en Menu's (tools/site-foodcost-functie.mjs), live sinds 2026-12-21: direct na "Mep-lijsten".
for (const [id, F, RICH] of [
  ['menus', MENUS_FEATURE, MENUS_FEATURE_RICH],
  ['foodcost', FOODCOST_FEATURE, FOODCOST_FEATURE_RICH]
]) {
  FEATURES.splice(FEATURES.findIndex(f => f.id === 'mep') + 1, 0, { id, nl: F.nl, en: F.en });
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = F[l];
    EXTRA_LANGS[l].items[id] = [menu, short];
    P.features[id] = rest;
  }
  FEATURE_RICH[id] = RICH;
}
// "Binnenkort in Savour" is weg sinds 2026-12-21 (de foodcost is live); de oude adressen sturen door (vercel.json).
FEATURES.splice(
  FEATURES.findIndex(f => f.soon),
  1
);
// Voor bartenders (tools/site-bar.mjs), 2026-11-19: na "Keukenbrigades".
{
  AUDIENCES.push({ id: 'bar', nl: BAR_AUDIENCE.nl, en: BAR_AUDIENCE.en });
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = BAR_AUDIENCE[l];
    EXTRA_LANGS[l].items.bar = [menu, short];
    P.audiences.bar = rest;
  }
  FEATURE_RICH.bar = BAR_RICH;
}
// Patissiers en banketbakkers (na Koks) en cateraars (na Keukenbrigades), tools/site-patisserie.mjs en
// tools/site-catering.mjs, 2026-11-20.
for (const [id, after, A, R] of [
  ['patisserie', 'chefs', PATISSERIE_AUDIENCE, PATISSERIE_RICH],
  ['catering', 'brigade', CATERING_AUDIENCE, CATERING_RICH],
  // IJsmakers (tools/site-ijs.mjs), 2026-12-05: na Patissiers.
  ['ijs', 'patisserie', IJS_AUDIENCE, IJS_RICH]
]) {
  AUDIENCES.splice(AUDIENCES.findIndex(a => a.id === after) + 1, 0, { id, nl: A.nl, en: A.en });
  for (const [l, P] of [
    ['de', DE],
    ['es', ES],
    ['fr', FR]
  ]) {
    const { menu, short, ...rest } = A[l];
    EXTRA_LANGS[l].items[id] = [menu, short];
    P.audiences[id] = rest;
  }
  FEATURE_RICH[id] = R;
}

// Duits en Spaans: menu en startpagina uit tools/site-content-extra.mjs, alle andere pagina's uit
// tools/site-pages-de.mjs, -es.mjs en -fr.mjs. Ontbreekt er een vertaling, dan stopt het bouwen.
const HOME_LANGS = ['nl', 'en', 'de', 'es', 'fr'];
for (const lang of ['de', 'es', 'fr']) {
  const x = EXTRA_LANGS[lang];
  const P = PAGES[lang];
  const need = (v, what) => {
    if (!v) throw new Error(`${lang}: ${what} ontbreekt in tools/site-pages-${lang}.mjs`);
    return v;
  };
  UI[lang] = { ...UI.en, ...x.ui, ...P.ui };
  KLADJE[lang] = x.kladje;
  HOME[lang] = x.home;
  for (const f of FEATURES)
    f[lang] = { kladje: f.en.kladje, menu: x.items[f.id][0], short: x.items[f.id][1], ...need(P.features[f.id], f.id) };
  for (const a of AUDIENCES)
    a[lang] = { menu: x.items[a.id][0], short: x.items[a.id][1], ...need(P.audiences[a.id], a.id) };
  STORY[lang] = need(P.story, 'story');
  for (const p of POSTS) p[lang] = need(P.posts[p.en.slug], `blog ${p.en.slug}`);
  for (const p of LEGACY) p[lang] = need(P.legacy[p.id], p.id).slug;
  blogSlug[lang] = P.blogSlug;
}
for (const lang of HOME_LANGS) HOME[lang].faq.push(...SERVICE[lang].faqs.slice(0, 2));
// Extra alinea's voor de kortste pagina's (tools/site-verdieping.mjs).
for (const [id, extra] of Object.entries(VERDIEPING)) {
  const item =
    id === 'app'
      ? APP_PAGE
      : FEATURES.find(f => f.id === id) || AUDIENCES.find(a => a.id === id) || POSTS.find(p => p.en.slug === id);
  // Weg sinds 2026-12-21: "Binnenkort", de roadmap en de aankondiging van de foodcost calculator.
  if (!item && ['roadmap', 'en/blog/roadmap', 'en/blog/food-cost-calculator'].includes(id)) continue;
  if (!item) throw new Error(`Verdieping: pagina ${id} niet gevonden`);
  for (const [lang, sections] of Object.entries({ ...extra, ...VERDIEPING_TALEN[id] }))
    item[lang].sections.push(...sections);
}
// Kerntemperaturen: eerst de tabel in één oogopslag (tools/site-blog-temperaturen-kort.mjs), dan het artikel.
{
  const p = POSTS.find(q => q.id === 'kerntemperaturen');
  if (!p) throw new Error('Blog kerntemperaturen niet gevonden');
  for (const lang of HOME_LANGS) p[lang].sections.unshift(TEMP_QUICK[lang]);
}
// Uitgebreide opmaak per blogartikel (tools/site-blog-rich.mjs): korte intro (brief), blokken bij secties en extra secties.
// In de teksten staan links als code, zodat ze in elke taal naar het goede adres gaan: @post:<Engels adres>,
// @feature:<id>, @service, @list en @demo; {lang} in een pad wordt de taal ("/assets/app/mappen-{lang}.jpg").
// Artikelen die weg zijn (2026-12-21): een link ernaar gaat naar wat ervoor in de plaats kwam.
const GONE_POSTS = {
  'en/blog/roadmap': lang => href(POSTS.find(q => q.id === 'foodcost-live')[lang].slug),
  'en/blog/food-cost-calculator': lang => href(FEATURES.find(f => f.id === 'foodcost')[lang].slug)
};
const richNeed = (v, what) => {
  if (!v) throw new Error(`Blog-opmaak: ${what} niet gevonden`);
  return v;
};
const richLink = (s, lang) =>
  s
    .replace(/\{lang\}/g, lang)
    .replace(/@post:([\w/-]+)/g, (_, slug) =>
      GONE_POSTS[slug]
        ? GONE_POSTS[slug](lang)
        : href(
            richNeed(
              POSTS.find(q => q.en.slug === slug),
              slug
            )[lang].slug
          )
    )
    .replace(/@feature:(\w+)/g, (_, id) =>
      href(
        richNeed(
          FEATURES.find(f => f.id === id),
          id
        )[lang].slug
      )
    )
    .replace(/@audience:(\w+)/g, (_, id) =>
      href(
        richNeed(
          AUDIENCES.find(a => a.id === id),
          id
        )[lang].slug
      )
    )
    .replace(/@tool:(\w+)/g, (_, id) =>
      href(
        richNeed(
          TOOLS.find(x => x.id === id),
          id
        )[lang].slug
      )
    )
    .replace(/@service\b/g, () => href(SERVICE[lang].feature.slug))
    .replace(/@list\b/g, () => href(LIST_SLUGS[lang]))
    .replace(/@demo\b/g, () => `${lang === 'nl' ? '/' : '/' + lang}?demo=1`);
const richMap = (x, lang) =>
  typeof x === 'string'
    ? richLink(x, lang)
    : Array.isArray(x)
      ? x.map(y => richMap(y, lang))
      : x && typeof x === 'object'
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, richMap(v, lang)]))
        : x;
// Uitgebreide functiepagina's (tools/site-verdieping-groep1.mjs t/m -groep5.mjs): secties, vragen, titel en beschrijving. Bij pagina's
// die met "Savour Pro" eindigen komen de secties daarvoor.
for (const [id, langs] of Object.entries({ ...GROEP1, ...GROEP2, ...GROEP3, ...GROEP4, ...GROEP5 })) {
  const f = richNeed(
    [...FEATURES, ...AUDIENCES].find(x => x.id === id),
    `functie- of voor-wiepagina ${id}`
  );
  for (const lang of LANGS) {
    const { kop, sections, faq } = richMap(richNeed(langs[lang], `${id} ${lang}`), lang);
    const t = f[lang];
    Object.assign(t, kop);
    const end = t.sections.at(-1)[0] === 'Savour Pro' ? t.sections.length - 1 : t.sections.length;
    t.sections.splice(end, 0, ...sections);
    richNeed(id === 'inladen' ? SERVICE[lang].faqs : FEATURE_RICH[id]?.[lang]?.faq, `vragen ${id} ${lang}`).push(
      ...faq
    );
  }
}
// Het gratis gereedschap (tools/site-verdieping-groep6.mjs): secties vóór de afsluitende sectie, vragen achteraan.
for (const [id, langs] of Object.entries(GROEP6)) {
  const x = richNeed(
    TOOLS.find(q => q.id === id),
    `gereedschap ${id}`
  );
  for (const lang of LANGS) {
    const { sections, faq } = richMap(richNeed(langs[lang], `${id} ${lang}`), lang);
    x[lang].sections.splice(-1, 0, ...sections);
    x[lang].faq.push(...faq);
  }
}
for (const [slug, langs] of Object.entries(BLOG_RICH)) {
  if (GONE_POSTS[slug]) continue;
  const p = richNeed(
    POSTS.find(q => q.en.slug === slug),
    `blog ${slug}`
  );
  p.rich = true;
  for (const [lang, raw] of Object.entries(langs)) {
    const r = richMap(raw, lang);
    const t = p[lang];
    if (r.brief) t.brief = r.brief;
    for (const [i, blocks] of Object.entries(r.extra || {}))
      richNeed(t.sections[i], `${slug} sectie ${i}`).push(...blocks);
    if (r.add) t.sections.push(...r.add);
  }
}
// Linkcodes (@post:, @feature:) in de gewone tekst van een artikel, ook zonder uitgebreide opmaak.
for (const p of POSTS) for (const lang of LANGS) if (p[lang]) p[lang].sections = richMap(p[lang].sections, lang);
// Verwijzing naar het gratis gereedschap (tools/site-gereedschap.mjs), onder de eerste sectie van het artikel.
for (const [id, tool] of Object.entries(POST_TOOL)) {
  const p = POSTS.find(q => q.id === id);
  if (!p) continue; // nog ingepland
  const x = TOOLS.find(q => q.id === tool);
  for (const lang of LANGS) p[lang].sections[0].push({ see: [x[lang].menu, `/${x[lang].slug}`, x[lang].short] });
}
// Wat Savour nu ook kan (tools/site-blog-nu.mjs): één sectie achteraan, na de uitgebreide opmaak.
for (const [slug, langs] of Object.entries(BLOG_NU)) {
  const p = richNeed(
    POSTS.find(q => q.en.slug === slug),
    `blog ${slug} (tools/site-blog-nu.mjs)`
  );
  for (const [lang, sec] of Object.entries(langs))
    richNeed(p[lang], `${slug} ${lang}`).sections.push(richMap(sec, lang));
}
// Afbeeldingen bij de artikelen (tools/blog-beelden/<artikel>.json, getekend met tools/blog-beelden.py): elke afbeelding
// komt onder de sectie met de Nederlandse kop uit "after", in elke taal op dezelfde plek.
{
  const dir = new URL('blog-beelden/', import.meta.url);
  for (const fn of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
    const key = fn.slice(0, -5);
    if (['foodcost-calculator', 'roadmap'].includes(key)) continue; // artikelen weg sinds 2026-12-21
    const imgs = JSON.parse(fs.readFileSync(new URL(fn, dir), 'utf8'));
    const p = richNeed(
      POSTS.find(q => q.nl.slug === `blog/${key}`),
      `blog ${key} (tools/blog-beelden)`
    );
    for (const img of imgs) {
      const i = p.nl.sections.findIndex(sec => sec[0] === img.after);
      if (i < 0) throw new Error(`tools/blog-beelden/${key}.json: kop "${img.after}" niet gevonden in ${key}`);
      LANGS.forEach((lang, li) => {
        const file = `assets/blog/${key}/${img.name}-${lang}.png`;
        if (!fs.existsSync(new URL(file, ROOT)))
          throw new Error(`Afbeelding ontbreekt: ${file} (draai py -3 tools/blog-beelden.py)`);
        richNeed(p[lang].sections[i], `${key} sectie ${i} (${lang})`).push({
          shot: `/${file}?v=${fs.statSync(new URL(file, ROOT)).size}`,
          alt: img.alt[li],
          caption: img.caption[li],
          wide: true
        });
      });
    }
  }
}

// Beschrijving van de keukenfoto's, voor zoekmachines en schermlezers.
const PHOTO_ALT = {
  ijsVitrine: {
    nl: 'Een ijsvitrine met bakken pistache, chocolade, stracciatella, frambozensorbet, citroen en hazelnoot',
    en: 'An ice cream display case with pans of pistachio, chocolate, stracciatella, raspberry sorbet, lemon and hazelnut',
    de: 'Eine Eisvitrine mit Wannen Pistazie, Schokolade, Stracciatella, Himbeersorbet, Zitrone und Haselnuss',
    es: 'Una vitrina de helados con cubetas de pistacho, chocolate, stracciatella, sorbete de frambuesa, limón y avellana',
    fr: 'Une vitrine de glaces avec des bacs pistache, chocolat, stracciatella, sorbet framboise, citron et noisette'
  },
  ijsMix: {
    nl: 'Een kom ijsmix met een staafmixer, een refractometer, suiker, dextrose en room',
    en: 'A bowl of ice cream mix with a hand blender, a refractometer, sugar, dextrose and cream',
    de: 'Eine Schüssel Eismischung mit Stabmixer, Refraktometer, Zucker, Dextrose und Sahne',
    es: 'Un bol de mezcla de helado con batidora de mano, refractómetro, azúcar, dextrosa y nata',
    fr: 'Un bol de mix à glace avec un mixeur plongeant, un réfractomètre, du sucre, du dextrose et de la crème'
  },
  patisserieWeegschaal: {
    nl: 'Bloem op de weegschaal tussen suiker, boter, eidooiers en vanille',
    en: 'Flour on the scale between sugar, butter, egg yolks and vanilla',
    de: 'Mehl auf der Waage zwischen Zucker, Butter, Eigelb und Vanille',
    es: 'Harina en la báscula entre azúcar, mantequilla, yemas y vainilla',
    fr: 'De la farine sur la balance entre sucre, beurre, jaunes d’œuf et vanille'
  },
  patisserieViennoiserie: {
    nl: 'Croissants en brioches op een bakplaat',
    en: 'Croissants and brioches on a baking tray',
    de: 'Croissants und Brioches auf einem Backblech',
    es: 'Cruasanes y brioches en una bandeja de horno',
    fr: 'Croissants et brioches sur une plaque de cuisson'
  },
  cateringBuffet: {
    nl: 'Gastronormbakken met groenten, vlees en granen voor een event',
    en: 'Gastronorm trays with vegetables, meat and grains for an event',
    de: 'Gastronormbehälter mit Gemüse, Fleisch und Getreide für ein Event',
    es: 'Bandejas gastronorm con verduras, carne y cereales para un evento',
    fr: 'Bacs gastronormes avec légumes, viande et céréales pour un événement'
  },
  cateringPass: {
    nl: 'Een kok vinkt een prep-lijst af bij de borden',
    en: 'A cook ticks off a prep list next to the plates',
    de: 'Ein Koch hakt eine MEP-Liste neben den Tellern ab',
    es: 'Un cocinero marca una lista MEP junto a los platos',
    fr: 'Un cuisinier coche une liste MEP à côté des assiettes'
  },
  baristaHero: {
    nl: 'Een barista schenkt latte-art in een cappuccino',
    en: 'A barista pours latte art into a cappuccino',
    de: 'Ein Barista gießt Latte Art in einen Cappuccino',
    es: 'Un barista vierte latte art en un capuchino',
    fr: 'Un barista verse un latte art dans un cappuccino'
  },
  baristaSiropen: {
    nl: 'Siroopflessen met pompjes, havermelk en een iced latte',
    en: 'Syrup bottles with pumps, oat milk and an iced latte',
    de: 'Sirupflaschen mit Pumpen, Hafermilch und ein Iced Latte',
    es: 'Botellas de sirope con dosificador, leche de avena y un iced latte',
    fr: 'Bouteilles de sirop avec pompes, lait d’avoine et un iced latte'
  },
  barBatch: {
    nl: 'Een bartender schenkt een gebatchte cocktail in flessen',
    en: 'A bartender pours a batched cocktail into bottles',
    de: 'Ein Bartender füllt einen gebatchten Cocktail in Flaschen',
    es: 'Un bartender vierte un cóctel en batch en botellas',
    fr: 'Un bartender verse un cocktail en batch dans des bouteilles'
  },
  barMep: {
    nl: 'Mise-en-place aan de bar: citrus, garnituren en siropen',
    en: 'Bar mise en place: citrus, garnishes and syrups',
    de: 'Mise en place an der Bar: Zitrus, Garnituren und Sirupe',
    es: 'Mise en place en la barra: cítricos, garnituras y siropes',
    fr: 'Mise en place au bar : agrumes, garnitures et sirops'
  },
  wortels: {
    nl: 'Verse wortels op een werkbank in de keuken',
    en: 'Fresh carrots on a kitchen workbench',
    de: 'Frische Karotten auf einer Küchenarbeitsplatte',
    es: 'Zanahorias frescas en una mesa de cocina',
    fr: 'Carottes fraîches sur un plan de travail de cuisine'
  },
  uien: {
    nl: 'Uien in de professionele keuken',
    en: 'Onions in a professional kitchen',
    de: 'Zwiebeln in der Profiküche',
    es: 'Cebollas en una cocina profesional',
    fr: 'Oignons dans une cuisine professionnelle'
  },
  eend: {
    nl: 'Eend wordt bereid boven het vuur',
    en: 'Duck being cooked over the fire',
    de: 'Ente wird über dem Feuer zubereitet',
    es: 'Pato cocinándose sobre el fuego',
    fr: 'Canard cuit au-dessus du feu'
  }
};

// Alle taalversies van een pagina (voor hreflang en de taalknop).
const slugsOf = item => Object.fromEntries(LANGS.map(l => [l, typeof item[l] === 'string' ? item[l] : item[l].slug]));
const LOCALE = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE', es: 'es-ES', fr: 'fr-FR' };
// Blogarchief over meerdere bladzijden: zoveel artikelen per bladzijde, met deze woorden in het adres en de knoppen.
const BLOG_PER_PAGE = 9; // drie rijen van drie kaarten
// Schrijver van de blogartikelen (op verzoek van de eigenaar, 2026-11-23): onder de titel en als author in schema.org.
const BLOG_AUTHOR = 'Jop Schreurs';
const BY_AUTHOR = { nl: 'door', en: 'by', de: 'von', es: 'por', fr: 'par' };
const RELEASES_PER_PAGE = 4;
const BLOG_PAGE_WORD = { nl: 'pagina', en: 'page', de: 'seite', es: 'pagina', fr: 'page' };
const BLOG_PAGER = {
  nl: { label: 'Bladzijden van het blog', page: 'Pagina', newer: 'Nieuwer', older: 'Ouder' },
  en: { label: 'Blog pages', page: 'Page', newer: 'Newer', older: 'Older' },
  de: { label: 'Seiten des Blogs', page: 'Seite', newer: 'Neuer', older: 'Älter' },
  es: { label: 'Páginas del blog', page: 'Página', newer: 'Más recientes', older: 'Anteriores' },
  fr: { label: 'Pages du blog', page: 'Page', newer: 'Plus récents', older: 'Plus anciens' }
};
// Datum (en bij uitgebreide artikelen de leestijd) onder een blogartikel.
const READ_TIME = { nl: 'min lezen', en: 'min read', de: 'Min. Lesezeit', es: 'min de lectura', fr: 'min de lecture' };
const postDate = (p, lang) =>
  p.date
    ? `<time datetime="${p.date}">${new Date(p.date).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' })}</time>`
    : '';
const MORE = { nl: 'Lees ook', en: 'Read next', de: 'Weiterlesen', es: 'Sigue leyendo', fr: 'À lire aussi' };
// Leestijd: alle tekst van het artikel, 200 woorden per minuut.
const readMinutes = t => {
  const words = [
    t.lead,
    ...(t.brief || []),
    ...t.sections.flat(2).map(x => (typeof x === 'object' ? Object.values(x).flat().join(' ') : x))
  ]
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
// Andere artikelen onder een uitgebreid artikel: op onderwerp (READ_NEXT in tools/site-handig.mjs), anders de volgende drie.
const moreReading = (n, lang) =>
  `<nav class="post-more" aria-label="${esc(MORE[lang])}"><h2>${esc(MORE[lang])}</h2><ul>${(
    READ_NEXT[POSTS[n].id]
      ?.map(id => POSTS.find(q => q.id === id))
      .filter(Boolean)
      .slice(0, 3) || [1, 2, 3].map(k => POSTS[(n + k) % POSTS.length])
  )
    .map(q => `<li><a href="${href(q[lang].slug)}">${esc(q[lang].title)}${postDate(q, lang)}</a></li>`)
    .join('')}</ul></nav>`;
const BLOG_TITLE = {
  nl: 'Blog over receptbeheer en de keuken — Savour',
  en: 'Blog about recipe management and the kitchen — Savour',
  de: DE.blogTitle,
  es: ES.blogTitle,
  fr: FR.blogTitle
};
const SOON_MAIL = {
  nl: 'Wil je meedenken? Mail ons op',
  en: 'Want to share ideas? Email us at',
  de: DE.ui.soonMail,
  es: ES.ui.soonMail,
  fr: FR.ui.soonMail
};
// Contactformulier op de losse contactpagina (versturen via js/site.js naar /api/bug-report).
const FORM_TEXT = {
  nl: [
    'Stuur ons een bericht',
    'Naam',
    'E-mailadres',
    'Onderwerp',
    'Bericht',
    'Waar kunnen we je mee helpen?',
    'Bericht versturen',
    'Bezig…',
    'Bedankt. Je bericht is verstuurd; we reageren zo snel mogelijk.',
    'Versturen is mislukt. Mail ons gerust op contact@savour.page.'
  ],
  en: [
    'Send us a message',
    'Name',
    'Email address',
    'Subject',
    'Message',
    'How can we help?',
    'Send message',
    'Sending…',
    'Thank you. Your message has been sent; we will reply as soon as possible.',
    'Sending failed. Feel free to email us at contact@savour.page.'
  ],
  de: [
    'Schreib uns eine Nachricht',
    'Name',
    'E-Mail-Adresse',
    'Betreff',
    'Nachricht',
    'Wie können wir helfen?',
    'Nachricht senden',
    'Wird gesendet…',
    'Danke. Deine Nachricht wurde gesendet; wir antworten so schnell wie möglich.',
    'Senden fehlgeschlagen. Schreib uns gern an contact@savour.page.'
  ],
  es: [
    'Envíanos un mensaje',
    'Nombre',
    'Correo electrónico',
    'Asunto',
    'Mensaje',
    '¿En qué podemos ayudarte?',
    'Enviar mensaje',
    'Enviando…',
    'Gracias. Tu mensaje se ha enviado; te responderemos lo antes posible.',
    'No se pudo enviar. Escríbenos a contact@savour.page.'
  ],
  fr: [
    'Envoie-nous un message',
    'Nom',
    'Adresse e-mail',
    'Objet',
    'Message',
    "Comment pouvons-nous t'aider ?",
    'Envoyer le message',
    'Envoi en cours…',
    'Merci. Ton message a bien été envoyé ; nous te répondrons dès que possible.',
    "L'envoi a échoué. Écris-nous directement à contact@savour.page."
  ]
};
// "Praat met een expert" op de startpagina: venster met hetzelfde contactformulier (naar contact@savour.page).
const EXPERT = {
  nl: {
    btn: 'Praat met een expert',
    note: 'Stel je vraag over Savour of je recepten. Je bericht gaat naar contact@savour.page; we antwoorden per mail.',
    subject: 'Vraag aan een expert'
  },
  en: {
    btn: 'Talk to an expert',
    note: 'Ask your question about Savour or your recipes. Your message goes to contact@savour.page; we reply by email.',
    subject: 'Question for an expert'
  },
  de: {
    btn: 'Mit einem Experten sprechen',
    note: 'Stell deine Frage zu Savour oder deinen Rezepten. Deine Nachricht geht an contact@savour.page; wir antworten per E-Mail.',
    subject: 'Frage an einen Experten'
  },
  es: {
    btn: 'Habla con un experto',
    note: 'Haz tu pregunta sobre Savour o tus recetas. Tu mensaje llega a contact@savour.page; te respondemos por correo.',
    subject: 'Pregunta para un experto'
  },
  fr: {
    btn: 'Parler à un expert',
    note: 'Pose ta question sur Savour ou tes recettes. Ton message arrive à contact@savour.page ; nous répondons par e-mail.',
    subject: 'Question pour un expert'
  }
};
// "Bekijk de interactieve rondleiding" (startpagina naast de demo en onderaan in de footer): naar de rondleiding in de
// taal van de pagina. Daar vul je de naam van je zaak in (rondleiding/speler.js).
const TOUR_CTA = {
  nl: { path: '/rondleiding', btn: 'Bekijk de interactieve rondleiding', foot: 'Interactieve rondleiding' },
  en: { path: '/en/tour', btn: 'Take the interactive tour', foot: 'Interactive tour' },
  de: { path: '/de/rundgang', btn: 'Interaktiven Rundgang ansehen', foot: 'Interaktiver Rundgang' },
  es: { path: '/es/recorrido', btn: 'Ver el recorrido interactivo', foot: 'Recorrido interactivo' },
  fr: { path: '/fr/visite', btn: 'Voir la visite interactive', foot: 'Visite interactive' }
};
// Onder de knoppen bovenaan de startpagina: eerst een account maken (2026-12-23), daarnaast de demo.
const HERO_NOTE = {
  nl: 'Gratis tot 100 recepten, zonder betaalgegevens. De demo opent meteen, zonder account.',
  en: 'Free up to 100 recipes, no payment details. The demo opens right away, no account needed.',
  de: 'Kostenlos bis 100 Rezepte, ohne Zahlungsdaten. Die Demo öffnet sofort, ohne Konto.',
  es: 'Gratis hasta 100 recetas, sin datos de pago. La demo se abre al momento, sin cuenta.',
  fr: 'Gratuit jusqu’à 100 recettes, sans données de paiement. La démo s’ouvre tout de suite, sans compte.'
};
// Spreidt de blogartikelen (tot en met `end`) over de dagen van `start` tot en met `end`: zelfde volgorde als nu,
// zo gelijk mogelijk verdeeld, met zo groot mogelijke vaste afstand en nooit vroeger dan de echte datum van een
// artikel (p.date uit de bron). Artikelen die nog ingepland staan (na `end`) houden hun eigen datum.
function spreadBlogDates(posts, oldMap, start, end) {
  const DAY = 86400000;
  const toDay = s => Math.round(Date.parse(s + 'T00:00:00Z') / DAY);
  const toDate = d => new Date(d * DAY).toISOString().slice(0, 10);
  const s0 = toDay(start);
  const e0 = toDay(end);
  const live = posts
    .map((p, i) => ({ p, i, real: Math.max(toDay(p.date), s0), now: oldMap[p.en.slug] || p.date }))
    .filter(x => x.p.date <= end)
    .sort((a, b) => a.now.localeCompare(b.now) || a.real - b.real || b.i - a.i);
  const n = live.length;
  const map = {};
  for (const p of posts) if (p.date > end && oldMap[p.en.slug]) map[p.en.slug] = oldMap[p.en.slug];
  if (!n) return map;
  // Probeer de grootste afstand g: gelijk verdeeld als doel, maar nooit vóór de echte datum of te dicht op de vorige.
  const tryGap = g => {
    const days = [];
    for (let k = 0; k < n; k++) {
      const target = n === 1 ? s0 : s0 + Math.round((k * (e0 - s0)) / (n - 1));
      const d = Math.max(target, live[k].real, k ? days[k - 1] + g : s0);
      if (d > e0) return null;
      days.push(d);
    }
    return days;
  };
  let best = null;
  for (let g = Math.max(1, Math.floor((e0 - s0) / Math.max(1, n - 1))); g >= 1 && !best; g--) best = tryGap(g);
  if (!best) throw new Error('Blogdatums: te veel artikelen voor het aantal dagen.');
  live.forEach((x, k) => (map[x.p.en.slug] = toDate(best[k])));
  return map;
}

function expertDialog(lang) {
  const e = EXPERT[lang];
  return `<div class="svc-dialog" id="expertDialog" hidden><div class="svc-dialog-box" role="dialog" aria-modal="true" aria-labelledby="expertDialogTitle"><button type="button" class="svc-dialog-close" data-svc-close aria-label="${esc(UI[lang].close)}">×</button><h2 id="expertDialogTitle">${esc(e.btn)}</h2><p class="svc-dialog-note">${esc(e.note)}</p>${contactForm(lang, e.subject)}</div></div>`;
}
// Contactformulier. Met subject (venster op de startpagina): zonder kop, onderwerp al ingevuld.
function contactForm(lang, subjectValue) {
  const [title, name, email, subject, message, placeholder, send, busy, ok, fail] = FORM_TEXT[lang];
  const f = (id, label, input) => `<div class="site-field"><label for="${id}">${label}</label>${input}</div>`;
  return `${subjectValue ? '' : `<h2>${title}</h2>`}<form class="site-form" data-contact-form data-busy="${esc(busy)}" data-ok="${esc(ok)}" data-fail="${esc(fail)}" novalidate>${f('cfName', name, '<input id="cfName" name="name" autocomplete="name" required maxlength="120">')}${f('cfEmail', email, '<input id="cfEmail" name="email" type="email" autocomplete="email" required maxlength="240">')}${f('cfSubject', subject, `<input id="cfSubject" name="subject" required maxlength="180"${subjectValue ? ` value="${esc(subjectValue)}"` : ''}>`)}${f('cfMessage', message, `<textarea id="cfMessage" name="message" rows="6" required maxlength="12000" placeholder="${esc(placeholder)}"></textarea>`)}<div class="site-form-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="site-form-row"><button class="site-btn solid" type="submit">${send}</button><span class="site-form-status" aria-live="polite"></span></div></form>`;
}
const homePath = lang => (lang === 'nl' ? '/' : '/' + lang);
const LANG_LABEL = { nl: 'NL', en: 'EN', de: 'DE', es: 'ES', fr: 'FR' };
const LANG_NAME = { nl: 'Nederlands', en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français' };
// Taalkeuze. In de app wisselt hij zonder herladen; op losse pagina's gaat NL/EN naar dezelfde pagina in de
// andere taal en DE/ES naar de startpagina in die taal.
function langSwitch(lang, alts, inApp) {
  // Eén knop met de huidige taal; klikken opent een klein venster met de talen (zoals in de app).
  return `<details class="site-lang" translate="no"><summary aria-label="Taal / Language">${LANG_LABEL[lang]}</summary><div class="site-lang-menu">${HOME_LANGS.map(
    l => {
      const target = inApp ? homePath(l) : alts?.[l] || homePath(l);
      return `<a href="${target}" hreflang="${l}" data-set-lang="${l}"${l === lang ? ' aria-current="true"' : ''}><span>${LANG_LABEL[l]}</span>${LANG_NAME[l]}</a>`;
    }
  ).join('')}</div></details>`;
}

// Menu op telefoon en tablet (tot 1040 px breed): achter de menuknop, over het hele scherm onder de kop.
// Functies en Voor wie klappen open met korte uitleg; daaronder de vaste pagina's, inloggen, de demo en de taal.
const MENU_LABEL = {
  nl: ['Menu openen', 'Menu sluiten'],
  en: ['Open menu', 'Close menu'],
  de: ['Menü öffnen', 'Menü schließen'],
  es: ['Abrir menú', 'Cerrar menú'],
  fr: ['Ouvrir le menu', 'Fermer le menu']
};
function mobileMenu(lang, alt, inApp) {
  const u = UI[lang];
  const q = homePath(lang);
  const group = (title, items, open) =>
    `<details class="site-mm-group"${open ? ' open' : ''}><summary>${esc(title)}</summary><ul>${items
      .map(
        x =>
          `<li><a href="${href(x[lang].slug)}"><b>${esc(x[lang].menu)}${x.soon ? `<small>${u.soon}</small>` : ''}</b><span>${esc(x[lang].short)}</span></a></li>`
      )
      .join('')}</ul></details>`;
  const link = (h, label) => `<li><a href="${h}">${esc(label)}</a></li>`;
  const langs = HOME_LANGS.map(l => {
    const target = inApp ? homePath(l) : alt?.[l] || homePath(l);
    return `<a href="${target}" hreflang="${l}" data-set-lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${LANG_LABEL[l]}</a>`;
  }).join('');
  return `<div class="site-mm" hidden><div class="site-mm-top"><span class="site-mm-logo" translate="no">SAVOUR</span><button type="button" class="site-mm-close" aria-label="${MENU_LABEL[lang][1]}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="site-wrap">${group(u.features, featureMenu(lang), false)}${group(u.audience, AUDIENCES, false)}<ul class="site-mm-links">${link(href(legacy('pro')[lang]), u.pricing)}${link(href(STORY[lang].slug), u.about)}${link(href(blogSlug[lang]), u.blog)}${link(guideHref(lang, GUIDE_HOME), GUIDE_UI[lang].footer)}</ul><div class="site-mm-actions"><a class="site-btn solid" href="${q}?auth=signup" data-auth="signup">${u.start}</a><a class="site-btn" href="${q}?auth=login" data-auth="login">${u.login}</a><a class="site-mm-demo" href="${q}?demo=1" data-demo>${u.demo}</a></div><div class="site-mm-lang" translate="no">${langs}</div></div></div>`;
}

// ---- Onderdelen ----
// inApp: de startpagina in index.html (knoppen openen inloggen/demo direct; taalknop wisselt zonder herladen).
// Licht of donker voor de website (css/site.css, html.site-light). Staat ook bovenin index.html.
const SITE_THEME_JS =
  "<script>(function(){var N=['allergenen','allergenenkaart','mep-lijst','mep-bureau','bar-batch','bar-recept','patisserie-batch','patisserie-recept','catering-batch','bibliotheek','brigade','importeren','kookmodus','lijst','mappen','meer-omrekenen','omrekenen','recept'];function shots(){var l=document.documentElement.classList.contains('site-light');document.querySelectorAll('img[src*=\"/assets/app/\"]').forEach(function(i){var s=i.getAttribute('src'),k=s.indexOf('/assets/app/'),f=s.slice(k+12).replace('licht/','');if(N.indexOf(f.slice(0,f.lastIndexOf('-')))<0)return;i.setAttribute('src',s.slice(0,k)+'/assets/app/'+(l?'licht/':'')+f)})}try{if(localStorage.getItem('savour_site_theme')==='light')document.documentElement.classList.add('site-light')}catch(e){}window.savourSiteShots=shots;document.addEventListener('DOMContentLoaded',shots);window.savourSiteTheme=function(){var l=document.documentElement.classList.toggle('site-light');try{localStorage.setItem('savour_site_theme',l?'light':'dark')}catch(e){}shots()}})()</script>";
const THEME_LABEL = {
  nl: 'Licht of donker',
  en: 'Light or dark',
  de: 'Hell oder dunkel',
  es: 'Claro u oscuro',
  fr: 'Clair ou sombre'
};
const themeButton = lang =>
  `<button type="button" class="site-theme" onclick="savourSiteTheme()" aria-label="${THEME_LABEL[lang]}" title="${THEME_LABEL[lang]}"><svg class="is-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg><svg class="is-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>`;
function header(lang, alt, inApp) {
  const u = UI[lang];
  const q = homePath(lang);
  const auth = mode => `href="${q}?auth=${mode}" data-auth="${mode}"`;
  // Uitklapper als een menukaart: genummerde "gangen" met korte uitleg, over de volle breedte.
  const card = (title, intro, items) =>
    `<div class="site-menucard"><div class="site-wrap"><div class="site-menucard-intro"><span>${esc(title)}</span><p>${esc(intro)}</p></div><ol>${items
      .map(
        (x, i) =>
          `<li><a href="${href(x[lang].slug)}"><em>${String(i + 1).padStart(2, '0')}</em><b>${esc(x[lang].menu)}${x.soon ? `<small>${u.soon}</small>` : ''}</b><span>${esc(x[lang].short)}</span></a></li>`
      )
      .join('')}</ol></div></div>`;
  return `<header class="site-header"><div class="site-wrap">
<a class="site-logo" href="${u.home}" translate="no" title="Home">SAVOUR</a>
<nav class="site-nav" aria-label="Savour">
<div class="site-item"><button type="button" aria-haspopup="true">${u.features}</button>${card(u.features, u.featuresIntro, featureMenu(lang))}</div>
<div class="site-item"><button type="button" aria-haspopup="true">${u.audience}</button>${card(u.audience, u.audienceIntro, AUDIENCES)}</div>
<div class="site-item"><a href="${href(legacy('pro')[lang])}">${u.pricing}</a></div>
<div class="site-item"><a href="${href(STORY[lang].slug)}">${u.about}</a></div>
<div class="site-item"><a href="${href(blogSlug[lang])}">${u.blog}</a></div>
</nav>
<div class="site-actions">${themeButton(lang)}${langSwitch(lang, alt, inApp)}<a class="site-btn site-login" ${auth('login')}>${u.login}</a><a class="site-btn solid" ${auth('signup')}>${u.start}</a><button type="button" class="site-menu-btn" aria-expanded="false" aria-label="${MENU_LABEL[lang][0]}" data-close-label="${MENU_LABEL[lang][1]}"><span></span></button></div>
</div>${mobileMenu(lang, alt, inApp)}</header>`;
}

// Handleiding (kolom Hulp) en release notes (kolom Savour) staan alleen in de footer. Talen zonder eigen versie linken naar het Engels.
function guideHref(lang, pages) {
  return href(pages[GUIDE_HOME[lang] ? lang : 'en'].slug);
}

function footer(lang, alt, inApp) {
  const u = UI[lang];
  const q = homePath(lang);
  const li = (h, t) => `<li><a href="${h}">${esc(t)}</a></li>`;
  return `<footer class="site-foot"><div class="site-wrap">
<div class="site-foot-top">
<div class="site-foot-brand"><span translate="no">SAVOUR</span><p>${esc(u.footerTag)} ${esc(u.madeBy || (lang === 'nl' ? 'Gemaakt door chefs, voor chefs.' : 'Made by chefs, for chefs.'))}</p><div class="site-foot-btns"><a class="site-btn" href="${q}?auth=signup" data-auth="signup">${u.start}</a><a class="site-btn site-foot-tour" href="${TOUR_CTA[lang].path}">${esc(TOUR_CTA[lang].foot)}</a></div></div>
<div><h4>${u.footerCols.features}</h4><ul>${FEATURES.map(f => li(href(f[lang].slug), f[lang].menu)).join('')}${REZEPTUR_PAGE[lang] ? li(href(REZEPTUR_PAGE[lang].slug), REZEPTUR_PAGE[lang].crumb) : ''}</ul></div>
<div><h4>${u.footerCols.audience}</h4><ul>${AUDIENCES.map(a => li(href(a[lang].slug), a[lang].menu)).join('')}</ul><h4 class="is-second">${TOOLS_TITLE[lang]}</h4><ul>${TOOLS.map(x => li(href(x[lang].slug), x[lang].menu)).join('')}</ul></div>
<div><h4>${u.footerCols.company}</h4><ul>${li(href(STORY[lang].slug), u.about)}${li(href(legacy('pro')[lang]), u.pricing)}${li(href(blogSlug[lang]), u.blog)}${li(href(legacy('contact')[lang]), u.contact)}${li(guideHref(lang, RELEASES_PAGE), GUIDE_UI[lang].releases)}</ul></div>
<div><h4>${u.footerCols.help}</h4><ul>${li(href(legacy('faq')[lang]), u.faq)}${GUIDE_HOME[lang] ? '' : li(href(legacy('guide')[lang]), u.guide)}${li(guideHref(lang, GUIDE_HOME), GUIDE_UI[lang].footer)}${li(href(APP_PAGE[lang].slug), APP_PAGE[lang].menu)}${li(`${q}?info=bug`, u.bug)}<li><a href="${q}?auth=login" data-auth="login">${u.login}</a></li></ul></div>
</div>
<div class="site-foot-bottom"><span>© 2026 ${esc(u.company)}</span><nav>${`<a href="${href(legacy('terms')[lang])}">${u.terms}</a><a href="${href(legacy('privacy')[lang])}">${u.privacy}</a>`}</nav>${langSwitch(lang, alt, inApp)}</div>
</div></footer>`;
}

// Het echte kladje (marshmallow, hele foto) naast hetzelfde recept in Savour.
function kladje(lang, short = false) {
  const k = KLADJE_REAL[lang];
  const steps = short ? k.steps.slice(0, 2) : k.steps;
  const more = short
    ? `<p class="kladje-duo-more"><a class="site-link" href="${homePath(lang)}?demo=1&amp;recept=demo-marshmallow" data-demo="demo-marshmallow">${esc(HOME_NEXT[lang].kladjeMore)}</a></p>`
    : '';
  return `<figure class="kladje-duo">
<div class="kladje-duo-photo"><span class="kladje-duo-tag">${esc(k.before)}</span><img src="/assets/kladjes/marshmallow-kladje.jpg" alt="${esc(k.alt)}" width="1100" height="972" loading="lazy"></div>
<div class="kladje-duo-card"><span class="kladje-duo-tag gold">${esc(k.after)}</span><h3>${esc(k.title)}</h3><small>${esc(k.meta)}</small><h4>${esc(k.ingredientsTitle)}</h4><ul>${k.ingredients.map(i => `<li>${esc(i)}</li>`).join('')}</ul><h4>${esc(k.stepsTitle)}</h4><ol>${steps.map(([t, d]) => `<li><b>${esc(t)}</b> ${esc(d)}</li>`).join('')}</ol><p class="kladje-duo-note">${esc(k.stepsNote)}</p>${more}</div>
<figcaption>${esc(k.caption)}</figcaption></figure>`;
}

// Functies onder een voor-wie-pagina: wat voor die lezer het meest telt, per pagina anders.
// Twee foto's midden op een voor-wiepagina (PHOTOS hieronder); de bartenderpagina krijgt onderaan ook de barista's.
const AUDIENCE_DUO = {
  chefs: ['wortels', 'uien'],
  brigade: ['wortels', 'eend'],
  patisserie: ['patisserieWeegschaal', 'patisserieViennoiserie'],
  catering: ['cateringBuffet', 'cateringPass'],
  bar: ['barBatch', 'barMep'],
  // Nog geen eigen ijsfoto's (prompts in docs/beelden-gemini.md).
  ijs: ['ijsVitrine', 'ijsMix']
};
const AUDIENCE_FEATURES = {
  chefs: ['digitise', 'scale', 'allergens', 'mep', 'cloud', 'inladen'],
  brigade: ['share', 'mep', 'organise', 'allergens', 'print'],
  bar: ['scale', 'digitise', 'share', 'allergens', 'mep'],
  patisserie: ['scale', 'allergens', 'print', 'digitise', 'mep'],
  catering: ['scale', 'mep', 'allergens', 'share', 'inladen'],
  ijs: ['scale', 'digitise', 'share', 'allergens', 'print']
};
// Blog en functie- en voor-wiepagina's verwijzen naar elkaar, beide kanten op: onder een functie- of voor-wiepagina
// "Uit het blog" met deze artikelen (post-id's), onder een artikel de pagina's die ernaar verwijzen.
const PAGE_POSTS = {
  digitise: ['importeren', 'import', 'excel', 'notes', 'overzetten', 'messy', 'trust', 'ai-horeca'],
  foodcost: ['foodcost', 'inkoopprijzen', 'verkoopprijs', 'omzet', 'foodcost-live', 'kosten', 'gewichten', 'standard'],
  menus: ['verkoopprijs', 'foodcost', 'mep', 'allergenregels', 'standard'],
  organise: ['structure', 'excel', 'grootkeuken', 'folders', 'messy', 'standard', 'rezepturblatt', 'choose'],
  share: ['sharing', 'klantdelen', 'team', 'sharedfolders', 'onboarding', 'standard'],
  scale: ['scaling', 'grootkeuken', 'omrekenen', 'gewichten', 'rezepturblatt', 'standard', 'kerntemperaturen'],
  print: ['logo', 'rezepturblatt', 'standard', 'messy'],
  allergens: ['allergenregels', 'allergenen', 'rezepturblatt', 'standard'],
  mep: ['mep-voorbeeld', 'mep', 'catering', 'onboarding', 'standard'],
  werkvloer: ['werkvloer', 'onboarding', 'team', 'standard'],
  bar: ['bar', 'mep', 'verkoopprijs'],
  patisserie: ['patisserie', 'allergenen', 'verkoopprijs', 'rezepturblatt'],
  catering: ['catering', 'grootkeuken', 'mep', 'scaling', 'allergenregels', 'verkoopprijs', 'kosten'],
  ijs: ['ijs', 'patisserie', 'scaling', 'allergenregels', 'verkoopprijs', 'team'],
  cloud: ['database', 'excel', 'offline', 'choose', 'vergelijking', 'rezepturblatt'],
  inladen: ['overzetten', 'importeren', 'import', 'notes', 'folders'],
  roadmap: ['community', 'ai-horeca', 'foodcost', 'roadmap', 'allergenen'],
  chefs: [
    'verkoopprijs',
    'mep-voorbeeld',
    'rezepturblatt',
    'kerntemperaturen',
    'sous-vide',
    'allergenregels',
    'choose',
    'vergelijking'
  ],
  brigade: [
    'werkvloer',
    'omzet',
    'mep-voorbeeld',
    'team',
    'onboarding',
    'verkoopprijs',
    'hospitality',
    'cijfers',
    'allergenregels'
  ]
};
const FROM_BLOG = { nl: 'Uit het blog', en: 'From the blog', de: 'Aus dem Blog', es: 'Del blog', fr: 'Du blog' };
const POST_PAGES = {
  nl: 'Zo helpt Savour hierbij',
  en: 'How Savour helps with this',
  de: 'So hilft Savour dabei',
  es: 'Así te ayuda Savour',
  fr: 'Comment Savour t’aide'
};
const postById = id => {
  const p = POSTS.find(q => q.id === id);
  if (!p) throw new Error(`PAGE_POSTS: blog ${id} niet gevonden`);
  return p;
};
const blogRelated = (id, lang) => {
  const list = (PAGE_POSTS[id] || []).filter(x => !SCHEDULED.has(x)).map(postById);
  return list.length
    ? `<section class="site-related"><div class="site-wrap site-narrow"><h2>${FROM_BLOG[lang]}</h2><ul class="site-rows">${list
        .map(
          p =>
            `<li><a href="${href(p[lang].slug)}"><b>${esc(p[lang].title)}</b><span>${esc(p[lang].desc)}</span><i aria-hidden="true">→</i></a></li>`
        )
        .join('')}${PAGE_MORE[id] ? handyRow(...PAGE_MORE[id][lang]) : ''}</ul></div></section>`
    : '';
};
const handyRow = (slug, name, short) =>
  `<li><a href="${href(slug)}"><b>${esc(name)}</b><span>${esc(short)}</span><i aria-hidden="true">→</i></a></li>`;
const postPages = (p, lang) => {
  const list = [...FEATURES, ...AUDIENCES].filter(x => (PAGE_POSTS[x.id] || []).includes(p.id));
  return list.length
    ? `<section class="site-related"><div class="site-wrap site-narrow"><h2>${POST_PAGES[lang]}</h2>${rows(list, lang).replace('</ul>', `${POST_MORE[p.id] ? handyRow(...POST_MORE[p.id][lang]) : ''}</ul>`)}</div></section>`
    : '';
};
// Functies in het menu. In het Duits staat Rezepturverwaltung (tools/site-rezeptur.mjs) erbij, vóór wat nog komt.
function featureMenu(lang) {
  const r = REZEPTUR_PAGE[lang];
  if (!r) return FEATURES;
  const item = { [lang]: { slug: r.slug, menu: r.crumb, short: r.homeLink } };
  const at = FEATURES.findIndex(f => f.soon);
  return at < 0 ? [...FEATURES, item] : [...FEATURES.slice(0, at), item, ...FEATURES.slice(at)];
}
const rows = (items, lang) =>
  `<ul class="site-rows">${items
    .map(x => {
      const t = x[lang];
      return `<li><a href="${href(t.slug)}"><b>${esc(t.menu)}${x.soon ? `<span class="soon-tag">${UI[lang].soon}</span>` : ''}</b><span>${esc(t.short)}</span><i aria-hidden="true">→</i></a></li>`;
    })
    .join('')}</ul>`;

function ctaBlock(lang, inApp) {
  const u = UI[lang];
  const q = homePath(lang);
  return `<section class="site-cta with-photo"><div class="site-wrap"><h2 class="reveal">${esc(u.ctaTitle)}</h2><p>${esc(u.ctaText)}</p><div class="site-cta-row"><a class="site-btn solid" href="${q}?auth=signup" data-auth="signup">${u.start}</a><a class="site-btn" href="${q}?demo=1" data-demo>${u.demo}</a><a class="site-btn" href="${TOUR_CTA[lang].path}">${esc(TOUR_CTA[lang].foot)}</a></div></div></section>`;
}

// ---- Import service ----
// Bedragen staan als "€164,99" in site-service.mjs; in het Engels met een punt, in het Duits en Spaans met het euroteken erachter.
const euro = (p, lang) =>
  lang === 'de' || lang === 'es' || lang === 'fr' ? p.slice(1) + ' €' : lang === 'en' ? p.replace(',', '.') : p;
const serviceHref = lang => href(FEATURES.find(f => f.service)[lang].slug);
// Pakketten voor de knoppen en de keuzelijst in het formulier: [label, prijs]; de laatste is "meer, in overleg".
const servicePackages = lang => {
  const s = SERVICE[lang];
  return [...SERVICE_TIERS.map(([n, p]) => [s.tier(n), euro(p, lang)]), [s.tierMore, s.custom]];
};
// Aanvraagformulier in de overlay: gaat naar /api/aanleveren (actie request), komt in /admin → Inladen en in de mail.
const PACKAGE_KEYS = ['p100', 'p500', 'p1000', 'meer'];
function intakeForm(lang) {
  const [, name, email, , , , , busy, , fail] = FORM_TEXT[lang];
  const s = SERVICE[lang];
  const fm = s.form;
  const f = (id, label, input) => `<div class="site-field"><label for="${id}">${esc(label)}</label>${input}</div>`;
  const opts = list => list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
  const packages = servicePackages(lang).map(([t, p], i, all) => [
    PACKAGE_KEYS[i],
    i === all.length - 1 ? fm.packageMore : `${t} · ${p}`
  ]);
  const seats = fm.teamOptions.map((t, i) => [[5, 10, 25][i] || '', t]);
  return `<form class="site-form" data-intake-request data-lang="${lang}" data-busy="${esc(busy)}" data-ok="${esc(s.requestOk)}" data-fail="${esc(fail)}" novalidate><div class="site-field-pair">${f('ifPackage', fm.package, `<select id="ifPackage" name="package">${opts(packages)}</select>`)}${f('ifTeam', fm.team, `<select id="ifTeam" name="seats">${opts(seats)}</select>`)}</div>${f('ifName', name, '<input id="ifName" name="name" autocomplete="name" required maxlength="120">')}${f('ifEmail', email, '<input id="ifEmail" name="email" type="email" autocomplete="email" required maxlength="240">')}${f('ifPlace', fm.restaurant, '<input id="ifPlace" name="restaurant" autocomplete="organization" required maxlength="160">')}${f('ifMessage', fm.message, `<textarea id="ifMessage" name="notes" rows="3" maxlength="6000" placeholder="${esc(fm.placeholder)}"></textarea>`)}<div class="site-form-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="site-form-row"><button class="site-btn solid" type="submit">${esc(fm.send)}</button><span class="site-form-status" aria-live="polite"></span></div></form>`;
}
const freeBadge = (lang, button) => {
  const s = SERVICE[lang];
  return FREE_KITCHENS
    ? `<div class="svc-free"><div><b>${esc(s.free(FREE_KITCHENS))}</b><span>${esc(s.freeNote)}</span></div>${button || ''}</div>`
    : '';
};
// Overlay met het aanvraagformulier; een pakketknop (data-svc-open="2") opent hem met dat pakket gekozen (js/site.js).
function serviceDialog(lang) {
  const s = SERVICE[lang];
  return `<div class="svc-dialog" id="svcDialog" hidden><div class="svc-dialog-box" role="dialog" aria-modal="true" aria-labelledby="svcDialogTitle"><button type="button" class="svc-dialog-close" data-svc-close aria-label="${esc(s.close)}">×</button><span class="svc-kicker">${esc(s.kicker)}</span><h2 id="svcDialogTitle">${esc(s.form.title)}</h2><p class="svc-dialog-note">${esc(s.payNote)}</p>${intakeForm(lang)}</div></div>`;
}
// Alles onder de tekst op de servicepagina: introductieaanbod, wat je krijgt, indeling, stappen, pakketten en de overlay.
function serviceBlock(lang) {
  const s = SERVICE[lang];
  const featured = 1;
  return `${freeBadge(lang, `<button type="button" class="site-btn solid" data-svc-open="${featured}">${esc(s.bandButton)}</button>`)}
<h2 class="reveal">${esc(s.includedTitle)}</h2><ul class="svc-list">${s.included.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
<h2 class="reveal">${esc(s.structureTitle)}</h2><p>${esc(s.structureText)}</p><div class="svc-structures">${s.structures.map(([t, folders]) => `<div><b>${esc(t)}</b><span>${folders.map(x => `<i>${esc(x)}</i>`).join('')}</span></div>`).join('')}</div>
<h2 class="reveal">${esc(s.stepsTitle)}</h2><ol class="svc-steps">${s.steps.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
<h2 class="reveal" id="pakketten">${esc(s.priceTitle)}</h2><p>${esc(s.priceIntro)}</p><div class="svc-prices">${servicePackages(
    lang
  )
    .map(
      ([t, p], i, all) =>
        `<button type="button" class="svc-price${i === featured ? ' is-featured' : ''}" data-svc-open="${i}"><span>${esc(t)}</span><strong${i === all.length - 1 ? ' class="small"' : ''}>${esc(p)}</strong><em>${esc(s.choose)} →</em></button>`
    )
    .join('')}</div><p class="site-note">${esc(s.example)}</p>
<div class="site-faq svc-faq">${s.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${proseText(a)}</p></details>`).join('')}</div>
${serviceDialog(lang)}`;
}
// Aanleverpagina (alleen via een persoonlijke link). js/site.js toont per stand van zaken één deel:
// betalen (na goedkeuring), aanleveren (na betalen) of een melding.
function deliverBody(lang) {
  const d = DELIVER[lang];
  const w = DELIVER_FLOW[lang];
  const structures = SERVICE[lang].structures;
  const texts = {
    uploading: d.uploading,
    uploaded: d.uploaded,
    failed: d.failed,
    tooBig: d.tooBig,
    busy: d.busy,
    needFiles: d.needFiles,
    thanks: d.thanks,
    invalid: d.invalid,
    closed: d.closed,
    hello: d.hello,
    package: d.package,
    perYear: w.perYear,
    once: w.once,
    free: w.free,
    paying: w.paying,
    processing: w.processing,
    reviewing: w.reviewing,
    rejected: w.rejected,
    importing: w.importing,
    membersHint: [2, 5, 10, 25].reduce((o, n) => ({ ...o, [n]: w.membersHint(n) }), {}),
    tooMany: [4, 9, 24].reduce((o, n) => ({ ...o, [n]: w.tooMany(n) }), {}),
    memberEmail: w.memberEmail,
    roleView: w.roleView,
    roleEdit: w.roleEdit,
    remove: w.remove,
    service: w.service,
    resubmit: w.resubmit
  };
  return `<div data-deliver data-lang="${lang}" data-texts="${esc(JSON.stringify(texts))}">
<p class="svc-deliver-who" data-deliver-who hidden></p>
<section class="svc-pay" data-stage="pay" hidden>
<h2>${esc(w.payTitle)}</h2><p>${esc(w.payIntro)}</p>
<p class="site-note"><b>${esc(w.seatsLabel)}</b></p>
<div class="svc-seat-choice">${[5, 10, 25].map(n => `<label><input type="radio" name="seats" value="${n}"><span><b>${esc(w.seats(n))}</b><small>${esc(w.seatsNote(n))}</small><em data-seat-price="${n}"></em></span></label>`).join('')}</div>
<div class="svc-total" data-pay-total></div>
<div class="site-form-row"><button class="site-btn solid" type="button" data-pay>${esc(w.payButton)}</button><span class="site-form-status" aria-live="polite" data-pay-status></span></div>
<p class="site-note">${esc(w.payNote)}</p>
</section>
<form class="site-form svc-deliver" data-stage="deliver" hidden novalidate>
<h2>${esc(d.structureTitle)}</h2><p class="site-note">${esc(d.structureHint)}</p>
<div class="svc-choice">${structures.map(([t, folders], i) => `<label><input type="radio" name="structure" value="${esc(t)}" data-folders="${esc(i === structures.length - 1 ? '' : folders.join('\n'))}"${i === 0 ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
<div class="site-field"><label for="dvFolders">${esc(d.foldersLabel)}</label><textarea id="dvFolders" name="folders" rows="6" maxlength="6000">${esc(structures[0][1].join('\n'))}</textarea></div>
<div class="site-field"><label for="dvMatch">${esc(d.matchLabel)}</label><textarea id="dvMatch" name="match" rows="2" maxlength="3000" placeholder="${esc(d.matchPlaceholder)}"></textarea></div>
<h2>${esc(d.filesTitle)}</h2><p class="site-note">${esc(d.filesHint)}</p>
<label class="svc-drop" data-deliver-drop><input type="file" multiple data-deliver-files><span>${esc(d.drop)}</span></label>
<ul class="svc-files" data-deliver-list></ul>
<h2>${esc(d.notesTitle)}</h2>
<div class="site-field"><textarea id="dvNotes" name="notes" rows="4" maxlength="6000" placeholder="${esc(d.notesPlaceholder)}" aria-label="${esc(d.notesTitle)}"></textarea></div>
<h2>${esc(w.membersTitle)}</h2><p class="site-note" data-members-hint></p>
<ul class="svc-members" data-members></ul>
<p><button type="button" class="site-btn" data-add-member>${esc(w.addMember)}</button></p>
<div class="site-form-row"><button class="site-btn solid" type="submit">${esc(d.submit)}</button><span class="site-form-status" aria-live="polite"></span></div>
<p class="site-note">${esc(w.wiped)}</p>
</form>
<p class="svc-deliver-msg" data-deliver-msg>…</p></div>`;
}
// Opvallend blok op de startpagina, direct onder "Wat Savour doet".
function serviceBand(lang) {
  const s = SERVICE[lang];
  return `<section class="site-section svc-band"><div class="site-wrap site-two"><div><span class="svc-kicker">${esc(s.kicker)}</span><h2 class="reveal">${esc(s.bandTitle)}</h2></div><div><p>${esc(s.bandText)}</p>${FREE_KITCHENS ? `<p class="svc-band-free">${esc(s.free(FREE_KITCHENS))}</p>` : ''}<div class="site-cta-row"><a class="site-btn solid" href="${serviceHref(lang)}#pakketten">${esc(s.bandButton)}</a></div></div></div></section>`;
}
// Blok onderaan de prijzenpagina.
function serviceTeaser(lang) {
  const s = SERVICE[lang];
  return `<div class="svc-teaser"><h2>${esc(s.proTitle)}</h2><p>${esc(s.proText)}</p>${FREE_KITCHENS ? `<p class="svc-band-free">${esc(s.free(FREE_KITCHENS))}</p>` : ''}<p><a class="site-btn solid" href="${serviceHref(lang)}#pakketten">${esc(s.bandButton)}</a></p></div>`;
}

// ---- Startpagina (ook gebruikt in index.html) ----
// Bovenaan echte schermafbeeldingen van de app (assets/app): bibliotheek op de laptop, recept op de telefoon.
const SHOT_ALT = {
  nl: ['Receptenbibliotheek in Savour op een laptop', 'Receptscherm in Savour op een telefoon'],
  en: ['Recipe library in Savour on a laptop', 'Recipe screen in Savour on a phone'],
  de: ['Rezeptbibliothek in Savour auf einem Laptop', 'Rezeptansicht in Savour auf dem Handy'],
  es: ['Biblioteca de recetas en Savour en un portátil', 'Pantalla de receta en Savour en un móvil'],
  fr: ['Bibliothèque de recettes Savour sur un ordinateur portable', 'Écran de recette Savour sur un téléphone']
};
// Animatie bovenaan de startpagina (css/site.css, .hl en .hd): op de laptop de echte receptenbibliotheek
// (schermafbeelding). Je zoekt "Beurre blanc" en klikt het aan: laptop en telefoon (een 1-op-1 kopie van de app op
// een telefoon van 375 px breed) openen tegelijk het recept. Op de telefoon start de kok de kookmodus, rekent om
// naar 4× (Eigen factor) en vinkt de ingrediënten één voor één af; de laptop vinkt tegelijk mee (de laptop blijft
// op 1×). Daarna sluit de kok de kookmodus en tikt op Terug, de laptop klikt ook op Terug en alles begint opnieuw.
// Inhoud: tools/site-hero-beurre.mjs (dezelfde demo als in de app). Wie minder beweging wil ziet de schermafbeeldingen.
const HERO_LIVE = {
  nl: {
    back: '← Terug',
    meta: '{y} · {i} ingrediënten · {s} stappen',
    nav: ['Recepten', 'Mappen', 'Toevoegen', 'Teams', 'Meer']
  },
  en: {
    back: '← Back',
    meta: '{y} · {i} ingredients · {s} steps',
    nav: ['Recipes', 'Folders', 'Add', 'Teams', 'More']
  },
  de: {
    back: '← Zurück',
    meta: '{y} · {i} Zutaten · {s} Schritte',
    nav: ['Rezepte', 'Ordner', 'Hinzufügen', 'Teams', 'Mehr']
  },
  es: {
    back: '← Volver',
    meta: '{y} · {i} ingredientes · {s} pasos',
    nav: ['Recetas', 'Carpetas', 'Añadir', 'Equipos', 'Más']
  },
  fr: {
    back: '← Retour',
    meta: '{y} · {i} ingrédients · {s} étapes',
    nav: ['Recettes', 'Dossiers', 'Ajouter', 'Équipes', 'Plus']
  }
};
// Pictogrammen precies zoals in de app (24×24, lijndikte 1,75): kookmodus, bewerken, printen, delen, favoriet;
// thema; menu onderin: recepten, mappen, keukenteams, toevoegen; kruisje van "Kookmodus sluiten".
const HL_ICON = {
  cook: '<path d="M6 13h12v6a1 1 0 01-1 1H7a1 1 0 01-1-1v-6z"/><path d="M9 13V9.5A3 3 0 015 6.6 3 3 0 019.6 4a3 3 0 014.8 0A3 3 0 0119 6.6a3 3 0 01-4 2.9V13"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/>',
  print: '<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
  share:
    '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="currentColor"/>',
  more: '<circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4 7 7 0 1020 14.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  book: '<path d="M5 4.5A1.5 1.5 0 016.5 3H19v16H6.5A1.5 1.5 0 005 20.5v-16z"/><path d="M5 20.5A1.5 1.5 0 016.5 22H19"/><path d="M9 7h6"/>',
  folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>',
  team: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0111 0"/><path d="M15.5 5.6a3 3 0 010 5.8M17 19a5.2 5.2 0 00-2.2-4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const hlSvg = k => `<svg viewBox="0 0 24 24">${HL_ICON[k]}</svg>`;
// Ingrediëntregel zoals in de app: vakje, hoeveelheid en eenheid vet. Nummer i voor het afvinken (css .hl-k1 …).
const hlLine = (r, [n, unit, rest], i) =>
  `<li class="hl-k${i + 1}"><i class="hl-cb"></i><span>${n ? `<strong><span class="hl-x1">${n}${unit ? ' ' + esc(unit) : ''}</span><span class="hl-x4">${esc(r.x4[i])}</span></strong> ` : ''}${esc(rest)}</span></li>`;
// "Opbrengst 4 personen · 6 ingrediënten · 4 stappen", zoals de app het onder de titel zet.
function heroMeta(lang, scaled) {
  const r = HERO_BEURRE[lang];
  const u = esc(r.yieldUnit);
  const y = scaled
    ? `${esc(r.yieldLabel)} <span class="hl-x1">4 ${u}</span><b class="hl-x4">16 ${u}</b>`
    : `${esc(r.yieldLabel)} 4 ${u}`;
  return esc(HERO_LIVE[lang].meta)
    .replace('{y}', y)
    .replace('{i}', r.ingredients.length)
    .replace('{s}', r.steps.length);
}
// Omrekenknoppen zoals in de app. In het laatste vakje (Eigen factor) tikt de kok 4; daaronder verschijnt dan
// "× 4  ↺ Origineel", zoals in de app.
const hlChips = lang =>
  `<div class="hl-chips"><span>½×</span><span>1×</span><span>2×</span><span>5×</span><span>10×</span><span class="hl-own"><b class="hl-x4">4</b>×</span><div class="hl-fx"><b>× 4</b><span><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>${esc(HERO_BEURRE[lang].ui.original)}</span></div></div>`;
// De bibliotheek op de telefoon, zoals in de app: kop met uitleg-i, aantal, knoppen, zoekveld, letters en de lijst.
function hlLibrary(lang) {
  const r = HERO_BEURRE[lang];
  const rows = r.library
    .map(
      ([title, fav], i) =>
        `<li${title === 'Beurre blanc' ? ' class="hl-go"' : ''}><span>${String(i + 1).padStart(3, '0')}</span><b>${esc(title)}</b><em>${fav ? '★' : '☆'}</em><i>›</i></li>`
    )
    .join('');
  const letters = 'ABCDEFGHIJKLM'
    .split('')
    .map(x => `<span>${x}</span>`)
    .join('');
  return `<div class="hl-lib"><b class="hl-h">${esc(r.all)}<i>i</i></b><span class="hl-count">${esc(r.count)}</span><span class="hl-btns"><span>${esc(r.ui.add)}</span><span>⋯</span></span><span class="hl-find"><i></i>${esc(r.find)}</span><span class="hl-alpha"><b>${esc(r.alle)}</b>${letters}<i></i></span><ul class="hl-rows">${rows}</ul></div>`;
}
function heroLive(lang) {
  const r = HERO_BEURRE[lang];
  const t = HERO_LIVE[lang];
  const acts =
    `<span class="hl-cookbtn">${hlSvg('cook')}${esc(r.ui.cook)}</span>` +
    ['edit', 'print', 'share', 'star']
      .map(x => `<span${x === 'star' ? ' class="hl-on"' : ''}>${hlSvg(x)}</span>`)
      .join('') +
    `<span>${hlSvg('more')}</span>`;
  const nav = ['book', 'folder', 'plus', 'team', 'menu']
    .map((x, i) => `<span${x === 'plus' ? ' class="hl-plus"' : ''}>${hlSvg(x)}<i>${esc(t.nav[i])}</i></span>`)
    .join('');
  const ings = r.ingredients.map((x, i) => hlLine(r, x, i)).join('');
  const head = `<small>${esc(r.cat)}</small><b translate="no">Beurre blanc</b><span class="hl-meta">${heroMeta(lang, true)}</span>`;
  return (
    `<div class="hl" aria-hidden="true">` +
    `<div class="hl-bar"><span class="hl-logo" translate="no">SAVOUR</span><span class="hl-lang">${lang.toUpperCase()}</span><span class="hl-theme">${hlSvg('moon')}${hlSvg('sun')}</span></div>` +
    hlLibrary(lang) +
    `<div class="hl-recipe"><span class="hl-back">${esc(t.back)}</span>${head}<div class="hl-acts">${acts}</div>${hlChips(lang)}<em>${esc(r.ui.ingredients)}</em><ul>${ings}</ul><em>${esc(r.ui.method)}</em></div>` +
    `<div class="hl-nav">${nav}</div>` +
    `<div class="hl-cook">${head}${hlChips(lang)}<em>${esc(r.ui.ingredients)}</em><ul>${ings}</ul><span class="hl-close">${hlSvg('close')}${esc(r.closeCook)}</span></div>` +
    `</div>`
  );
}
// Hetzelfde recept op de laptop: de receptpagina van Savour op een groot scherm.
function heroDesk(lang) {
  const r = HERO_BEURRE[lang];
  const u = r.ui;
  const t = HERO_LIVE[lang];
  const nav = u.nav.map(x => `<span>${esc(x)}</span>`).join('');
  const acts = [
    ['cook', u.cook],
    ['edit', u.edit],
    ['print', u.print],
    ['share', u.share],
    ['star', ''],
    ['more', '']
  ]
    .map(([i, l]) => `<span>${hlSvg(i)}${l ? esc(l) : ''}</span>`)
    .join('');
  const steps = r.steps.map((x, i) => `<li><i>${i + 1}</i><span>${esc(x)}</span></li>`).join('');
  const ings = r.ingredients
    .map(
      ([n, unit, rest], i) =>
        `<li class="hd-k${i + 1}"><span>${n ? `<strong>${n}${unit ? ' ' + esc(unit) : ''}</strong> ` : ''}${esc(rest)}</span></li>`
    )
    .join('');
  const arrow =
    '<svg viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.3 3.6 6.6-2.6 1.4-3.6-6.6L5.5 18z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  return `<div class="hd-wrap" aria-hidden="true"><div class="hd-lib"><span class="hd-find"><span class="hd-typed">Beurre blanc</span><i class="hd-caret"></i></span><div class="hd-filter"><div class="hd-row"><span>001</span><b>Beurre blanc</b><em>★</em><i>›</i></div></div></div><div class="hd"><div class="hd-bar"><span class="hd-logo" translate="no">SAVOUR</span><span class="hd-nav">${nav}</span><span class="hd-search">${esc(u.search)}</span><span class="hd-add">+ ${esc(u.add)}</span><span class="hd-me"><i>D</i>${esc(u.mine)}</span></div><div class="hd-page"><span class="hd-back">${esc(t.back)}</span><small>${esc(r.cat)}</small><b translate="no">Beurre blanc</b><span class="hd-meta">${heroMeta(lang)}</span><div class="hd-acts">${acts}</div><div class="hd-scale"><em>${esc(u.convert)}</em><span>½×</span><span>1×</span><span>2×</span><span>5×</span><span>10×</span><span class="hd-orig">↺ ${esc(u.original)}</span></div><div class="hd-cols"><div><h4>${esc(u.ingredients)}</h4><ul>${ings}</ul></div><div><h4>${esc(u.method)}</h4><ol>${steps}</ol></div></div></div></div><span class="hd-cursor">${arrow}</span></div>`;
}
// Strook met live cijfers onder de opening; js/site.js vult de getallen via /api/admin?cijfers=1.
// Zonder antwoord (offline, fout) blijft de strook verborgen: er staan nooit verzonnen getallen.
const FIGURES = {
  // Per getal: [meervoud, enkelvoud] (bij precies 1).
  nl: [
    'Savour in cijfers',
    ['recepten in Savour', 'recept in Savour'],
    ['keukenteams aangemaakt', 'keukenteam aangemaakt'],
    ['accounts', 'account']
  ],
  en: [
    'Savour in numbers',
    ['recipes in Savour', 'recipe in Savour'],
    ['kitchen teams created', 'kitchen team created'],
    ['accounts', 'account']
  ],
  de: [
    'Savour in Zahlen',
    ['Rezepte in Savour', 'Rezept in Savour'],
    ['Küchenteams erstellt', 'Küchenteam erstellt'],
    ['Konten', 'Konto']
  ],
  es: [
    'Savour en cifras',
    ['recetas en Savour', 'receta en Savour'],
    ['equipos de cocina creados', 'equipo de cocina creado'],
    ['cuentas', 'cuenta']
  ],
  fr: [
    'Savour en chiffres',
    ['recettes dans Savour', 'recette dans Savour'],
    ['équipes de cuisine créées', 'équipe de cuisine créée'],
    ['comptes', 'compte']
  ]
};
const FIGURES_LIVE = {
  nl: 'Live uit de database',
  en: 'Live from the database',
  de: 'Live aus der Datenbank',
  es: 'En directo de la base de datos',
  fr: 'En direct de la base de données'
};
// Lijnpictogrammen bij de cijfers: receptenboek, keukenteam, account.
const FIGURE_ICONS = {
  recipes:
    '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6M9 11h4"/>',
  teams:
    '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.3c2.5-.4 4.6 1.3 5 4.7"/>',
  accounts: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.7 3.6-6 7-6s6.2 2.3 7 6"/>'
};
function figuresBand(lang) {
  const [title, ...labels] = FIGURES[lang];
  // Alleen het aantal recepten: kleine aantallen accounts en teams schrikken nieuwe bezoekers eerder af dan dat
  // ze overtuigen. Komen die er later weer bij, zet ze dan terug in deze lijst (labels staan al in FIGURES).
  return `<section class="site-figures" data-site-figures hidden aria-label="${esc(title)}"><div class="site-wrap"><div class="site-figures-head"><span class="site-figures-kicker">${esc(title)}</span><span class="site-figures-live"><i aria-hidden="true"></i>${esc(FIGURES_LIVE[lang])}</span></div><dl>${[
    'recipes'
  ]
    .map(
      (k, i) =>
        `<div><svg class="site-figures-icon" viewBox="0 0 24 24" aria-hidden="true">${FIGURE_ICONS[k]}</svg><dt data-one="${esc(labels[i][1])}">${esc(labels[i][0])}</dt><dd data-figure="${k}">0</dd></div>`
    )
    .join('')}</dl></div></section>`;
}
function homeBody(lang, inApp) {
  const h = HOME[lang];
  const n = HOME_NEXT[lang];
  const u = UI[lang];
  const q = homePath(lang);
  // Na de test als nieuwe bezoeker (2026-11-17): korter, met wat een kok moet weten in deze volgorde. Wat Savour nog
  // niet kan (Waar we aan werken), het voor-wie-blok en de strook met één getal staan niet meer op de startpagina.
  const homeFeatures = FEATURES.filter(f => !f.soon && !f.service && f.id !== 'cloud');
  const plan = x =>
    `<div class="home-plan${x.featured ? ' is-featured' : ''}"><h3>${esc(x.name)}</h3><p class="home-plan-price"><strong>${esc(x.price)}</strong>${x.per ? `<span>${esc(x.per)}</span>` : ''}</p>${x.note ? `<p class="home-plan-note">${esc(x.note)}</p>` : ''}<ul>${x.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
  return `<section class="site-hero${HERO_PHOTO ? ' has-photo' : ''}"${HERO_PHOTO ? ` style="--hero-photo:url('${HERO_PHOTO}')"` : ''}><div class="site-wrap">
<div><h1>${esc(h.h1)}</h1><p class="site-lead">${esc(n.lead)}</p><p class="site-proof">${esc(h.proof)}</p>
<div class="site-cta-row"><a class="site-btn solid" href="${q}?auth=signup" data-auth="signup">${u.start}</a><a class="site-btn" href="${q}?demo=1" data-demo>${u.demo}</a></div><p class="site-note hero-note">${esc(HERO_NOTE[lang])}</p><p class="hero-links"><a class="site-link" href="${TOUR_CTA[lang].path}">${esc(TOUR_CTA[lang].btn)}</a><button type="button" class="site-link" data-expert-open>${esc(EXPERT[lang].btn)}</button></p></div>
<div class="hero-shots"><div class="hero-laptop hero-live-desk"><img src="/assets/app/bibliotheek-${lang}.jpg" alt="${esc(SHOT_ALT[lang][0])}" width="1440" height="900">${heroDesk(lang)}</div><div class="hero-phone hero-live"><img src="/assets/app/recept-${lang}.jpg" alt="${esc(SHOT_ALT[lang][1])}" width="520" height="1125">${heroLive(lang)}</div><span class="hero-sync-pill" aria-hidden="true"><i></i>${esc(HERO_BEURRE[lang].ui.sync)}</span></div>
</div></section>${expertDialog(lang)}
<section class="site-section"><div class="site-wrap"><div class="site-two"><h2 class="reveal">${esc(KLADJE_REAL[lang].heading)}</h2><div>${h.story.map(p => `<p>${esc(p)}</p>`).join('')}<p><a class="site-link" href="${href(STORY[lang].slug)}">${esc(h.storyLink)}</a></p></div></div>${kladje(lang, true)}</div></section>
<section class="site-section tint"><div class="site-wrap"><h2 class="reveal">${esc(h.featuresTitle)}</h2>${rows(REZEPTUR_PAGE[lang] ? [...homeFeatures, { [lang]: { slug: REZEPTUR_PAGE[lang].slug, menu: REZEPTUR_PAGE[lang].crumb, short: REZEPTUR_PAGE[lang].homeLink } }] : homeFeatures, lang)}</div></section>
<section class="site-section"><div class="site-wrap"><h2 class="reveal">${esc(n.teamTitle)}</h2><ol class="home-steps">${n.team.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol></div></section>
<section class="site-section tint" id="prijzen"><div class="site-wrap"><h2 class="reveal">${esc(n.priceTitle)}</h2><div class="home-plans">${n.plans.map(plan).join('')}</div><p class="home-plans-foot">${esc(n.priceFoot)} <a class="site-link" href="${href(legacy('pro')[lang])}">${esc(n.priceLink)}</a></p></div></section>
${serviceBand(lang)}
<section class="site-section"><div class="site-wrap"><h2 class="reveal">${esc(n.trustTitle)}</h2><div class="home-trust">${n.trust.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></div></section>
<section class="site-section tint"><div class="site-wrap site-two"><h2 class="reveal">${esc(h.faqTitle)}</h2><div class="site-faq">${n.faq.map(([qq, a]) => `<details><summary>${esc(qq)}</summary><p>${proseText(a)}</p></details>`).join('')}</div></div></section>
<section class="site-section"><div class="site-wrap"><h2 class="reveal">${esc(HOME_HANDY[lang].title)}</h2><ul class="site-rows">${TOOLS.map(x => handyRow(x[lang].slug, x[lang].menu, x[lang].short)).join('')}${HOME_HANDY[lang].items.map(([id, name, short]) => handyRow(postById(id)[lang].slug, name, short)).join('')}</ul></div></section>
${ctaBlock(lang, inApp)}`;
}

// Zoekmachines kappen lange titels en beschrijvingen af (Bing meldt het als fout): 60 en 160 tekens.
function fitTitle(title, max = 60) {
  const short = String(title).replace(
    /\s*[—–|-]\s*(Handleiding Savour|Handleiding|Savour user guide|User guide|Handbuch Savour|Handbuch|Manual de Savour|Manual|Manuel Savour|Manuel|Savour)$/,
    ''
  );
  if (String(title).length <= max) return title;
  if (short.length <= max) return short;
  // Eerst het deel voor een dubbele punt of gedachtestreepje (de hele kop), pas daarna voor een komma.
  for (const sep of [/\s*[:—–]\s*/, /\s*,\s*/]) {
    const part = short.split(sep)[0];
    if (part.length >= 25 && part.length <= max) return part;
  }
  return short.slice(0, max).replace(/\s+\S*$/, '');
}
function fitDesc(desc, max = 160) {
  const d = String(desc);
  if (d.length <= max) return d;
  const cut = d.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (end >= 80) return cut.slice(0, end + 1);
  return cut.slice(0, max - 1).replace(/[\s,;:]+\S*$/, '') + '…';
}

// ---- Losse pagina's ----
function pageHead(lang, { title: longTitle, desc: longDesc, canonical, alternates, schema, hidden, image }) {
  const title = fitTitle(longTitle);
  const desc = fitDesc(longDesc);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${SITE_THEME_JS}
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${hidden ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${canonical}">
${alternates.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${h}">`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Savour">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image ? SITE + image : SITE + shareImage(lang)}">${image ? '' : `\n<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(SHARE_ALT[lang])}">`}
<meta property="og:locale" content="${{ nl: 'nl_NL', en: 'en_GB', de: 'de_DE', es: 'es_ES', fr: 'fr_FR' }[lang] || 'en_GB'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d1314">
<link rel="icon" href="/favicon.ico?v=4" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="/assets/icons/favicon-96.png?v=4"><link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/favicon-192.png?v=5">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png?v=5">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script src="/js/country.js" defer></script>
<script src="/js/site.js" defer></script>
</head>
<body style="margin:0">
`;
}

const webPage = (lang, title, desc, canonical) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  description: desc,
  url: canonical,
  inLanguage: lang,
  isPartOf: { '@type': 'WebSite', '@id': SITE + '/#website', name: 'Savour', url: SITE + '/' },
  publisher: ORG
});

// Koppen op de telefoon breken geen woorden af (css/site.css). Alleen deze Duitse woorden zijn breder dan het scherm en
// krijgen in h1 en h2 een zacht afbreekteken: het streepje staat er alleen als het woord niet past.
const LONG_WORDS = [
  ['Allergeninformationsverordnung', 'Allergen&shy;informations&shy;verordnung'],
  ['Allergenkennzeichnung', 'Allergen&shy;kennzeichnung'],
  ['Geschäftsbedingungen', 'Geschäfts&shy;bedingungen']
];
const softHyphens = html =>
  html.replace(/<h[12][^>]*>[\s\S]*?<\/h[12]>/g, h => LONG_WORDS.reduce((x, [w, soft]) => x.replaceAll(w, soft), h));

function writePage(slug, html) {
  // Alle gemaakte pagina's staan in de map site/ (vercel.json en local-server.mjs zetten /slug om naar site/slug/).
  const dir = new URL(`site/${slug}/`, ROOT);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(new URL('index.html', dir), softHyphens(html), 'utf8');
}

const sitemap = [];
// Titel per pagina voor /admin → Pagina's (site/paginas.json): weergaven met een leesbare naam.
const PAGE_TITLES = {};
function page({ lang, slugs, title, desc, crumbs, body, schema = [], hidden = false, image = '' }) {
  for (const l of LANGS) if (slugs[l]) PATH_INDEX.set(href(slugs[l]), slugs);
  const canonical = url(slugs[lang]);
  const alternates = LANGS.filter(l => slugs[l]).map(l => [l, url(slugs[l])]);
  // x-default: Engels (internationaal), anders Nederlands.
  if (slugs.en || slugs.nl) alternates.push(['x-default', url(slugs.en || slugs.nl)]);
  const alt = Object.fromEntries(LANGS.map(l => [l, slugs[l] ? href(slugs[l]) : homePath(l)]));
  const crumbHtml = crumbs?.length
    ? `<div class="site-crumbs"><a href="${UI[lang].home}">Home</a>${crumbs.map(c => ` / ${c[1] ? `<a href="${c[1]}">${esc(c[0])}</a>` : esc(c[0])}`).join('')}</div>`
    : '';
  // Kruimelpad ook voor zoekmachines: Home › (tussenpagina's met een link) › deze pagina. Heeft het laatste
  // kruimeltje een link (blogartikel › Blog), dan komt de titel van de pagina zelf erachter.
  const last = crumbs?.[crumbs.length - 1];
  const trail = crumbs?.length
    ? [
        ['Home', SITE + homePath(lang)],
        ...crumbs.filter(c => c[1]).map(c => [c[0], SITE + c[1]]),
        ...(last[1] ? [[title.replace(/ \| [^|]*Savour$/, ''), canonical]] : [[last[0], canonical]])
      ]
    : [];
  const breadcrumb = trail.length
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
        }
      ]
    : [];
  const html =
    pageHead(lang, {
      title,
      desc,
      canonical,
      alternates,
      hidden,
      image,
      schema: [webPage(lang, title, desc, canonical), ...breadcrumb, ...schema]
    }) +
    `<div class="site">${header(lang, alt, false)}<main>${body(crumbHtml)}</main>${hidden ? '' : ctaBlock(lang, false)}${footer(lang, alt, false)}</div>\n</body>\n</html>\n`;
  writePage(slugs[lang], html);
  // g: dezelfde pagina in alle talen (het Nederlandse adres), zodat /admin de taalversies kan samenvoegen.
  PAGE_TITLES[href(slugs[lang])] = {
    t: title.replace(/\s*[|—–]\s*Savour$/, ''),
    l: lang,
    g: href(slugs.nl || slugs.en || slugs[lang])
  };
  if (!hidden) sitemap.push({ loc: canonical, alternates, file: `site/${slugs[lang]}/index.html` });
}

// Echte kladjes (opgepoetst, niets aan de tekst veranderd) op Over ons, als polaroids op een prikbord. Recepten worden nooit vertaald.
const KLADJE_WALL = [
  ['over-marshmallow', 'Marshmallow'],
  ['over-spongecake', 'Spongecake lavas'],
  ['over-eendenhuid', 'Eendenhuid krokant'],
  ['over-mousse', 'Witte chocolade mousse']
];

// Over ons: hoofdstukken als doorlopend verhaal, met echte kladjes na het eerste en een echt scherm na "wat Savour nu kan".
function aboutChapters(s, lang) {
  return s.chapters
    .map(([t, ps], i) => {
      let extra = '';
      if (i === 0)
        extra = `<figure class="kladje-wall reveal"><div class="kladje-wall-grid">${KLADJE_WALL.map(
          ([file, name]) =>
            `<div class="kladje-card"><img src="/assets/kladjes/${file}.jpg" alt="${esc(name)}" width="900" height="900" loading="lazy"><span translate="no">${esc(name)}</span></div>`
        ).join('')}</div><figcaption>${esc(s.notesCaption)}</figcaption></figure>`;
      if (i === 4)
        extra = `<figure class="site-notes app reveal"><div class="site-phone-frame"><img src="/assets/app/recept-${lang}.jpg" alt="${esc(SHOT_ALT[lang][1])}" loading="lazy"></div><figcaption>${esc(s.appCaption)}</figcaption></figure>`;
      return `<h2 class="reveal">${esc(t)}</h2>${ps.map(p => `<p>${esc(p)}</p>`).join('')}${extra}`;
    })
    .join('');
}

// Keukenfoto's van de eigenaar (assets/keuken) als band bovenaan de losse pagina's. Per pagina (Nederlandse slug)
// welke foto en welk deel van de foto in beeld blijft. Voorwaarden en privacy blijven rustig zonder foto.
const PHOTOS = {
  brigade: ['brigade.jpg', 'center 35%'],
  blogAllergenRegels: ['blog-allergenen-regels.jpg', 'center 60%'],
  blogRezepturblatt: ['blog-rezepturblatt.jpg', 'center 45%'],
  blogVerkoopprijs: ['blog-verkoopprijs.jpg', 'center 60%'],
  keuken: ['ingredienten-keuken.jpg', 'center 60%'],
  hout: ['ingredienten-hout.jpg', 'center 55%'],
  eend: ['eend-vuur.jpg', 'center 50%'],
  wortels: ['wortels.jpg', 'center 50%'],
  uien: ['uien.jpg', 'center 50%'],
  bloemen: ['bloemen.jpg', 'center 45%'],
  bloemenveld: ['bloemenveld.jpg', 'center 55%'],
  // Het bord staat midden in de foto: op de laptop ingezoomd en links uitgelijnd, zodat het rechts naast de tekst staat.
  bord: ['bord-pass.jpg', 'center 55%', '160% auto', '0% 58%'],
  // Bar en MEP (2026-11-19, gemaakt met Gemini in dezelfde stijl; prompts in docs/beelden-gemini.md).
  barSour: ['bar-sour.jpg', 'center 50%'],
  barBatch: ['bar-batch.jpg', 'center 45%'],
  barMep: ['bar-mep.jpg', 'center 55%'],
  barNegroni: ['bar-negroni.jpg', 'center 50%'],
  barCoupes: ['bar-coupes.jpg', 'center 55%'],
  mepPass: ['mep-pass.jpg', 'center 55%'],
  // Patisserie, catering en barista (2026-11-20).
  patisserieHero: ['patisserie-hero.jpg', 'center 55%'],
  // IJsmakers (2026-12-06, Gemini; prompts 20–22 in docs/beelden-gemini.md).
  ijsHero: ['ijs-hero.jpg', 'center 50%'],
  ijsVitrine: ['ijs-vitrine.jpg', 'center 60%'],
  ijsMix: ['ijs-mix.jpg', 'center 55%'],
  patisserieBlog: ['patisserie-blog.jpg', 'center 55%'],
  patisserieWeegschaal: ['patisserie-weegschaal.jpg', 'center 55%'],
  patisserieViennoiserie: ['patisserie-viennoiserie.jpg', 'center 60%'],
  cateringHero: ['catering-hero.jpg', 'center 50%'],
  cateringBuffet: ['catering-buffet.jpg', 'center 60%'],
  cateringPass: ['catering-pass.jpg', 'center 45%'],
  cateringBlog: ['catering-blog.jpg', 'center 55%'],
  baristaHero: ['barista-hero.jpg', 'center 50%'],
  baristaSiropen: ['barista-siropen.jpg', 'center 55%'],
  // Ronde A: een eigen foto per functie- en voor-wiepagina (2026-11-22, docs/beelden-gemini-2.md).
  pageDigitaliseren: ['page-digitaliseren.jpg', 'center 55%'],
  pageOrganiseren: ['page-organiseren.jpg', 'center 50%'],
  pageDatabase: ['page-database.jpg', 'center 55%'],
  pageDelen: ['page-delen.jpg', 'center 45%'],
  pageOpschalen: ['page-opschalen.jpg', 'center 55%'],
  pagePrinten: ['page-printen.jpg', 'center 40%'],
  pageAllergenen: ['page-allergenen.jpg', 'center 55%'],
  pageInladen: ['page-inladen.jpg', 'center 50%'],
  pageKoks: ['page-koks.jpg', 'center 60%'],
  pageBrigade: ['page-brigade.jpg', 'center 50%'],
  pageApp: ['page-app.jpg', 'center 50%'],
  pageFoodcost: ['page-foodcost.jpg', 'center 45%'],
  pageBinnenkort: ['page-binnenkort.jpg', 'center 55%'],
  pageOver: ['page-over.jpg', 'center 55%'],
  pagePro: ['page-pro.jpg', 'center 55%'],
  pageCommunity: ['page-community.jpg', 'center 50%'],
  pageContact: ['page-contact.jpg', 'center 60%'],
  pageFaq: ['page-faq.jpg', 'center 40%'],
  // Ronde B: een eigen foto per hoofdstuk van de handleiding (GUIDE_PHOTO).
  gidsStart: ['gids-start.jpg', 'center 55%'],
  gidsImporteren: ['gids-importeren.jpg', 'center 55%'],
  gidsBewerken: ['gids-bewerken.jpg', 'center 55%'],
  gidsOrdenen: ['gids-ordenen.jpg', 'center 50%'],
  gidsOmrekenen: ['gids-omrekenen.jpg', 'center 60%'],
  gidsPrinten: ['gids-printen.jpg', 'center 45%'],
  gidsDelen: ['gids-delen.jpg', 'center 45%'],
  gidsAccount: ['gids-account.jpg', 'center 55%'],
  pageIngredientenlijst: ['page-ingredientenlijst.jpg', 'center 55%'],
  gidsHoofd: ['gids-hoofd.jpg', '75% 55%'],
  // Ronde C: een eigen foto per blog (BLOG_PHOTO).
  blogAiHoreca: ['blog-ai-horeca.jpg', '75% 55%'],
  blogAiNietVerzinnen: ['blog-ai-niet-verzinnen.jpg', '75% 55%'],
  blogAllergenen: ['blog-allergenen.jpg', '75% 55%'],
  blogFoodcostBerekenen: ['blog-foodcost-berekenen.jpg', '75% 55%'],
  blogFoodcostCalculator: ['blog-foodcost-calculator.jpg', '75% 55%'],
  blogGedeeldReceptenboek: ['blog-gedeeld-receptenboek.jpg', '75% 55%'],
  blogKeukenteams: ['blog-keukenteams.jpg', '75% 55%'],
  blogHorecaCijfers: ['blog-horeca-cijfers.jpg', '75% 55%'],
  blogKerntemperaturen: ['blog-kerntemperaturen.jpg', '75% 55%'],
  blogKostenMarges: ['blog-kosten-marges.jpg', '75% 55%'],
  blogNieuweKok: ['blog-nieuwe-kok.jpg', '75% 55%'],
  blogKladjes: ['blog-kladjes.jpg', '75% 55%'],
  blogReceptbeheer: ['blog-receptbeheer.jpg', '75% 55%'],
  blogAppKiezen: ['blog-app-kiezen.jpg', '75% 55%'],
  blogReceptenDelen: ['blog-recepten-delen.jpg', '75% 55%'],
  blogOpschalen: ['blog-opschalen.jpg', '75% 55%'],
  blogOrganiseren: ['blog-organiseren.jpg', '75% 55%'],
  blogZonderWifi: ['blog-zonder-wifi.jpg', '75% 55%'],
  blogEigenLogo: ['blog-eigen-logo.jpg', '75% 55%'],
  blogDatabase: ['blog-database.jpg', '75% 55%'],
  blogLatenOverzetten: ['blog-laten-overzetten.jpg', '75% 55%'],
  blogMappenIndelen: ['blog-mappen-indelen.jpg', '75% 55%'],
  blogRoadmap: ['blog-roadmap.jpg', '75% 55%'],
  blogOrdenenMetAi: ['blog-ordenen-met-ai.jpg', '75% 55%'],
  blogVergelijken: ['blog-vergelijken.jpg', '75% 55%'],
  blogStandaardrecepturen: ['blog-standaardrecepturen.jpg', '75% 55%'],
  blogSousVide: ['blog-sous-vide.jpg', '75% 55%'],
  blogVanWord: ['blog-van-word.jpg', '75% 55%'],
  blogRondleiding: ['page-app.jpg', '75% 55%'],
  gidsTips: ['gids-tips.jpg', '75% 55%']
};
// Eigen foto per blog (Nederlands adres zonder blog/); anders `photo` in de blogdefinitie of de vaste rij.
const BLOG_PHOTO = {
  'ai-in-de-horeca': 'blogAiHoreca',
  'ai-mag-je-recept-niet-verzinnen': 'blogAiNietVerzinnen',
  'allergenen-in-savour': 'blogAllergenen',
  'foodcost-berekenen': 'blogFoodcostBerekenen',
  'foodcost-calculator': 'blogFoodcostCalculator',
  'gedeeld-receptenboek-keukenteam': 'blogGedeeldReceptenboek',
  'gedeelde-mappen-uitgelegd': 'blogKeukenteams',
  'horeca-in-cijfers': 'blogHorecaCijfers',
  'kerntemperaturen-vlees-vis-schaaldieren': 'blogKerntemperaturen',
  'kosten-en-marges-restaurant': 'blogKostenMarges',
  'nieuwe-kok-inwerken': 'blogNieuweKok',
  'oude-kladjes-digitaliseren': 'blogKladjes',
  'receptbeheer-in-de-horeca': 'blogReceptbeheer',
  'recepten-app-kiezen-restaurant': 'blogAppKiezen',
  'recepten-delen-met-je-team': 'blogReceptenDelen',
  'recepten-opschalen-zonder-fouten': 'blogOpschalen',
  'recepten-organiseren-in-de-keuken': 'blogOrganiseren',
  'recepten-zonder-wifi': 'blogZonderWifi',
  'receptenboek-met-eigen-logo': 'blogEigenLogo',
  'receptendatabase-in-de-cloud': 'blogDatabase',
  'receptenmap-laten-overzetten': 'blogLatenOverzetten',
  'receptenmappen-indelen-voorbeelden': 'blogMappenIndelen',
  roadmap: 'blogRoadmap',
  'rommelige-receptenmap-ordenen': 'blogOrdenenMetAi',
  'savour-paprika-meez-galley-vergelijken': 'blogVergelijken',
  'standaardrecepturen-in-de-keuken': 'blogStandaardrecepturen',
  'sous-vide-temperaturen-en-tijden': 'blogSousVide',
  'van-word-naar-receptenboek': 'blogVanWord'
};
// Foto per hoofdstuk van de handleiding (id uit tools/handleiding/*.mjs); zonder eigen foto de vaste rij.
const GUIDE_PHOTO = {
  'aan-de-slag': 'gidsStart',
  importeren: 'gidsImporteren',
  recepten: 'gidsBewerken',
  ordenen: 'gidsOrdenen',
  keuken: 'gidsOmrekenen',
  printen: 'gidsPrinten',
  samenwerken: 'gidsDelen',
  account: 'gidsAccount',
  'mep-lijsten': 'mepPass',
  overstappen: 'blogLatenOverzetten',
  tips: 'gidsTips',
  hulp: 'pageFaq'
};
// De ingrediëntenlijst met de allergenen per taal (tools/build-ingredientenlijst.mjs): { code: [extra, nl, en, de, es, fr] }.
const INGREDIENT_LIST = JSON.parse(fs.readFileSync(new URL('assets/data/ingredientenlijst.json', ROOT), 'utf8'));
const PAGE_PHOTO = {
  'recepten-digitaliseren': 'pageDigitaliseren',
  'recepten-organiseren': 'pageOrganiseren',
  'recepten-database': 'pageDatabase',
  'recepten-laten-inladen': 'pageInladen',
  'recepten-delen': 'pageDelen',
  'recepten-opschalen': 'pageOpschalen',
  'recepten-printen': 'pagePrinten',
  'allergenen-per-recept': 'pageAllergenen',
  'mep-lijsten': 'mepPass',
  'voor-bartenders': 'barSour',
  'voor-patissiers-en-banketbakkers': 'patisserieHero',
  'voor-cateraars': 'cateringHero',
  'voor-ijsmakers': 'ijsHero',
  binnenkort: 'pageBinnenkort',
  'voor-koks': 'pageKoks',
  'voor-keukenbrigades': 'pageBrigade',
  'alternatief-voor-paprika': 'blogVergelijken',
  'over-savour': 'pageOver',
  blog: 'blogKladjes',
  'app-downloaden': 'pageApp',
  'savour-pro': 'pagePro',
  'veelgestelde-vragen': 'pageFaq',
  gids: 'bloemenveld',
  contact: 'pageContact'
};
const blogPhoto = (p, n) =>
  p.photo || BLOG_PHOTO[p.nl.slug.replace(/^blog\//, '')] || BLOG_PHOTOS[n % BLOG_PHOTOS.length];
const BLOG_PHOTOS = ['wortels', 'uien', 'keuken', 'eend', 'brigade', 'hout'];
// Coverafbeelding per blogartikel en taal (tools/blog-afbeeldingen.py): titel, onderwerp en het Savour-logo onderin.
// In het blogoverzicht en als deelafbeelding, niet bovenaan het artikel zelf. Zonder bestand: geen cover.
const coverFile = (p, lang) => {
  const file = `assets/blog/covers/${p.nl.slug.split('/').pop()}-${lang}.jpg`;
  const f = new URL(file, ROOT);
  return fs.existsSync(f) ? `/${file}?v=${fs.statSync(f).size}` : '';
};
// Kaart voor de blogbibliotheek (ook uit tools/blog-afbeeldingen.py): korte kop links, foto in een gouden kader rechts.
const cardFile = (p, lang) => {
  const file = `assets/blog/kaarten/${p.nl.slug.split('/').pop()}-${lang}.jpg`;
  const f = new URL(file, ROOT);
  return fs.existsSync(f) ? `/${file}?v=${fs.statSync(f).size}` : '';
};
const photoFile = key => {
  const [file] = PHOTOS[key];
  return `/assets/keuken/${file}?v=${fs.statSync(new URL(`assets/keuken/${file}`, ROOT)).size}`;
};
// Functie- en voor-wiepagina's (tools/site-feature-rich.mjs): drie voordelen onder de kop, afwisselend tekst en
// een scherm uit de app, en vragen onderaan.
const FAQ_TITLE = {
  nl: 'Veelgestelde vragen',
  en: 'Frequently asked questions',
  de: 'Häufige Fragen',
  es: 'Preguntas frecuentes',
  fr: 'Questions fréquentes'
};
const featureRich = (id, lang) => {
  const r = FEATURE_RICH[id]?.[lang] || PAGE_RICH[id]?.[lang];
  return r ? richMap(r, lang) : null;
};
// Donkere strook met echte cijfers (Prijzen, Over ons).
const featureFacts = (id, lang) => {
  const r = featureRich(id, lang);
  return r?.facts
    ? `<section class="feat-facts"><div class="site-wrap"><dl>${r.facts.map(([n, d]) => `<div class="reveal"><dt>${esc(n)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div></section>`
    : '';
};
const featureBand = (id, lang) => {
  const r = featureRich(id, lang);
  return r?.benefits
    ? `<section class="feat-band"><div class="site-wrap"><ul>${r.benefits.map(([h, d]) => `<li class="reveal"><b>${esc(h)}</b><span>${esc(d)}</span></li>`).join('')}</ul></div></section>`
    : '';
};
const featureShow = (id, lang) => {
  const r = featureRich(id, lang);
  return r?.showcase
    ? `<section class="feat-show"><div class="site-wrap">${r.showcase
        .map(
          (x, i) =>
            `<div class="feat-row${i % 2 ? ' flip' : ''} reveal"><div><h2>${esc(x.title)}</h2><p>${proseText(x.text)}</p></div><figure><img src="${assetV(x.shot)}" alt="${esc(x.alt)}" loading="lazy"></figure></div>`
        )
        .join('')}</div></section>`
    : '';
};
const featureFaq = (id, lang) => {
  const r = featureRich(id, lang);
  return r?.faq
    ? `<section class="site-section tint"><div class="site-wrap site-two"><h2 class="reveal">${esc(FAQ_TITLE[lang])}</h2><div class="site-faq">${r.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${proseText(a)}</p></details>`).join('')}</div></div></section>`
    : '';
};
// Versienummer (bestandsgrootte) achter een eigen afbeelding: na een nieuwe versie laadt de browser die meteen.
const assetV = src => {
  if (!String(src).startsWith('/assets/') || String(src).includes('?')) return src;
  const f = new URL(src.slice(1), ROOT);
  return fs.existsSync(f) ? `${src}?v=${fs.statSync(f).size}` : src;
};
// Het keurmerk zit in elke eigen foto (tools/keurmerk.mjs). Waar de site een foto bijsnijdt (bovenaan een pagina en
// de duo's), valt de hoek weg; daar staat hetzelfde keurmerkje als laag op de foto.
const PHOTO_MARK = '<span class="photo-mark" aria-hidden="true" translate="no">SAVOUR</span>';
const pageTop = (crumbHtml, h1, lead, photo, wide = false) => {
  const p = photo && PHOTOS[photo];
  const style = p
    ? ` style="--page-photo:url('${photoFile(photo)}');--page-photo-pos:${p[1]}${p[2] ? `;--page-photo-size:${p[2]};--page-photo-pos-wide:${p[3]}` : ''}"`
    : '';
  return `<section class="site-page-head${p ? ' has-photo' : ''}"${style}><div class="site-wrap${wide ? '' : ' site-narrow'}">${crumbHtml}<h1>${esc(h1)}</h1>${lead ? `<p class="site-lead">${proseText(lead)}</p>` : ''}</div>${p ? PHOTO_MARK : ''}</section>`;
};
// Twee staande foto's naast elkaar midden in de tekst (Voor wie-pagina's).
const photoDuo = (lang, a, b) =>
  `<figure class="site-photo-duo reveal">${[a, b].map(k => `<span class="photo-mark-wrap"><img src="${photoFile(k)}" alt="${esc(PHOTO_ALT[k]?.[lang] || PHOTO_ALT[k]?.en || '')}" loading="lazy" style="object-position:${PHOTOS[k][1]}">${PHOTO_MARK}</span>`).join('')}</figure>`;
// Een sectie is [kop, tekst] met eventueel als derde deel een opsomming (lijst met teksten) of een tabel
// ({ head: [...], rows: [[...]] }). Tekst mag alinea's (witregel) en links ([tekst](https://… of /pad)) bevatten.
const proseText = s =>
  esc(s)
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g, (_, label, to) =>
      /^https?:/.test(to) ? `<a href="${to}" rel="noopener">${label}</a>` : `<a href="${to}">${label}</a>`
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
// Uitgebreide artikelen kunnen na de tekst ook blokken hebben die iets toevoegen (nooit alleen opvulling):
//   { tip: [kop, tekst] }   een tip uit de keuken          { warn: [kop, tekst] }  iets om op te letten
//   { quote: tekst }        de kernzin van het artikel     { shot: pad, alt, caption }  een echt scherm uit de app
const BOX_ICON = {
  tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.01"/>'
};
const postBlock = x => {
  for (const kind of ['tip', 'warn'])
    if (x[kind])
      return `<aside class="post-box${kind === 'warn' ? ' note' : ''}"><svg viewBox="0 0 24 24" aria-hidden="true">${BOX_ICON[kind]}</svg><div><b>${esc(x[kind][0])}</b><p>${proseText(x[kind][1])}</p></div></aside>`;
  if (x.quote) return `<p class="post-quote reveal">${esc(x.quote)}</p>`;
  if (x.shot)
    return `<figure class="post-shot${x.wide ? ' wide' : ''} reveal">${x.zoom ? `<a href="${assetV(x.shot)}" target="_blank" rel="noopener" class="post-zoom">` : ''}<img src="${assetV(x.shot)}" alt="${esc(x.alt)}" loading="lazy">${x.zoom ? '</a>' : ''}<figcaption>${esc(x.caption)}</figcaption></figure>`;
  // Twee beelden naast elkaar: { duo: [[pad, alt], [pad, alt]], caption }
  if (x.duo)
    return `<figure class="post-duo reveal"><div>${x.duo.map(([src, alt]) => `<img src="${assetV(src)}" alt="${esc(alt)}" loading="lazy">`).join('')}</div><figcaption>${esc(x.caption)}</figcaption></figure>`;
  // Stappen: { steps: [[kop, tekst], ...] }
  if (x.steps)
    return `<ol class="post-steps">${x.steps.map(([h, d]) => `<li><b>${esc(h)}</b><span>${proseText(d)}</span></li>`).join('')}</ol>`;
  // Checklist: { check: [tekst, ...], title }
  if (x.check)
    return `<div class="post-check">${x.title ? `<b>${esc(x.title)}</b>` : ''}<ul>${x.check.map(li => `<li>${proseText(li)}</li>`).join('')}</ul></div>`;
  // Twee kanten naast elkaar: { compare: [[kop, [punten]], [kop, [punten]]] }
  if (x.compare)
    return `<div class="post-compare">${x.compare.map(([h, items], i) => `<div class="${i ? 'is-good' : ''}"><b>${esc(h)}</b><ul>${items.map(li => `<li>${proseText(li)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  // Eén getal dat het verhaal draagt: { fact: [getal, uitleg] }
  if (x.fact)
    return `<p class="post-fact reveal"><strong>${esc(x.fact[0])}</strong><span>${proseText(x.fact[1])}</span></p>`;
  // Voorbeeld zoals het in een recept staat: { example: [kop, [regels]] }
  if (x.example)
    return `<div class="post-example"><b>${esc(x.example[0])}</b><div translate="no">${x.example[1].map(l => `<p>${proseText(l)}</p>`).join('')}</div></div>`;
  // Vragen en antwoorden: { faq: [[vraag, antwoord], ...] }
  if (x.faq)
    return `<div class="site-faq post-faq">${x.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${proseText(a)}</p></details>`).join('')}</div>`;
  // Rondleiding op naam van je zaak: { tour: { path, label, placeholder, button, note } }. Een gewoon formulier dat de
  // rondleiding opent met ?voor=…; rondleiding/speler.js toont de naam alleen als tekst.
  if (x.tour)
    return `<form class="post-tour" action="${x.tour.path}" method="get"><label><span>${esc(x.tour.label)}</span><input type="text" name="voor" maxlength="60" autocomplete="organization" placeholder="${esc(x.tour.placeholder)}"></label><button class="site-btn solid" type="submit">${esc(x.tour.button)}</button><small>${esc(x.tour.note)}</small></form>`;
  // Verwijzing naar een pagina of artikel: { see: [kop, pad, tekst] }
  if (x.see)
    return `<a class="post-see" href="${x.see[1]}"><b>${esc(x.see[0])}</b><span>${esc(x.see[2])}</span><i aria-hidden="true">→</i></a>`;
  return null;
};
const sectionExtra = x =>
  typeof x === 'string'
    ? `<p>${proseText(x)}</p>`
    : !x || typeof x !== 'object'
      ? ''
      : !Array.isArray(x) && postBlock(x) != null
        ? postBlock(x)
        : Array.isArray(x)
          ? `<ul>${x.map(li => `<li>${proseText(li)}</li>`).join('')}</ul>`
          : `<div class="site-table-wrap"><table class="site-table"><thead><tr>${x.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${x.rows
              .map(
                r =>
                  `<tr>${r
                    .map((c, i) =>
                      i
                        ? `<td data-label="${esc(x.head[i] || '')}">${/\]\(|\*\*/.test(c) ? `<span>${proseText(c)}</span>` : proseText(c)}</td>`
                        : `<th scope="row">${proseText(c)}</th>`
                    )
                    .join('')}</tr>`
              )
              .join('')}</tbody></table></div>${x.note ? `<p class="site-table-note">${proseText(x.note)}</p>` : ''}`;
const sectionsHtml = sections =>
  sections
    .map(
      ([t, d, ...extra]) =>
        `<h2 class="reveal">${esc(t)}</h2>${String(d)
          .split('\n\n')
          .map(p => `<p>${proseText(p)}</p>`)
          .join('')}${extra.map(sectionExtra).join('')}`
    )
    .join('');

for (const lang of LANGS) {
  const u = UI[lang];
  // Functies
  for (const f of FEATURES) {
    const t = f[lang];
    // Ook interessant: de drie functies die na deze komen, zodat niet elke pagina dezelfde drie toont.
    const live = FEATURES.filter(x => !x.soon);
    const at = live.indexOf(f);
    const others = [1, 2, 3].map(n => live[(at + n + live.length) % live.length]).filter(x => x !== f);
    page({
      lang,
      slugs: slugsOf(f),
      title: t.title,
      desc: t.desc,
      crumbs: [[u.features], [t.menu]],
      body: c =>
        pageTop(c, t.h1, t.lead, PAGE_PHOTO[f.nl.slug]) +
        featureBand(f.id, lang) +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${t.kladje ? `<div class="site-figure">${kladje(lang)}</div>` : ''}${sectionsHtml(t.sections)}${f.service ? serviceBlock(lang) : ''}${
          f.soon
            ? `<p class="site-note">${SOON_MAIL[lang]} <a href="mailto:contact@savour.page">contact@savour.page</a>.</p>`
            : ''
        }</div></article>${featureShow(f.id, lang)}${featureFaq(f.id, lang)}
<section class="site-related"><div class="site-wrap site-narrow"><h2>${u.related}</h2>${rows(others.slice(0, 3), lang)}</div></section>${blogRelated(f.id, lang)}`
    });
  }
  // Aanleverpagina van de import service (alleen via een persoonlijke link)
  {
    const d = DELIVER[lang];
    page({
      lang,
      hidden: true,
      slugs: Object.fromEntries(LANGS.map(l => [l, DELIVER[l].slug])),
      title: d.title,
      desc: d.lead,
      body: c =>
        pageTop(c, d.h1, d.lead, PAGE_PHOTO[SERVICE.nl.feature.slug]) +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${deliverBody(lang)}</div></article>`
    });
  }
  // Voor wie
  for (const a of AUDIENCES) {
    const t = a[lang];
    page({
      lang,
      slugs: slugsOf(a),
      title: t.title,
      desc: t.desc,
      crumbs: [[u.audience], [t.menu]],
      body: c =>
        pageTop(c, t.h1, t.lead, PAGE_PHOTO[a.nl.slug]) +
        featureBand(a.id, lang) +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${sectionsHtml(t.sections.slice(0, 2))}${photoDuo(lang, ...(AUDIENCE_DUO[a.id] || ['wortels', 'eend']))}${sectionsHtml([...t.sections.slice(2), ...(AUDIENCE_JARGON[a.id]?.[lang] ? [AUDIENCE_JARGON[a.id][lang]] : [])])}${a.id === 'bar' ? photoDuo(lang, 'baristaHero', 'baristaSiropen') : ''}</div></article>${featureShow(a.id, lang)}${featureFaq(a.id, lang)}
<section class="site-related"><div class="site-wrap site-narrow"><h2>${u.features}</h2>${rows(
          FEATURES.filter(x => (AUDIENCE_FEATURES[a.id] || []).includes(x.id)),
          lang
        )}</div></section>${blogRelated(a.id, lang)}`
    });
  }
  // Alternatief voor Paprika (tools/site-paprika.mjs): uitleg, vergelijkingstabel en vragen (ook als FAQPage). Alleen tot
  // het blog live is (PAPRIKA_MOVED).
  if (!PAPRIKA_MOVED.length) {
    const t = PAPRIKA_PAGE[lang];
    page({
      lang,
      slugs: slugsOf(PAPRIKA_PAGE),
      title: t.title,
      desc: t.desc,
      crumbs: [[t.crumb]],
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: t.faq.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }
          }))
        }
      ],
      body: c =>
        pageTop(c, t.h1, t.lead, PAGE_PHOTO[PAPRIKA_PAGE.nl.slug]) +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${sectionsHtml(t.sections)}</div></article>` +
        `<section class="site-section tint"><div class="site-wrap site-two"><h2 class="reveal">${esc(FAQ_TITLE[lang])}</h2><div class="site-faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${proseText(a)}</p></details>`).join('')}</div></div></section>`
    });
  }
  // Rezepturverwaltung (tools/site-rezeptur.mjs): alleen in het Duits, met schermen en vragen (ook als FAQPage).
  if (REZEPTUR_PAGE[lang]) {
    const t = richMap(REZEPTUR_PAGE[lang], lang);
    page({
      lang,
      slugs: { [lang]: t.slug },
      title: t.title,
      desc: t.desc,
      crumbs: [[t.crumb]],
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: t.faq.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }
          }))
        }
      ],
      body: c =>
        pageTop(c, t.h1, t.lead, 'pageDatabase') +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${sectionsHtml(t.sections)}</div></article>` +
        `<section class="feat-show"><div class="site-wrap">${t.showcase
          .map(
            (x, i) =>
              `<div class="feat-row${i % 2 ? ' flip' : ''} reveal"><div><h2>${esc(x.title)}</h2><p>${proseText(x.text)}</p></div><figure><img src="${assetV(x.shot)}" alt="${esc(x.alt)}" loading="lazy"></figure></div>`
          )
          .join('')}</div></section>` +
        `<section class="site-section tint"><div class="site-wrap site-two"><h2 class="reveal">${esc(FAQ_TITLE[lang])}</h2><div class="site-faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${proseText(a)}</p></details>`).join('')}</div></div></section>`
    });
  }
  // Gratis gereedschap (tools/site-gereedschap.mjs): het gereedschap bovenaan, daaronder korte uitleg en vragen.
  for (const x of TOOLS) {
    const t = x[lang];
    const scale = FEATURES.find(f => f.id === 'scale');
    const sections = JSON.parse(JSON.stringify(t.sections).replaceAll('(@scale)', `(${href(scale[lang].slug)})`));
    const other = TOOLS.filter(y => y !== x);
    page({
      lang,
      slugs: slugsOf(x),
      title: t.title,
      desc: t.desc,
      crumbs: [[t.menu]],
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: t.h1,
          description: t.desc,
          url: url(t.slug),
          inLanguage: lang,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          publisher: ORG
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: t.faq.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }
          }))
        }
      ],
      body: c =>
        pageTop(c, t.h1, t.lead, x.photo) +
        `<section class="tool-wrap"><div class="site-wrap"><div class="${x.box}"><noscript><p>${esc(t.noscript)}</p></noscript></div></div></section>` +
        `<article class="site-article tool-text"><div class="site-wrap site-narrow site-prose">${sectionsHtml(sections)}</div></article>` +
        `<section class="site-section tint"><div class="site-wrap site-two"><h2 class="reveal">${esc(FAQ_TITLE[lang])}</h2><div class="site-faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${proseText(a)}</p></details>`).join('')}</div></div></section>` +
        `<section class="site-related"><div class="site-wrap site-narrow"><h2>${TOOLS_TITLE[lang]}</h2><ul class="site-rows">${other.map(y => handyRow(y[lang].slug, y[lang].menu, y[lang].short)).join('')}${handyRow(...ALLERGEN_LIST[lang])}</ul></div></section>`
    });
  }
  // Over ons
  {
    const s = STORY[lang];
    page({
      lang,
      slugs: slugsOf(STORY),
      title: s.title,
      desc: s.desc,
      crumbs: [[u.about]],
      body: c =>
        pageTop(c, s.h1, s.lead, PAGE_PHOTO[STORY.nl.slug]) +
        featureFacts('about', lang) +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${aboutChapters(s, lang)}<figure class="post-shot"><img src="${assetV(shareImage(lang, true))}" alt="${esc(SHARE_ALT[lang])}" width="1200" height="1200" loading="lazy"><figcaption>${esc(SHARE_ALT[lang])}</figcaption></figure></div></article>${featureFaq('about', lang)}
<section class="site-section tint"><div class="site-wrap"><h2 class="reveal">${esc(s.valuesTitle)}</h2><div class="site-values">${s.values.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>`
    });
  }
  // Blog: overzicht over meerdere bladzijden (BLOG_PER_PAGE artikelen, nieuwste eerst) en de artikelen.
  // Bladzijde 1 is /blog, daarna /blog/pagina-2 enz.: één deel achter /blog, dus de rewrite voor artikelen geldt ook.
  const pages = Math.ceil(POSTS.length / BLOG_PER_PAGE);
  const pageSlugs = i =>
    i ? Object.fromEntries(LANGS.map(l => [l, `${blogSlug[l]}/${BLOG_PAGE_WORD[l]}-${i + 1}`])) : blogSlug;
  for (let i = 0; i < pages; i++) {
    const list = POSTS.slice(i * BLOG_PER_PAGE, (i + 1) * BLOG_PER_PAGE);
    const pageLink = j => href(pageSlugs(j)[lang]);
    const pager =
      pages > 1
        ? `<nav class="site-pager" aria-label="${esc(BLOG_PAGER[lang].label)}">${i ? `<a class="site-pager-step" href="${pageLink(i - 1)}" rel="prev">← ${esc(BLOG_PAGER[lang].newer)}</a>` : '<span></span>'}<span class="site-pager-pages">${Array.from(
            { length: pages },
            (_, j) => (j === i ? `<span aria-current="page">${j + 1}</span>` : `<a href="${pageLink(j)}">${j + 1}</a>`)
          ).join(
            ''
          )}</span>${i < pages - 1 ? `<a class="site-pager-step" href="${pageLink(i + 1)}" rel="next">${esc(BLOG_PAGER[lang].older)} →</a>` : '<span></span>'}</nav>`
        : '';
    const name = i ? `${u.blog} · ${BLOG_PAGER[lang].page} ${i + 1}` : u.blog;
    page({
      lang,
      slugs: pageSlugs(i),
      // Paginanummer vóór "— Savour": wordt de titel ingekort, dan valt Savour weg en niet het nummer.
      title: i
        ? BLOG_TITLE[lang].replace(/(\s+[—–]\s+Savour)?$/, m => ` · ${BLOG_PAGER[lang].page} ${i + 1}${m}`)
        : BLOG_TITLE[lang],
      // Vervolgpagina's een eigen beschrijving (zoekmachines melden anders dubbele beschrijvingen).
      desc: i ? `${BLOG_PAGER[lang].page} ${i + 1}: ${u.blogLead}` : u.blogLead,
      crumbs: i ? [[u.blog, href(blogSlug[lang])], [`${BLOG_PAGER[lang].page} ${i + 1}`]] : [[u.blog]],
      body: c =>
        pageTop(c, name, u.blogLead, PAGE_PHOTO.blog) +
        // Blogbibliotheek als kaarten (naar voorbeeld van meez), drie naast elkaar: bovenaan de kaartafbeelding
        // (cardFile: korte kop en foto in een gouden kader), zonder die de sfeerfoto met keurmerk. Daaronder datum en
        // leestijd, titel en beschrijving. De hele kaart is de link; bij aanwijzen komt hij iets omhoog en zoomt het
        // beeld rustig in (zie .post-card in css/site.css).
        `<article class="site-article"><div class="site-wrap"><ul class="site-posts post-cards">${list
          .map(p => {
            const card = cardFile(p, lang);
            const key = blogPhoto(p, POSTS.indexOf(p));
            const ph = PHOTOS[key];
            const minutes = p[lang].sections ? ` · ${readMinutes(p[lang])} ${READ_TIME[lang]}` : '';
            const img = card
              ? `<img src="${card}" alt="" loading="lazy" width="720" height="450">`
              : ph
                ? `<img src="${photoFile(key)}" alt="" loading="lazy" style="object-position:${ph[1]}">${PHOTO_MARK}`
                : '';
            return `<li><a class="post-card" href="${href(p[lang].slug)}"><span class="post-card-photo${card ? ' is-card' : ''}">${img}</span><span class="post-card-body"><span class="post-card-meta">${postDate(p, lang)}${minutes}</span><h2>${esc(p[lang].title)}</h2><p>${esc(p[lang].desc)}</p><span class="post-card-more">${u.readArticle} →</span></span></a></li>`;
          })
          .join('')}</ul>${pager}</div></article>`
    });
  }
  for (const [n, p] of POSTS.entries()) {
    const t = p[lang];
    const date = new Date(p.date).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' });
    page({
      lang,
      slugs: slugsOf(p),
      title: `${t.title} | Savour`,
      desc: t.desc,
      crumbs: [[u.blog, href(blogSlug[lang])]],
      image: coverFile(p, lang),
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: t.h1,
          description: t.desc,
          datePublished: p.date,
          inLanguage: lang,
          image: SITE + (coverFile(p, lang) || photoFile(blogPhoto(p, n))).replace(/\?.*/, ''),
          author: { '@type': 'Person', name: BLOG_AUTHOR, url: url(STORY[lang].slug) },
          publisher: ORG,
          mainEntityOfPage: url(t.slug)
        },
        ...postFaqLd(t)
      ],
      body: c =>
        pageTop(c, t.h1, t.lead, blogPhoto(p, n), true) +
        `<article class="site-article"><div class="site-wrap site-prose post-body"><p class="site-meta">${date} · ${BY_AUTHOR[lang]} ${BLOG_AUTHOR}${p.rich ? ` · ${readMinutes(t)} ${READ_TIME[lang]}` : ''}</p>${t.brief ? `<p class="post-intro">${t.brief.map(b => proseText(b)).join(' ')}</p>` : ''}${sectionsHtml(t.sections)}<p><em>${proseText(t.outro)}</em></p>${p.rich ? moreReading(n, lang) : ''}</div></article>${postPages(p, lang)}`
    });
  }
  // Ingrediëntenlijst met allergenen (tools/site-blog-allergenen.mjs); js/site.js laadt en doorzoekt de lijst.
  {
    const t = LIST_PAGE[lang];
    const texts = {
      search: t.search,
      filter: t.filter,
      name: t.name,
      allergens: t.allergens,
      also: t.also,
      source: t.source,
      none: t.none,
      more: t.more,
      empty: t.empty,
      shown: t.shown('{n}', '{total}'),
      sourceNames: t.sourceNames,
      labels: Object.fromEntries(
        Object.entries(INGREDIENT_LIST.labels).map(([code, l]) => [code, [l[1 + LANGS.indexOf(lang)], l[0]]])
      )
    };
    page({
      lang,
      slugs: LIST_SLUGS,
      title: t.title,
      desc: t.desc,
      crumbs: [[t.h1]],
      body: c =>
        pageTop(c, t.h1, t.lead, 'pageIngredientenlijst') +
        `<article class="site-article"><div class="site-wrap site-narrow"><div class="ing-list" data-ingredient-list data-src="/assets/data/ingredientenlijst.json?v=${INGREDIENT_LIST.count}" data-texts="${esc(JSON.stringify(texts))}"><div class="ing-tools"><input type="search" class="ing-search" placeholder="${esc(t.search)}" aria-label="${esc(t.search)}"><select class="ing-filter" aria-label="${esc(t.filter)}"></select></div><p class="ing-count" aria-live="polite">${esc(t.count(INGREDIENT_LIST.count.toLocaleString(LOCALE[lang])))}</p><ul class="ing-rows"><li class="ing-empty">${esc(t.loading)}</li></ul><button type="button" class="site-btn ing-more" hidden>${esc(t.more)}</button></div><div class="site-prose">${sectionsHtml(t.sections)}</div></div></article>`
    });
  }
  // App downloaden (tools/site-app.mjs)
  {
    const t = APP_PAGE[lang];
    page({
      lang,
      slugs: slugsOf(APP_PAGE),
      title: t.title,
      desc: t.desc,
      crumbs: [[t.menu]],
      body: c =>
        pageTop(c, t.h1, t.lead, PAGE_PHOTO[slugsOf(APP_PAGE).nl]) +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${sectionsHtml(t.sections)}<p><a class="site-btn solid" href="${homePath(lang)}">${esc(t.open)}</a></p></div></article>`
    });
  }
  // Bestaande informatiepagina's (inhoud uit de app)
  for (const p of LEGACY) {
    // De oude Gids is in het Nederlands en Engels opgegaan in de handleiding (vercel.json stuurt /gids door).
    if (p.id === 'guide' && GUIDE_HOME[lang]) continue;
    // Titel, beschrijving en kop: NL en EN hier in LEGACY, DE en ES in tools/site-pages-*.mjs.
    const meta =
      lang === 'nl' || lang === 'en'
        ? {
            title: p.title[lang === 'nl' ? 0 : 1],
            desc: p.desc[lang === 'nl' ? 0 : 1],
            h1: p.h1?.[lang === 'nl' ? 0 : 1]
          }
        : PAGES[lang].legacy[p.id];
    let body = p.id === 'pro' ? proBody : copy[p.id] || '';
    if (p.id === 'contact') body = body.replace(CONTACT_FORM, '%%FORM%%');
    let h1 = meta.h1 || copy[p.id + 'Title'];
    let lead = copy[p.id + 'Lead'] || '';
    let note = copy[p.id + 'Note'] || '';
    if (lang !== 'nl') {
      const tr = translators[lang];
      body = tr.html(body);
      if (!meta.h1) h1 = tr.text(h1);
      lead = lead && tr.text(lead);
      note = note && tr.text(note);
    }
    body = body.replace('%%FORM%%', contactForm(lang));
    if (p.id === 'pro') body += serviceTeaser(lang);
    // Links naar voor-wiepagina's (in pro.js Nederlands) naar het adres in de taal van de pagina.
    body = body.replace(/href="\/(voor-[a-z-]+)"/g, (m, slug) => {
      const a = AUDIENCES.find(x => x.nl.slug === slug);
      return a?.[lang] ? `href="${href(a[lang].slug)}"` : m;
    });
    // Vragenpagina: ook de vragen over de import service (komen zo ook in het FAQPage-schema).
    if (p.id === 'faq')
      body += [...HOME[lang].faq.filter(([q]) => !SERVICE[lang].faqs.some(([sq]) => sq === q)), ...SERVICE[lang].faqs]
        .filter(([q]) => !body.includes(`<h2>${esc(q)}</h2>`))
        .map(
          ([q, a]) => `<h2>${esc(q)}</h2>
<p>${proseText(a)}</p>`
        )
        .join('');
    const schema = [];
    if (p.id === 'faq')
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [...body.matchAll(/<h2>([\s\S]*?)<\/h2>\s*<p>([\s\S]*?)<\/p>/g)].map(m => ({
          '@type': 'Question',
          name: m[1].replace(/<[^>]+>/g, ''),
          acceptedAnswer: { '@type': 'Answer', text: m[2].replace(/<[^>]+>/g, '') }
        }))
      });
    page({
      lang,
      slugs: slugsOf(p),
      title: meta.title,
      desc: meta.desc,
      schema,
      body: c =>
        pageTop(c, h1, lead, PAGE_PHOTO[p.nl]) +
        (p.id === 'pro' ? featureBand('pro', lang) + featureFacts('pro', lang) : '') +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose">${note ? `<p class="site-meta">${esc(note)}</p>` : ''}${body}</div></article>` +
        (p.id === 'pro' ? featureShow('pro', lang) : '')
    });
  }

  // ---- Handleiding en release notes (alleen NL en EN; alleen gelinkt vanuit de footer) ----
  if (GUIDE_HOME[lang]) {
    const gu = GUIDE_UI[lang];
    const home = GUIDE_HOME[lang];
    const pair = get => Object.fromEntries(Object.keys(GUIDE_HOME).map(l => [l, get(l)]));
    // Links in de tekst: [tekst](#pagina-id), [tekst](#pagina-id#kopje) of [tekst](/pad). Een onbekende pagina
    // laat de bouw stoppen, zodat er nooit een dode link in de handleiding staat.
    const anchorId = h =>
      h
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    // Elk onderwerp is een stuk van zijn hoofdstuk (id = pagina-id). Kopjes krijgen een id dat binnen het hoofdstuk
    // uniek is; kopjesIds onthoudt per onderwerp welk id bij welk kopje hoort.
    const chapterOf = new Map(GUIDE_CHAPTERS.flatMap(ch => ch.pages.map(g => [g.id, ch])));
    const headIds = new Map();
    for (const ch of GUIDE_CHAPTERS) {
      const used = new Set(ch.pages.map(g => g.id));
      for (const g of ch.pages) {
        const ids = new Map();
        for (const [h] of g[lang].sections) {
          let id = anchorId(h);
          for (let n = 2; used.has(id); n++) id = `${anchorId(h)}-${n}`;
          used.add(id);
          if (!ids.has(anchorId(h))) ids.set(anchorId(h), id);
        }
        headIds.set(g.id, ids);
      }
    }
    const chapterHref = (ch, l = lang) => href(ch.pages[0][l].slug);
    const guideHref = (g, anchor) => {
      const ch = chapterOf.get(g.id);
      if (anchor) return `${chapterHref(ch)}#${headIds.get(g.id).get(anchor) || anchor}`;
      return g === ch.pages[0] ? chapterHref(ch) : `${chapterHref(ch)}#${g.id}`;
    };
    const chapterName = (ch, l = lang) => (ch.own ? ch.pages[0][l].h1 : ch.group[l].name);
    const guideLink = target => {
      if (!target.startsWith('#')) return /^https?:/.test(target) ? target : localPath(target, lang);
      const [id, anchor] = target.slice(1).split('#');
      const to = GUIDE.find(g => g.id === id);
      if (!to) throw new Error(`Handleiding: onbekende link naar #${id}`);
      return guideHref(to, anchor);
    };
    const guideText = s =>
      esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, target) => {
        const to = guideLink(target);
        return /^https?:/.test(to) ? `<a href="${to}" rel="noopener">${label}</a>` : `<a href="${to}">${label}</a>`;
      });
    const guideSection = (g, [h, text, list]) =>
      `<h3 id="${headIds.get(g.id).get(anchorId(h)) || anchorId(h)}">${esc(h)}</h3>${String(text)
        .split('\n\n')
        .map(p => `<p>${guideText(p)}</p>`)
        .join('')}${list ? `<ul>${list.map(x => `<li>${guideText(x)}</li>`).join('')}</ul>` : ''}`;
    const chapterNav = current =>
      `<nav class="site-guide-toc" aria-label="${esc(gu.chapters)}"><h2>${esc(gu.chapters)}</h2><ol>${GUIDE_CHAPTERS.map(
        ch =>
          ch === current
            ? `<li aria-current="page"><b>${esc(chapterName(ch))}</b></li>`
            : `<li><a href="${chapterHref(ch)}">${esc(chapterName(ch))}</a></li>`
      ).join('')}</ol><a class="site-link" href="${href(home.slug)}">${esc(gu.allTopics)}</a></nav>`;
    page({
      lang,
      slugs: pair(l => GUIDE_HOME[l].slug),
      title: home.title,
      desc: home.desc,
      crumbs: [[home.h1]],
      body: c =>
        pageTop(c, home.h1, home.lead, 'gidsHoofd') +
        `<article class="site-article"><div class="site-wrap site-narrow site-prose site-guide-home"><nav class="site-guide-jump" aria-label="${esc(gu.chapters)}">${GUIDE_CHAPTERS.map(
          ch => `<a href="#${ch.id}">${esc(chapterName(ch))}</a>`
        ).join('')}</nav>${GUIDE_CHAPTERS.map(
          ch =>
            `<section class="site-guide-group" id="${ch.id}"><h2><a href="${chapterHref(ch)}">${esc(chapterName(ch))}</a></h2><p>${guideText(ch.own ? ch.pages[0][lang].lead : ch.group[lang].intro)}</p><ul class="site-guide-list">${ch.pages
              .map(g => `<li><a href="${guideHref(g)}">${esc(g[lang].menu)}</a><span>${esc(g[lang].lead)}</span></li>`)
              .join('')}</ul></section>`
        ).join(
          ''
        )}<section class="site-guide-group"><h2>${esc(RELEASES_PAGE[lang].h1)}</h2><p>${esc(RELEASES_PAGE[lang].lead)} <a href="${href(RELEASES_PAGE[lang].slug)}">${esc(gu.open)}</a></p></section></div></article>`
    });
    // Titel: "Recepten importeren | Handleiding Savour", met hetzelfde achtervoegsel als de onderwerpen.
    const suffix = GUIDE_SUFFIX[lang];
    for (const [n, ch] of GUIDE_CHAPTERS.entries()) {
      const first = ch.pages[0][lang];
      const name = chapterName(ch);
      const intro = (ch.own ? first.lead : ch.group[lang].intro).replace(
        /\]\((\/[^)]*)\)/g,
        (_, to) => `](${localPath(to, lang)})`
      );
      const prev = GUIDE_CHAPTERS[n - 1];
      const next = GUIDE_CHAPTERS[n + 1];
      // Wat voor elke app gelijk is (importeren, categorie), staat één keer vóór de apps.
      const shared = ch.pages.find(g => g.app)?.[lang].sections.filter(s => s[3] === 'shared') || [];
      const topic = g => {
        const t = g[lang];
        const own = t.sections.filter(s => s[3] !== 'shared');
        // Het eerste onderwerp van Overstappen is het hoofdstuk zelf: de kop en inleiding staan al bovenaan.
        const head = g === ch.pages[0] && ch.own ? '' : `<h2>${esc(t.h1)}</h2><p class="site-meta">${esc(t.lead)}</p>`;
        return `<section class="site-guide-topic" id="${g.id}">${head}${own.map(s => guideSection(g, s)).join('')}</section>`;
      };
      const firstApp = ch.pages.find(g => g.app);
      const sharedHtml = shared.length
        ? `<section class="site-guide-topic">${shared.map(s => guideSection(firstApp, s)).join('')}</section>`
        : '';
      const topics = ch.pages.map(g => (g === firstApp ? sharedHtml : '') + topic(g)).join('');
      const onPage =
        ch.pages.length > 1
          ? `<nav class="site-guide-onpage" aria-label="${esc(gu.onPage)}"><b>${esc(gu.onPage)}</b>${ch.pages
              .map(
                g =>
                  `<a href="${g === ch.pages[0] ? '#' + g.id : guideHref(g).replace(/^[^#]*/, '')}">${esc(g[lang].menu)}</a>`
              )
              .join('')}</nav>`
          : '';
      // Zie ook: onderwerpen uit andere hoofdstukken waar dit hoofdstuk naar verwijst.
      const relatedIds = [...new Set(ch.pages.flatMap(g => g.related || []))].filter(id => {
        if (!GUIDE.some(x => x.id === id)) throw new Error(`Handleiding: onbekende verwante pagina ${id}`);
        return chapterOf.get(id) !== ch;
      });
      const related = relatedIds.length
        ? `<aside class="site-guide-related"><h2>${esc(gu.related)}</h2><ul>${relatedIds
            .slice(0, 8)
            .map(id => {
              const to = GUIDE.find(x => x.id === id);
              return `<li><a href="${guideHref(to)}">${esc(to[lang].menu)}</a></li>`;
            })
            .join('')}</ul></aside>`
        : '';
      page({
        lang,
        slugs: pair(l => ch.pages[0][l].slug),
        title: ch.group[lang].title || `${name} | ${suffix}`,
        desc: first.desc,
        crumbs: [[home.h1, href(home.slug)], [name]],
        schema: [
          {
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: name,
            description: first.desc,
            inLanguage: lang,
            about: { '@id': SITE + '/#app' },
            author: ORG,
            publisher: ORG,
            mainEntityOfPage: url(first.slug)
          }
        ],
        body: c =>
          pageTop(c, name, intro, GUIDE_PHOTO[ch.id] || BLOG_PHOTOS[n % BLOG_PHOTOS.length]) +
          `<article class="site-article"><div class="site-wrap site-narrow site-prose">${onPage}${topics}${related}<nav class="site-guide-pager">${
            prev
              ? `<a href="${chapterHref(prev)}"><small>← ${esc(gu.prev)}</small>${esc(chapterName(prev))}</a>`
              : `<a href="${href(home.slug)}"><small>←</small>${esc(gu.overview)}</a>`
          }${next ? `<a class="next" href="${chapterHref(next)}"><small>${esc(gu.next)} →</small>${esc(chapterName(next))}</a>` : ''}</nav>${chapterNav(ch)}</div></article>`
      });
    }
    // Release notes over meerdere bladzijden, zoals het blog: RELEASES_PER_PAGE versies per bladzijde, nieuwste eerst.
    // Bladzijde 2 en verder: release-notes-pagina-2 (één deel, dus de gewone rewrite voor losse pagina's geldt).
    const rp = RELEASES_PAGE[lang];
    const rPages = Math.ceil(RELEASES.length / RELEASES_PER_PAGE);
    const rSlugs = i =>
      pair(l => (i ? `${RELEASES_PAGE[l].slug}-${BLOG_PAGE_WORD[l]}-${i + 1}` : RELEASES_PAGE[l].slug));
    for (let i = 0; i < rPages; i++) {
      const list = RELEASES.slice(i * RELEASES_PER_PAGE, (i + 1) * RELEASES_PER_PAGE);
      const pageLink = j => href(rSlugs(j)[lang]);
      const pager = `<nav class="site-pager" aria-label="${esc(rp.h1)}">${i ? `<a class="site-pager-step" href="${pageLink(i - 1)}" rel="prev">← ${esc(BLOG_PAGER[lang].newer)}</a>` : '<span></span>'}<span class="site-pager-pages">${Array.from(
        { length: rPages },
        (_, j) => (j === i ? `<span aria-current="page">${j + 1}</span>` : `<a href="${pageLink(j)}">${j + 1}</a>`)
      ).join(
        ''
      )}</span>${i < rPages - 1 ? `<a class="site-pager-step" href="${pageLink(i + 1)}" rel="next">${esc(BLOG_PAGER[lang].older)} →</a>` : '<span></span>'}</nav>`;
      page({
        lang,
        slugs: rSlugs(i),
        title: i ? `${rp.title} · ${BLOG_PAGER[lang].page} ${i + 1}` : rp.title,
        desc: i ? `${BLOG_PAGER[lang].page} ${i + 1}: ${rp.desc}` : rp.desc,
        crumbs: i ? [[rp.h1, href(rp.slug)], [`${BLOG_PAGER[lang].page} ${i + 1}`]] : [[rp.h1]],
        body: c =>
          pageTop(c, i ? `${rp.h1} · ${BLOG_PAGER[lang].page} ${i + 1}` : rp.h1, rp.lead, 'blogRoadmap') +
          `<article class="site-article"><div class="site-wrap site-narrow site-prose site-releases">${releaseList(list, lang, gu)}${rPages > 1 ? pager : ''}</div></article>`
      });
    }
  }
}
function releaseList(list, lang, gu) {
  return `${list
    .map(
      r =>
        `<section id="v${esc(r.version)}"><h2>${esc(gu.version)} ${esc(r.version)}</h2><p class="site-meta">${new Date(r.date).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' })}</p><ul>${r[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`
    )
    .join('')}`;
}

// ---- Doorverwijzingen voor de handleiding ----
// Elk onderwerp staat nu in zijn hoofdstuk. Het oude adres van een losse pagina stuurt (301) door naar dat stuk, en
// de oude map in site/ gaat weg. Handmatige doorverwijzingen in vercel.json blijven staan.
{
  const guideMoves = GUIDE_CHAPTERS.flatMap(ch =>
    ch.pages.slice(1).flatMap(g =>
      Object.keys(GUIDE_HOME).map(l => ({
        source: href(g[l].slug),
        destination: `${href(ch.pages[0][l].slug)}#${g.id}`,
        permanent: true
      }))
    )
  );
  const moves = [...guideMoves, ...PAPRIKA_MOVED];
  const file = new URL('vercel.json', ROOT);
  const config = JSON.parse(fs.readFileSync(file, 'utf8'));
  const sources = new Set(moves.map(m => m.source));
  // Een hoofdstuk dat nu een eigen pagina is (bijv. Mep-lijsten), mag niet meer doorsturen.
  const own = new Set(GUIDE_CHAPTERS.flatMap(ch => Object.keys(GUIDE_HOME).map(l => href(ch.pages[0][l].slug))));
  config.redirects = [...config.redirects.filter(r => !sources.has(r.source) && !own.has(r.source)), ...moves];
  fs.writeFileSync(file, JSON.stringify(config, null, 2) + '\n', 'utf8');
  for (const m of moves) fs.rmSync(new URL(`site${m.source}/`, ROOT), { recursive: true, force: true });
}

// ---- Startpagina per taal ----
// index.html (savour.page/) krijgt alleen de Nederlandse startpagina. Voor /en, /de en /es maken we een kopie van
// index.html met de startpagina, titel, beschrijving en vragen in die taal: site/index-en.html enz.
// vercel.json en local-server.mjs sturen /en, /de en /es daarheen. De app zelf is in alle kopieën gelijk.
const HOME_META = {
  en: {
    title: 'Savour — recipe management software for chefs and kitchens',
    desc: 'Organise all your recipes in one app: import from Word, PDF and handwritten notes, share with your kitchen team and print whole folders. Free to try.',
    ogTitle: 'Savour — recipe management for professional kitchens',
    ogDesc:
      'From scribbled note to a recipe that works. Your whole recipe book in one place, on computer and phone, shared with your kitchen team.',
    locale: 'en_GB'
  },
  de: {
    title: 'Savour — Rezeptverwaltung Software für Gastronomie und Küche',
    desc: 'Rezeptverwaltung und Rezepturverwaltung für Gastronomie und Großküche: Rezepte und Rezepturen aus Word, PDF und Notizen importieren, teilen und drucken.',
    ogTitle: 'Savour — Rezeptverwaltung Software für Profiküchen',
    ogDesc:
      'Von der Notiz zum Rezept, das stimmt. Dein ganzes Rezeptbuch an einem Ort, auf Computer und Handy, geteilt mit deinem Küchenteam.',
    locale: 'de_DE'
  },
  es: {
    title: 'Savour — software de gestión de recetas para cocinas',
    desc: 'Organiza todas tus recetas en una app: importa de Word, PDF y notas a mano, compártelas con tu equipo de cocina e imprime carpetas enteras. Pruébalo gratis.',
    ogTitle: 'Savour — gestión de recetas para cocinas profesionales',
    ogDesc:
      'De la nota a una receta que funciona. Todo tu recetario en un solo sitio, en ordenador y móvil, compartido con tu equipo de cocina.',
    locale: 'es_ES'
  },
  fr: {
    title: 'Savour — logiciel de gestion de recettes pour chefs',
    desc: 'Organise toutes tes recettes dans une application : importe Word, PDF et notes manuscrites, partage-les avec ton équipe et imprime des dossiers entiers.',
    ogTitle: 'Savour — gestion des recettes pour cuisines professionnelles',
    ogDesc:
      'De la note griffonnée à la recette qui fonctionne. Tout ton livre de recettes au même endroit, sur ordinateur et téléphone, partagé avec ton équipe de cuisine.',
    locale: 'fr_FR'
  }
};
{
  const file = new URL('index.html', ROOT);
  let h = fs.readFileSync(file, 'utf8');
  const blockFor = lang =>
    `<!-- SITE:START (gemaakt door tools/build-seo.mjs, niet met de hand aanpassen) -->\n<div class="site" data-site-lang="${lang}" translate="no">${header(lang, null, true)}<main>${homeBody(lang, true)}</main>${footer(lang, null, true)}</div>\n<!-- SITE:END -->`;
  // De publieke schermen in de app (infopagina, gedeeld recept, map-uitnodiging) krijgen dezelfde kop en footer.
  // translate="no": die zijn al in de goede taal; de inhoud eronder vertaalt de app zelf.
  const withShells = (html, lang) =>
    html
      .replace(
        /<!-- SHELL-HEADER:START[^>]*-->[\s\S]*?<!-- SHELL-HEADER:END -->/g,
        () =>
          `<!-- SHELL-HEADER:START (tools/build-seo.mjs) -->${header(lang, null, true).replace('<header class="site-header"', '<header class="site-header" translate="no"')}<!-- SHELL-HEADER:END -->`
      )
      .replace(
        /<!-- SHELL-FOOTER:START[^>]*-->[\s\S]*?<!-- SHELL-FOOTER:END -->/g,
        () =>
          `<!-- SHELL-FOOTER:START (tools/build-seo.mjs) -->${footer(lang, null, true).replace('<footer class="site-foot"', '<footer class="site-foot" translate="no"')}<!-- SHELL-FOOTER:END -->`
      );
  // Vragen van de startpagina ook als FAQPage voor zoekmachines, in de taal van de pagina.
  const withFaq = (html, lang) =>
    html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, json) => {
      const list = JSON.parse(json);
      const faq = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: HOME_NEXT[lang].faq.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          // Links als [tekst](/pad) horen niet in het schema: alleen de tekst.
          acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }
        }))
      };
      const i = list.findIndex(x => x['@type'] === 'FAQPage');
      if (i >= 0) list[i] = faq;
      else list.push(faq);
      return `<script type="application/ld+json">${JSON.stringify(list)}</script>`;
    });
  if (h.includes('<!-- SITE:START')) h = h.replace(/<!-- SITE:START[\s\S]*?<!-- SITE:END -->/, () => blockFor('nl'));
  else {
    const open = '<div class="landing" id="landingView">';
    const a = h.indexOf(open) + open.length;
    const b = h.indexOf('</div>\n<div id="publicInfoShell"');
    if (a < open.length || b < 0) throw new Error('Startpagina niet gevonden in index.html');
    h = h.slice(0, a) + '\n' + blockFor('nl') + '\n' + h.slice(b);
  }
  h = withShells(h, 'nl');
  h = withFaq(h, 'nl');
  fs.writeFileSync(file, h, 'utf8');
  for (const lang of ['en', 'de', 'es', 'fr']) {
    const m = HOME_META[lang];
    const home = `${SITE}/${lang}`;
    const swap = (re, to) => {
      if (!re.test(x)) throw new Error(`index-${lang}: ${re} niet gevonden`);
      x = x.replace(re, () => to);
    };
    let x = withShells(
      h.replace(/<!-- SITE:START[\s\S]*?<!-- SITE:END -->/, () => blockFor(lang)),
      lang
    );
    swap(/<html lang="nl">/, `<html lang="${lang}">`);
    swap(/<title>[^<]*<\/title>/, `<title>${esc(fitTitle(m.title))}</title>`);
    swap(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(fitDesc(m.desc))}">`);
    swap(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${home}">`);
    swap(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(m.ogTitle)}">`);
    swap(
      /<meta property="og:image" content="[^"]*">/,
      `<meta property="og:image" content="${SITE + shareImage(lang)}">`
    );
    swap(
      /<meta property="og:image:alt" content="[^"]*">/,
      `<meta property="og:image:alt" content="${esc(SHARE_ALT[lang])}">`
    );
    swap(/"image":\[\{"@type":"ImageObject"[^\]]*\]/, `"image":${JSON.stringify(shareObjects(lang))}`);
    swap(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${esc(m.ogDesc)}">`
    );
    swap(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${home}">`);
    swap(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${m.locale}">`);
    // Schermafbeeldingen in schema.org (SoftwareApplication.screenshot) in de taal van deze startpagina.
    x = x.replace(/(\/assets\/app\/[a-z-]+)-nl\.jpg(?=")/g, `$1-${lang}.jpg`);
    x = withFaq(x, lang);
    // Ook de beschrijvingen in schema.org (Organization en SoftwareApplication) in de taal van deze startpagina;
    // anders stond er op de Franse startpagina een Nederlandse en een Engelse beschrijving.
    x = x.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (all, json) => {
      const list = JSON.parse(json);
      for (const item of list)
        if (['Organization', 'SoftwareApplication'].includes(item['@type'])) item.description = m.desc;
      return `<script type="application/ld+json">${JSON.stringify(list)}</script>`;
    });
    x = x.replace(
      '<!doctype html>',
      `<!doctype html>\n<!-- Gemaakt door tools/build-seo.mjs uit index.html: startpagina in het ${lang.toUpperCase()}. Niet met de hand aanpassen. -->`
    );
    fs.writeFileSync(new URL(`site/index-${lang}.html`, ROOT), x, 'utf8');
  }
  // /admin als eigen app op de telefoon ("Savour Beheer"): een kopie van index.html met het eigen manifest er vast
  // in. Telefoons lezen het manifest bij het laden; later omwisselen met JavaScript werkt daar niet.
  {
    let x = h;
    const swap = (re, to) => {
      if (!re.test(x)) throw new Error(`admin: ${re} niet gevonden`);
      x = x.replace(re, () => to);
    };
    // Eigen icoon (donker op goud, tools/icon.html?stack&app&beheer) zodat hij naast Savour op het beginscherm opvalt.
    swap(/<link rel="manifest" href="[^"]*">/, '<link rel="manifest" href="/admin.webmanifest?v=3">');
    swap(
      /<link rel="apple-touch-icon" href="[^"]*">/,
      '<link rel="apple-touch-icon" href="/assets/icons/beheer-apple-touch-icon.png?v=2">'
    );
    swap(
      /<meta name="apple-mobile-web-app-capable" content="yes">/,
      '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Beheer"><meta name="robots" content="noindex,nofollow">'
    );
    swap(/<title>[^<]*<\/title>/, '<title>Savour Beheer</title>');
    swap(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://savour.page/admin">');
    x = x.replace(
      '<!doctype html>',
      '<!doctype html>\n<!-- Gemaakt door tools/build-seo.mjs uit index.html: /admin als eigen app. Niet met de hand aanpassen. -->'
    );
    fs.mkdirSync(new URL('site/admin/', ROOT), { recursive: true });
    fs.writeFileSync(new URL('site/admin/index.html', ROOT), x, 'utf8');
  }
}

// ---- Rondleiding (/rondleiding en per taal): eigen sjabloon, niet in de sitemap ----
maakRondleiding();

// ---- Versienummer op CSS en JS ----
// Elke wijziging in css/ of js/ geeft een ander nummer (?v=...) in index.html en alle pagina's. Zo haalt de
// browser (en de offline-cache in sw.js) altijd de opmaak en scripts die bij de pagina horen.
{
  const { createHash } = await import('node:crypto');
  const hash = createHash('sha1');
  const walk = dir => {
    for (const f of fs.readdirSync(new URL(dir, ROOT)).sort()) {
      const rel = `${dir}${f}`;
      const st = fs.statSync(new URL(rel, ROOT));
      if (st.isDirectory()) walk(rel + '/');
      else if (/\.(css|js)$/.test(f) || (dir.startsWith('rondleiding/') && f.endsWith('.json')))
        hash.update(rel).update(fs.readFileSync(new URL(rel, ROOT)));
    }
  };
  walk('css/');
  walk('js/');
  walk('rondleiding/');
  const v = hash.digest('hex').slice(0, 10);
  // Knoppen naar inloggen, de demo en Probleem melden (/?auth=..., /?demo=1, /?info=bug) zijn geen pagina's voor zoekmachines: rel="nofollow",
  // zodat Google zijn tijd aan de echte pagina's besteedt (Search Console: "Alternatieve pagina met correcte
  // canonieke tag"). Bestaat rel al, dan blijft het staan.
  const nofollow = html =>
    html.replace(/<a ([^>]*?)href="([^"]*\?(?:auth|demo|info)=[^"]*)"([^>]*)>/g, (all, before, url, after) =>
      /\srel=/.test(` ${before}${after}`) ? all : `<a ${before}href="${url}" rel="nofollow"${after}>`
    );
  const moved = html =>
    PAPRIKA_MOVED.reduce((t, m) => t.replaceAll(`href="${m.source}"`, `href="${m.destination}"`), html);
  const stamp = html =>
    nofollow(
      moved(html).replace(
        /((?:href|src)="\/(?:css\/[^"?]+|js\/[^"?]+|rondleiding\/[^"?]+\.(?:css|js|json)))(\?v=[^"]*)?"/g,
        `$1?v=${v}"`
      )
    );
  const files = ['index.html', 'rondleiding/index.html'];
  const walkSite = dir => {
    for (const f of fs.readdirSync(new URL(dir, ROOT))) {
      const rel = `${dir}${f}`;
      if (fs.statSync(new URL(rel, ROOT)).isDirectory()) walkSite(rel + '/');
      else if (f.endsWith('.html')) files.push(rel);
    }
  };
  walkSite('site/');
  for (const f of files) {
    const p = new URL(f, ROOT);
    fs.writeFileSync(p, stamp(fs.readFileSync(p, 'utf8')), 'utf8');
  }
  console.log(`versie ${v} op CSS en JS in ${files.length} bestanden`);
}

// ---- llms.txt: bloglijst voor AI-assistenten bijhouden (rest van het bestand blijft zoals het is) ----
{
  const file = new URL('llms.txt', ROOT);
  let t = fs.readFileSync(file, 'utf8');
  const blog =
    '## Blog\n\n' +
    POSTS.map(
      p =>
        `- [${p.en.title}](${url(p.en.slug)}) · [NL](${url(p.nl.slug)}) · [DE](${url(p.de.slug)}) · [ES](${url(p.es.slug)}) · [FR](${url(p.fr.slug)})`
    ).join('\n') +
    '\n\n';
  const tools =
    '## Free tools\n\n' +
    TOOLS.map(
      x =>
        `- [${x.en.menu}](${url(x.en.slug)}): ${x.en.short} · ${['nl', 'de', 'es', 'fr'].map(l => `[${l.toUpperCase()}](${url(x[l].slug)})`).join(' · ')}`
    ).join('\n') +
    '\n\n';
  if (/## Free tools\n[\s\S]*?(?=## )/.test(t)) t = t.replace(/## Free tools\n[\s\S]*?(?=## )/, () => tools);
  else t = t.replace('## Blog\n', () => tools + '## Blog\n');
  if (/## Blog\n[\s\S]*?(?=## )/.test(t)) t = t.replace(/## Blog\n[\s\S]*?(?=## )/, () => blog);
  else t = t.replace('## Company', () => blog + '## Company');
  fs.writeFileSync(file, t, 'utf8');
}

// ---- Sitemap ----
// lastmod is de dag waarop de tekst van een pagina echt veranderde, niet de dag van het bouwen: zoekmachines
// negeren een datum die bij elke bouwronde verspringt. Per pagina bewaren we een vingerafdruk van de inhoud
// (tools/sitemap-datum.mjs) in tools/sitemap-datums.json; alleen bij een andere afdruk komt er een nieuwe datum.
const today = new Date().toISOString().slice(0, 10);
const DATES_FILE = new URL('tools/sitemap-datums.json', ROOT);
const dates = fs.existsSync(DATES_FILE) ? JSON.parse(fs.readFileSync(DATES_FILE, 'utf8')) : {};
const lastmod = (loc, file) => {
  const html = read(file);
  const print = pagePrint(html);
  // Een artikel is nooit ouder dan zijn eigen publicatiedatum.
  const posted = (html.match(/"datePublished":\s*"(\d{4}-\d\d-\d\d)/) || [, ''])[1];
  if (dates[loc]?.hash !== print) dates[loc] = { hash: print, date: today };
  if (posted > dates[loc].date) dates[loc].date = posted;
  return dates[loc].date;
};
const homeAlts = [
  ['nl', SITE + '/'],
  ['en', SITE + '/en'],
  ['de', SITE + '/de'],
  ['es', SITE + '/es'],
  ['fr', SITE + '/fr'],
  ['x-default', SITE + '/en']
];
// Afbeeldingen bij een adres (image-sitemap): zo koppelen zoekmachines de echte schermafbeeldingen aan Savour.
const SITEMAP_SHOTS = ['bibliotheek', 'recept', 'importeren', 'brigade', 'kookmodus'];
const imagesFor = lang =>
  [
    SITE + shareImage(lang, true),
    SITE + shareImage(lang),
    ...SITEMAP_SHOTS.map(f => `${SITE}/assets/app/${f}-${lang}.jpg`)
  ]
    .map(u => `<image:image><image:loc>${u}</image:loc></image:image>`)
    .join('');
const entry = (loc, alts, priority, date, images = '') =>
  `  <url><loc>${loc}</loc>${alts.map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('')}${images}<lastmod>${date}</lastmod><priority>${priority}</priority></url>`;
const low =
  /\/((en|de|es|fr)\/)?(voorwaarden|terms|privacy|contact|agb|datenschutz|kontakt|terminos|privacidad|contacto|conditions|confidentialite)$/;
const urls = [
  ...homeAlts
    .slice(0, 5)
    .map(([l, h], n) =>
      entry(
        h,
        homeAlts,
        n ? '0.8' : '1.0',
        lastmod(h, l === 'nl' ? 'index.html' : `site/index-${l}.html`),
        imagesFor(l)
      )
    ),
  ...sitemap.map(s => entry(s.loc, s.alternates, low.test(s.loc) ? '0.3' : '0.7', lastmod(s.loc, s.file)))
];
fs.writeFileSync(
  DATES_FILE,
  JSON.stringify(
    Object.fromEntries(Object.entries(dates).filter(([loc]) => urls.some(u => u.includes(`<loc>${loc}</loc>`)))),
    null,
    1
  ) + '\n',
  'utf8'
);
fs.writeFileSync(
  new URL('sitemap.xml', ROOT),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`,
  'utf8'
);

console.log(sitemap.length, "pagina's, startpagina en sitemap.xml gemaakt");
for (const [lang, set] of Object.entries(missing))
  if (set.size) {
    console.log(`\n${set.size} stukjes zonder vertaling in het ${lang.toUpperCase()} (blijven Nederlands):`);
    for (const m of set) console.log(' -', m.slice(0, 110));
  }

// ---- Foto per blogartikel voor de covers (tools/blog-afbeeldingen.py zet hem in de cover) ----
{
  const covers = {};
  for (const [n, p] of POSTS.entries()) {
    const [file, pos] = PHOTOS[blogPhoto(p, n)];
    covers[p.nl.slug.split('/').pop()] = { photo: `assets/keuken/${file}`, pos };
  }
  fs.writeFileSync(new URL('tools/blog-covers.json', ROOT), JSON.stringify(covers, null, 2) + '\n', 'utf8');
}

// ---- Paginatitels voor /admin → Pagina's (weergaven per pagina) ----
fs.writeFileSync(new URL('site/paginas.json', ROOT), JSON.stringify(PAGE_TITLES) + '\n', 'utf8');
