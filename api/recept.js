// Gedeeld recept (/r/<slug>, zie vercel.json): dezelfde pagina als altijd (index.html), maar met de receptnaam en
// een eigen voorbeeldplaatje in de kop. WhatsApp, Telegram, iMessage en e-mail lezen die kop en tonen zo een
// preview van het recept zelf in plaats van de algemene Savour-afbeelding.
//   /api/recept?slug=...         → index.html met titel, beschrijving en og:image van dit recept
//   /api/recept?slug=...&img=1   → het voorbeeldplaatje (PNG, 1200 × 630) in de huisstijl, ook als /r/<slug>/preview.png
// Alleen recepten die de eigenaar zelf openbaar heeft gedeeld (get_public_recipe_by_slug); niets anders.
import fs from 'node:fs';
import path from 'node:path';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://qmzfqfmpylkgcnxsedse.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_R8DGUuglOC3aFz5qv4xOgw_UGdQUyiD';
const SITE = 'https://savour.page';
const GOLD = '#e8ca8d';
const INK = '#f3efe6';
const MUTED = '#a9aaa3';

const esc = t =>
  String(t ?? '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);
const clean = t =>
  String(t ?? '')
    .replace(/\s+/g, ' ')
    .trim();
const file = name => fs.readFileSync(path.join(process.cwd(), name));

async function publicRecipe(slug) {
  if (!slug || slug.length > 200) return null;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_public_recipe_by_slug`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ _slug: slug })
  });
  if (!res.ok) return null;
  return (await res.json()) || null;
}

// Hoeveelheid vooraan (met eenheid) los van de rest, om die vet te zetten. Zelfde eenheden als js/features/scale.js.
const UNITS = new Set(
  'g gr gram kg kilo mg l liter dl deciliter cl centiliter ml milliliter el eetlepel eetlepels tl theelepel theelepels st stuk stuks takje takjes teen teentjes blad blaadjes bos bosje bosjes plak plakken vel vellen blik pak zakje snuf mespunt scheut cup cups tbsp tsp tablespoon tablespoons teaspoon teaspoons oz ounce ounces lb lbs pound pounds litre litres liter liters clove cloves sprig sprigs pinch bunch piece pieces pcs slice slices sheet sheets leaf leaves esslöffel teelöffel stück zehe zehen zweig zweige blatt blätter prise bund scheibe scheiben litro litros cucharada cucharadas cucharadita cucharaditas unidad unidades ud uds diente dientes rama ramas hoja hojas pizca manojo litre cuillère cuillères càs càc pièce pièces gousse gousses brin brins feuille feuilles pincée botte tranche tranches'.split(
    ' '
  )
);
function quantityParts(line) {
  const s = clean(line);
  const m = s.match(/^(\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?)(?:\s+([^\s\d]+))?/);
  if (!m) return ['', s];
  const unit = m[2] && UNITS.has(m[2].toLowerCase().replace(/[.,]$/, '')) ? ` ${m[2]}` : '';
  const amount = m[1] + unit;
  return [amount, s.slice(amount.length).trim()];
}

// Vaste woorden om het recept heen, in de taal waarin het recept zelf geschreven is (dat leest de ontvanger ook).
const LABELS = {
  nl: {
    recipe: 'Recept',
    shared: 'Gedeeld recept',
    ingredients: 'Ingrediënten',
    yield: 'Opbrengst',
    more: n => `+ ${n} meer`,
    counts: (i, s) => [
      i && `${i} ${i === 1 ? 'ingrediënt' : 'ingrediënten'}`,
      s && `${s} ${s === 1 ? 'stap' : 'stappen'}`
    ],
    tagline: 'Receptbeheer voor de professionele keuken',
    via: 'Gedeeld via Savour, receptbeheer voor de professionele keuken.',
    locale: 'nl_NL'
  },
  en: {
    recipe: 'Recipe',
    shared: 'Shared recipe',
    ingredients: 'Ingredients',
    yield: 'Yield',
    more: n => `+ ${n} more`,
    counts: (i, s) => [
      i && `${i} ${i === 1 ? 'ingredient' : 'ingredients'}`,
      s && `${s} ${s === 1 ? 'step' : 'steps'}`
    ],
    tagline: 'Recipe management for professional kitchens',
    via: 'Shared with Savour, recipe management for professional kitchens.',
    locale: 'en_GB'
  },
  de: {
    recipe: 'Rezept',
    shared: 'Geteiltes Rezept',
    ingredients: 'Zutaten',
    yield: 'Ergibt',
    more: n => `+ ${n} weitere`,
    counts: (i, s) => [i && `${i} ${i === 1 ? 'Zutat' : 'Zutaten'}`, s && `${s} ${s === 1 ? 'Schritt' : 'Schritte'}`],
    tagline: 'Rezeptverwaltung für die Profiküche',
    via: 'Geteilt mit Savour, der Rezeptverwaltung für die Profiküche.',
    locale: 'de_DE'
  },
  es: {
    recipe: 'Receta',
    shared: 'Receta compartida',
    ingredients: 'Ingredientes',
    yield: 'Rendimiento',
    more: n => `+ ${n} más`,
    counts: (i, s) => [
      i && `${i} ${i === 1 ? 'ingrediente' : 'ingredientes'}`,
      s && `${s} ${s === 1 ? 'paso' : 'pasos'}`
    ],
    tagline: 'Gestión de recetas para cocinas profesionales',
    via: 'Compartida con Savour, gestión de recetas para cocinas profesionales.',
    locale: 'es_ES'
  },
  fr: {
    recipe: 'Recette',
    shared: 'Recette partagée',
    ingredients: 'Ingrédients',
    yield: 'Rendement',
    more: n => `+ ${n} de plus`,
    counts: (i, s) => [
      i && `${i} ${i === 1 ? 'ingrédient' : 'ingrédients'}`,
      s && `${s} ${s === 1 ? 'étape' : 'étapes'}`
    ],
    tagline: 'Gestion des recettes pour les cuisines professionnelles',
    via: 'Partagée avec Savour, la gestion des recettes pour les cuisines professionnelles.',
    locale: 'fr_FR'
  }
};
// Gewone woorden die maar in één of twee van de talen voorkomen; de taal met de meeste treffers wint.
const LANGUAGE_WORDS = Object.fromEntries(
  Object.entries({
    nl: 'de het een van en met tot voor naar niet laat voeg toe kook koken bak meng snijd boter bloem suiker zout peper ui uien eieren melk room water smaak olie minuten graden personen porties eetlepel eetlepels theelepel theelepels gram teentje teentjes',
    en: 'the a of and with until for to not let add cook bake mix cut stir whisk butter flour sugar salt pepper onion onions eggs egg milk cream water taste oil minutes degrees people portions servings tablespoon tablespoons teaspoon teaspoons tbsp tsp cup cups cloves chopped',
    de: 'der die das ein eine und mit bis für nicht lassen zugeben kochen backen mischen schneiden butter mehl zucker salz pfeffer zwiebel zwiebeln eier milch sahne wasser geschmack öl minuten grad personen portionen el tl prise zehe zehen den dem im',
    es: 'el la los las un una de y con hasta para no añadir añade cocer cuece mezclar mezcla cortar mantequilla harina azúcar sal pimienta cebolla cebollas huevos huevo leche nata agua gusto aceite minutos grados personas raciones cucharada cucharadas cucharadita',
    fr: 'le la les un une des du de et avec jusqu pour ne pas laisser ajouter ajoute cuire mélanger mélange couper beurre farine sucre sel poivre oignon oignons œufs oeufs œuf lait crème eau goût huile minutes degrés personnes portions cuillère cuillères gousse'
  }).map(([lang, words]) => [lang, new Set(words.split(' '))])
);
function recipeLanguage(recipe) {
  const list = x => (Array.isArray(x) ? x : []);
  const text = [
    recipe?.title,
    recipe?.yield_text,
    recipe?.description,
    ...list(recipe?.ingredients),
    ...list(recipe?.steps)
  ]
    .map(x => (typeof x === 'string' ? x : ''))
    .join(' ')
    .toLowerCase();
  const words = text.match(/\p{L}+/gu) || [];
  let best = 'nl';
  let most = 0;
  for (const [lang, known] of Object.entries(LANGUAGE_WORDS)) {
    const hits = words.filter(w => known.has(w)).length;
    if (hits > most) [best, most] = [lang, hits];
  }
  return best;
}

// ---- Pagina: index.html met de kop van dit recept ----
function pageHtml(recipe, slug) {
  let html = file('index.html').toString('utf8');
  const url = `${SITE}/r/${encodeURIComponent(slug)}`;
  const L = LABELS[recipe ? recipeLanguage(recipe) : 'nl'];
  const title = `${clean(recipe?.title) || L.recipe} · Savour`;
  const parts = [
    recipe?.yield_text && `${L.yield} ${clean(recipe.yield_text)}`,
    ...L.counts(recipe?.ingredients?.length, recipe?.steps?.length)
  ].filter(Boolean);
  const desc = recipe ? `${parts.join(' · ')}${parts.length ? '. ' : ''}${L.via}` : 'Een gedeeld recept in Savour.';
  const image = `${SITE}/r/${encodeURIComponent(slug)}/preview.png`;
  const set = (re, to) => {
    html = html.replace(re, () => to);
  };
  set(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  set(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  set(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="article">');
  set(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  set(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  set(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(url)}">`);
  // De omschrijving van de algemene Savour-afbeelding hoort niet bij het plaatje van een recept.
  set(/<meta property="og:image:alt" content="[^"]*">/, '');
  set(
    /<meta property="og:image" content="[^"]*">/,
    `<meta property="og:image" content="${esc(image)}"><meta property="og:image:secure_url" content="${esc(image)}"><meta property="og:image:type" content="image/png"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:image" content="${esc(image)}">`
  );
  set(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${L.locale}">`);
  set(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(url)}">`);
  // Een gedeeld recept hoort niet in zoekmachines (het is van de kok, niet van Savour).
  html = html.replace('</head>', '<meta name="robots" content="noindex">\n</head>');
  return html;
}

// ---- Voorbeeldplaatje ----
const el = (type, style, children) => ({ type, props: { style, children } });
const box = (style, children) => el('div', { display: 'flex', ...style }, children);

function titleSize(title, photo) {
  const n = title.length;
  const base = n <= 14 ? 84 : n <= 22 ? 70 : n <= 34 ? 58 : n <= 50 ? 48 : 40;
  // Het langste woord moet op één regel passen (Playfair vet is ongeveer 0,6 em per letter).
  const longest = Math.max(...title.split(' ').map(w => w.length));
  const width = photo ? 600 : 520;
  return Math.min(photo ? Math.round(base * 0.9) : base, Math.floor(width / (longest * 0.6)));
}

function previewImage(recipe) {
  const L = LABELS[recipeLanguage(recipe)];
  const title = clean(recipe?.title) || L.recipe;
  const photo = recipe?.photo_url && /^(https:|data:image\/)/.test(recipe.photo_url) ? recipe.photo_url : '';
  const all = (Array.isArray(recipe?.ingredients) ? recipe.ingredients : []).map(clean).filter(Boolean);
  // Een lange regel loopt door op een tweede regel (nooit midden in een woord afgekapt) en neemt dan meer plek in;
  // wat niet past telt mee bij "+ … meer".
  const perLine = photo ? 50 : 35;
  const cost = x => (x.length > perLine ? 1.6 : 1);
  // Zonder regel "+ … meer" is er iets meer ruimte.
  const whole = all.reduce((sum, x) => sum + cost(x), 0) <= (photo ? 3.61 : 6.61);
  let room = whole ? Infinity : photo ? 3 : 6;
  const shown = [];
  for (const x of all) {
    if (cost(x) > room + 0.01) break;
    room -= cost(x);
    shown.push(x);
  }
  const more = all.length - shown.length;
  // Langer dan twee regels: stoppen na een heel woord.
  const fit = x => {
    const max = perLine * 2 - 12;
    return x.length > max ? `${x.slice(0, max).replace(/[\s,;(]+\S*$/, '')} …` : x;
  };
  const line = x => {
    const [q, rest] = quantityParts(fit(x));
    return box({ padding: '9px 0', borderBottom: '1px solid #243031', fontSize: photo ? 22 : 24, color: INK }, [
      ...(q ? [el('div', { fontWeight: 700, marginRight: 10, flexShrink: 0, maxWidth: 260 }, q)] : []),
      el('div', { display: 'block', flex: 1, color: '#d9d5cb', lineClamp: 2, wordBreak: 'break-word' }, rest || ' ')
    ]);
  };
  const ingredients = box({ flexDirection: 'column' }, [
    el(
      'div',
      { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 28, color: GOLD, marginBottom: 6 },
      L.ingredients
    ),
    ...shown.map(line),
    ...(more > 0 ? [el('div', { fontSize: 20, color: MUTED, marginTop: 12 }, L.more(more))] : [])
  ]);
  const left = box(
    { flexDirection: 'column', width: photo ? 600 : 520, marginRight: 52 },
    [
      el('div', { width: 64, height: 3, background: GOLD, marginBottom: 26 }, ''),
      el(
        'div',
        {
          fontFamily: 'Playfair Display',
          fontWeight: 700,
          fontSize: titleSize(title, photo),
          lineHeight: 1.05,
          color: INK
        },
        title.slice(0, 80)
      ),
      recipe?.yield_text
        ? box({ marginTop: 22, fontSize: 26, color: MUTED }, [
            el('span', { marginRight: 10 }, L.yield),
            el('span', { color: INK, fontWeight: 700 }, clean(recipe.yield_text).slice(0, 40))
          ])
        : null,
      photo && shown.length ? box({ marginTop: 26, flexDirection: 'column' }, [ingredients]) : null
    ].filter(Boolean)
  );
  const right = photo
    ? el('img', { width: 360, height: 330, objectFit: 'cover', borderRadius: 18 }, undefined)
    : box(
        {
          flexDirection: 'column',
          flex: 1,
          background: '#0e191a',
          border: '1px solid #2a3637',
          borderRadius: 18,
          padding: '28px 34px'
        },
        [ingredients]
      );
  if (photo) right.props.src = photo;
  return box(
    {
      width: '100%',
      height: '100%',
      flexDirection: 'column',
      padding: '52px 68px 44px',
      background: 'linear-gradient(135deg, #0f1a1b 0%, #071011 55%, #030707 100%)',
      fontFamily: 'DM Sans',
      color: INK
    },
    [
      box({ justifyContent: 'space-between', alignItems: 'center' }, [
        el(
          'div',
          { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 28, letterSpacing: 10, color: INK },
          'SAVOUR'
        ),
        el('div', { fontSize: 17, letterSpacing: 4, color: GOLD }, L.shared.toUpperCase())
      ]),
      box(
        { flex: 1, alignItems: 'center', marginTop: 18 },
        [left, shown.length || photo ? right : null].filter(Boolean)
      ),
      box({ justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 20 }, [
        el('div', { color: GOLD, fontWeight: 700 }, 'savour.page'),
        el('div', { color: MUTED }, L.tagline)
      ])
    ]
  );
}

async function imagePng(recipe) {
  const fonts = [
    { name: 'DM Sans', data: file('assets/fonts/dmsans-400.ttf'), weight: 400, style: 'normal' },
    { name: 'DM Sans', data: file('assets/fonts/dmsans-700.ttf'), weight: 700, style: 'normal' },
    { name: 'Playfair Display', data: file('assets/fonts/playfair-700.ttf'), weight: 700, style: 'normal' }
  ];
  // Pas hier laden: de pagina zelf (die WhatsApp eerst ophaalt) blijft zo snel.
  const { ImageResponse } = await import('@vercel/og');
  const response = new ImageResponse(previewImage(recipe), { width: 1200, height: 630, fonts });
  return Buffer.from(await response.arrayBuffer());
}

export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const slug = String(req.query?.slug || url.searchParams.get('slug') || '');
  const wantsImage = (req.query?.img || url.searchParams.get('img')) === '1';
  let recipe = null;
  try {
    recipe = await publicRecipe(slug);
  } catch (e) {
    console.error('Gedeeld recept ophalen', e);
  }
  try {
    if (wantsImage) {
      if (!recipe) {
        res.status(302);
        res.setHeader('Location', '/assets/deel/savour-page-receptenapp-voor-koks.jpg');
        return res.end();
      }
      const png = await imagePng(recipe);
      res.status(200);
      res.setHeader('Content-Type', 'image/png');
      // Een uur vers, daarna op de achtergrond vernieuwen: een aangepast recept krijgt zo vanzelf een nieuw plaatje.
      res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
      return res.end(png);
    }
    res.status(200);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
    return res.end(pageHtml(recipe, slug));
  } catch (e) {
    console.error('Gedeeld recept', e);
    // Altijd een werkende pagina: dan zonder eigen preview.
    res.status(200);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(file('index.html'));
  }
}
