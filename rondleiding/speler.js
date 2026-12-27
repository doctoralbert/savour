// Speler van de rondleiding. Weet niets van de inhoud: die staat in stappen.json (teksten, volgorde) en in
// schermen/<taal>/posities.json (klikplekken, gemaakt door npm run rondleiding).
(async function () {
  const $ = id => document.getElementById(id);
  const TAAL = document.documentElement.lang || 'nl';
  const MAP = `/rondleiding/schermen/${TAAL}/`;
  const haal = url => fetch(url).then(r => (r.ok ? r.json() : Promise.reject(new Error(url))));
  const weinigBeweging = matchMedia('(prefers-reduced-motion: reduce)');
  // Telefoon en staande tablet krijgen de telefoonschermen: een computerscherm past daar niet leesbaar op.
  const telefoon = matchMedia('(max-width: 699px), (max-width: 899px) and (orientation: portrait)');
  const venster = $('venster');

  toonBedrijf();
  // Naam van de zaak invullen en starten. Zonder JavaScript (of als de schermen niet laden) gaat het formulier gewoon
  // naar dezelfde pagina met ?voor=…; anders zetten we de naam in het adres en beginnen meteen.
  if (new URLSearchParams(location.search).get('voor')) $('naamveld').hidden = true;
  // Andere taal: de bedrijfsnaam en het onderwerp gaan mee.
  $('talen').onclick = e => {
    const a = e.target.closest('a');
    if (a) a.href = a.pathname + location.search + location.hash;
  };
  let data, posities;
  try {
    // Met het versienummer uit de kop van de pagina (build-seo): teksten, posities en schermen horen altijd bij elkaar.
    const adresVan = pad => document.querySelector(`link[rel="preload"][href^="${pad}"]`)?.getAttribute('href') || pad;
    [data, posities] = await Promise.all(
      ['/rondleiding/stappen.json', MAP + 'posities.json'].map(pad => haal(adresVan(pad)))
    );
  } catch (_) {
    // Geen verbinding: de startknop verstuurt het formulier en laadt de pagina dus opnieuw.
    return;
  }

  const woord = data[TAAL];
  const hoofdstukken = data.hoofdstukken.filter(h => h.stappen.length);
  const stappen = hoofdstukken.flatMap((h, hi) => h.stappen.map((s, si) => ({ ...s, ...s[TAAL], h, hi, si })));
  const beelden = new Map();
  const geteld = new Set();
  let nu = -1;
  let beurt = 0;

  // ---- Opbouw ----
  for (const h of data.hoofdstukken) $('inhoud').append(maak('li', h[TAAL].titel));
  if (woord.duur) {
    $('duur').textContent = woord.duurtekst.replace('{duur}', woord.duur);
    $('duur').hidden = false;
  }
  hoofdstukken.forEach(h => {
    const li = maak('li');
    const knop = maak('button', h[TAAL].titel);
    knop.type = 'button';
    knop.onclick = () => {
      menu(false);
      ga(eersteVan(h));
    };
    li.append(knop);
    $('menulijst').append(li);
    const vak = maak('span');
    vak.append(maak('b'));
    vak.style.flexGrow = h.stappen.length;
    $('voortgang').append(vak);
  });
  $('voortgang').setAttribute('aria-valuemax', stappen.length);
  $('vorige').setAttribute('aria-label', woord.vorige);
  $('volgende').setAttribute('aria-label', woord.volgende);
  laad(0);

  // ---- Bediening ----
  $('naamform').onsubmit = e => {
    e.preventDefault();
    const naam = $('naam').value.trim();
    if (naam) {
      const zoek = new URLSearchParams(location.search);
      zoek.set('voor', naam);
      history.replaceState(null, '', `${location.pathname}?${zoek}${location.hash}`);
      toonBedrijf();
      $('naamveld').hidden = true;
    }
    ga(0);
  };
  $('opnieuw').onclick = () => ga(0);
  $('vorige').onclick = () => (nu > 0 ? ga(nu - 1) : blad('start'));
  $('volgende').onclick = () => ga(nu + 1);
  $('menuknop').onclick = () => menu($('menu').hidden);
  document.addEventListener('click', e => {
    if (!$('menu').hidden && !e.target.closest('#menu, #menuknop')) menu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || $('speler').hidden) return;
    if (e.key === 'Escape' && !$('menu').hidden) {
      menu(false);
      $('menuknop').focus();
    } else if (e.key === 'ArrowRight') ga(nu + 1);
    else if (e.key === 'ArrowLeft' && nu > 0) ga(nu - 1);
  });

  // Klikken en vegen op het scherm. Een veeg is nooit ook een klik.
  let van = null;
  let geveegd = false;
  venster.addEventListener('pointerdown', e => {
    van = e.isPrimary ? [e.clientX, e.clientY] : null;
    geveegd = false;
  });
  venster.addEventListener('pointercancel', () => (van = null));
  window.addEventListener('pointerup', e => {
    if (!van || !e.isPrimary) return;
    const dx = e.clientX - van[0];
    const dy = e.clientY - van[1];
    van = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    geveegd = true;
    if (dx < 0) ga(nu + 1);
    else if (nu > 0) ga(nu - 1);
  });
  venster.addEventListener('click', e => {
    if (geveegd) {
      geveegd = false;
      return;
    }
    if (venster.classList.contains('onderweg') || e.target.closest('#ballon')) return;
    if (e.target.closest('#plek')) return ga(nu + 1);
    const plek = $('plek');
    plek.focus({ preventScroll: true }); // zodat Enter blijft werken
    plek.classList.remove('wijs');
    void plek.offsetWidth;
    plek.classList.add('wijs');
    setTimeout(() => plek.classList.remove('wijs'), 950);
  });

  // ---- Vraag na de rondleiding ----
  // Komt één keer per bezoek vanzelf, een paar tellen na het eindscherm; daarna via "Neem contact op".
  const vraag = $('vraag');
  let vraagTimer = 0;
  $('contactknop').onclick = e => {
    if (!vraag.showModal) return; // oude browser: gewoon naar de contactpagina
    e.preventDefault();
    openVraag();
  };
  vraag.addEventListener('click', e => {
    if (e.target.closest('[data-sluit]')) vraag.close();
  });
  vraag.addEventListener('close', () => {
    // Na het versturen begint een volgende vraag leeg; bij wegklikken blijft staan wat er getypt was.
    if ($('vraagklaar').hidden) return;
    $('vraagklaar').hidden = true;
    $('vraagform').hidden = false;
  });
  $('vraagform').onsubmit = verstuurVraag;

  const inBeeld = () => nu >= 0 && !$('speler').hidden;
  new ResizeObserver(() => inBeeld() && plaats(true)).observe(document.querySelector('.rl-midden'));
  telefoon.addEventListener('change', () => inBeeld() && ga(nu));
  // Het lettertype kan na de eerste stap binnenkomen; dan is de ballon net een andere maat.
  document.fonts?.ready.then(() => inBeeld() && plaats(true));
  window.addEventListener('hashchange', volgAdres);
  volgAdres();

  // ---- Functies ----
  function maak(soort, tekst = '') {
    const el = document.createElement(soort);
    el.textContent = tekst;
    return el;
  }

  // ?voor=Bedrijfsnaam: onveilige invoer. Alleen als tekst tonen, zonder stuurtekens, hooguit 60 tekens.
  function bedrijf() {
    const ruw = new URLSearchParams(location.search).get('voor') || '';
    const tekens = [...ruw.replace(/[\p{C}\p{Zl}\p{Zp}\s]+/gu, ' ').trim()];
    return tekens.length > 60 ? tekens.slice(0, 59).join('').trim() + '…' : tekens.join('');
  }

  function toonBedrijf() {
    const naam = bedrijf();
    if (!naam) return;
    document.querySelectorAll('[data-voor]').forEach(el => {
      el.textContent = `${el.dataset.voor} ${naam}`;
      el.hidden = false;
    });
    bewaarLead(naam);
  }

  // De naam van de zaak als lead (Beheer → Groei, tabel tour_leads via savour_tour_lead). Alleen de naam en de taal,
  // één keer per naam per browser, alleen op savour.page en niet vanaf eigen apparaten (?intern) of robots.
  function bewaarLead(naam) {
    try {
      if (!/(^|\.)savour\.page$/.test(location.hostname) || navigator.webdriver) return;
      if (/bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent || '')) return;
      if (localStorage.getItem('savour_intern')) return;
      const sleutel = 'savour_rl_lead:' + naam.toLowerCase();
      if (localStorage.getItem(sleutel)) return;
      localStorage.setItem(sleutel, '1');
      fetch('https://qmzfqfmpylkgcnxsedse.supabase.co/rest/v1/rpc/savour_tour_lead', {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          apikey: 'sb_publishable_R8DGUuglOC3aFz5qv4xOgw_UGdQUyiD'
        },
        body: JSON.stringify({ p_name: naam, p_lang: TAAL })
      }).catch(() => {});
    } catch (_) {
      // Geen opslag in deze browser: dan geen lead, de rondleiding werkt gewoon.
    }
  }

  function eersteVan(h) {
    return stappen.findIndex(s => s.h === h);
  }

  function volgAdres() {
    const id = location.hash.slice(1);
    const h = hoofdstukken.find(x => x.id === id);
    if (h && stappen[nu]?.h !== h) ga(eersteVan(h));
  }

  function adres(hash) {
    history.replaceState(null, '', location.pathname + location.search + (hash ? '#' + hash : ''));
  }

  // Anoniem: alleen dat dit onderdeel is bereikt, met de bestaande bezoektelling (js/site.js). Nooit de bedrijfsnaam.
  function tel(deel) {
    if (geteld.has(deel)) return;
    geteld.add(deel);
    window.savourTelBezoek?.(`${woord.pad}/${deel}`);
  }

  function menu(open) {
    $('menu').hidden = !open;
    $('menuknop').setAttribute('aria-expanded', open);
    if (open) ($('menulijst').querySelector('[aria-current]') || $('menulijst').querySelector('button')).focus();
  }

  function openVraag() {
    clearTimeout(vraagTimer);
    if (vraag.open) return;
    try {
      sessionStorage.setItem('savour_rl_vraag', '1');
    } catch (_) {
      // Geen opslag: dan kan de vraag na nog een rondleiding opnieuw komen.
    }
    if (!$('vraagzaak').value) $('vraagzaak').value = bedrijf();
    vraag.showModal();
  }

  function vraagStraks() {
    let geweest = false;
    try {
      geweest = !!sessionStorage.getItem('savour_rl_vraag');
    } catch (_) {
      // Geen opslag: gewoon tonen.
    }
    if (!geweest && vraag.showModal) vraagTimer = setTimeout(openVraag, 3000);
  }

  async function verstuurVraag(e) {
    e.preventDefault();
    const form = $('vraagform');
    const knop = $('vraagverstuur');
    const melding = $('vraagmelding');
    const waarde = naam => form.elements[naam].value.trim();
    if (!waarde('message')) {
      form.elements.message.value = '';
      form.reportValidity();
      return;
    }
    const zaak = waarde('name');
    const mail = waarde('email');
    knop.disabled = true;
    knop.textContent = woord.pagina.vraagbezig;
    melding.textContent = '';
    try {
      const r = await fetch('/api/bug-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'contact',
          name: zaak || mail.slice(0, 120),
          email: mail,
          subject: zaak ? `Vraag na de rondleiding: ${zaak}` : 'Vraag na de rondleiding',
          message: waarde('message'),
          website: form.elements.website.value,
          page: location.origin + location.pathname,
          language: TAAL
        })
      });
      if (!r.ok) throw new Error(r.status);
      form.elements.message.value = '';
      form.hidden = true;
      $('klaartekst').textContent = woord.pagina.klaartekst.replace('{mail}', () => mail);
      $('vraagklaar').hidden = false;
      $('klaarkop').focus();
    } catch (_) {
      melding.textContent = woord.pagina.vraagfout;
    }
    knop.disabled = false;
    knop.textContent = woord.pagina.vraagverstuur;
  }

  function blad(naam) {
    clearTimeout(vraagTimer);
    for (const id of ['start', 'speler', 'einde']) $(id).hidden = id !== naam;
    if (naam === 'speler') return;
    beurt++;
    nu = -1;
    adres('');
    scrollTo(0, 0);
    if (naam === 'einde') {
      tel('einde');
      $('einde').querySelector('h1').focus();
      vraagStraks();
    }
  }

  // Sommige stappen gaan over de telefoon (toestel in stappen.json): die zijn overal een telefoonscherm.
  function opTelefoon(n) {
    return telefoon.matches || stappen[n].toestel === 'telefoon';
  }

  function plekVan(n) {
    const deel = posities[opTelefoon(n) ? 'telefoon' : 'computer'];
    return { maat: deel.maat, ...deel.stappen[stappen[n].id] };
  }

  function laad(n) {
    if (!stappen[n]) return null;
    const src = MAP + plekVan(n).beeld;
    if (!beelden.has(src)) {
      const img = new Image();
      img.src = src;
      const klaar = new Promise(r => {
        img.onload = () => r(true);
        img.onerror = () => {
          beelden.delete(src);
          r(false);
        };
      });
      beelden.set(src, { src, klaar });
    }
    return beelden.get(src);
  }

  async function ga(n) {
    if (n >= stappen.length) return blad('einde');
    const eerste = $('speler').hidden;
    const beurtNu = ++beurt;
    const stap = stappen[n];
    nu = n;
    if (eerste) {
      blad('speler');
      tel('start');
    }
    venster.classList.add('onderweg');
    tel(stap.h.id);
    adres(stap.h.id);

    $('hoofdstuknaam').textContent = stap.h[TAAL].titel;
    $('stapnummer').textContent = woord.stap.replace('{n}', n + 1).replace('{totaal}', stappen.length);
    $('voortgang').setAttribute('aria-valuenow', n + 1);
    $('voortgang')
      .querySelectorAll('b')
      .forEach((b, i) => {
        const deel = i < stap.hi ? 1 : i > stap.hi ? 0 : (stap.si + 1) / stap.h.stappen.length;
        b.style.transform = `scaleX(${deel})`;
      });
    $('menulijst')
      .querySelectorAll('button')
      .forEach((b, i) => {
        if (i === stap.hi) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });

    const beeld = laad(n);
    const gelukt = await beeld.klaar;
    if (beurtNu !== beurt) return;
    toonBeeld(gelukt ? beeld.src : '', stap.beeld);
    $('kop').textContent = stap.kop;
    $('tekst').textContent = stap.tekst;
    $('plek').setAttribute('aria-label', `${woord.klik}: ${stap.kop}`);
    plaats(eerste);
    [n + 1, n + 2, n - 1].forEach(laad);
    if (!weinigBeweging.matches) await new Promise(r => setTimeout(r, eerste ? 250 : 480));
    if (beurtNu !== beurt) return;
    venster.classList.remove('onderweg');
    // Enter werkt meteen; wie met de pijltjes onderin of het menu bezig is, houdt zijn plek.
    if ($('menu').hidden && !document.activeElement?.closest('.rl-pijlen')) $('plek').focus({ preventScroll: true });
  }

  function toonBeeld(src, alt) {
    const camera = $('camera');
    const oud = [...camera.children];
    venster.querySelector('.rl-fout')?.remove();
    if (!src) {
      camera.replaceChildren();
      const fout = maak('p', woord.laadfout);
      fout.className = 'rl-fout';
      venster.append(fout);
      return;
    }
    const laatste = oud.at(-1);
    if (laatste?.getAttribute('src') === src) {
      laatste.alt = alt;
      return;
    }
    const img = new Image();
    img.src = src;
    img.alt = alt;
    img.draggable = false;
    camera.append(img);
    setTimeout(() => oud.forEach(o => o.remove()), weinigBeweging.matches ? 0 : 280);
  }

  // Venster, camera (inzoomen), klikplek en ballon op hun plaats zetten.
  function plaats(direct) {
    const { maat, klik, toon } = plekVan(nu);
    const { heel, zoom = 1 } = stappen[nu];
    const [iw, ih] = maat;
    const ruimte = document.querySelector('.rl-midden');
    const st = getComputedStyle(ruimte);
    let W = ruimte.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
    let H = ruimte.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom);
    // Op een breed scherm precies de vorm van het computerscherm; smaller vult het venster alle ruimte.
    if (opTelefoon(nu)) {
      W = Math.min(W, Math.max(440, (H * iw) / ih));
      H = Math.min(H, (W * ih) / iw);
    } else if (W >= 900) {
      W = Math.min(W, (H * iw) / ih, iw);
      H = (W * ih) / iw;
    }
    W = Math.round(W);
    H = Math.round(H);
    venster.style.width = W + 'px';
    venster.style.height = H + 'px';

    // Het deel dat in beeld moet: de klikplek, samen met wat de tekst bespreekt (toon).
    const vak = toon ? samen(klik, toon) : klik;
    const klein = Math.max(W / iw, H / ih);
    const past = Math.min((W * 0.94) / vak[2], (H * 0.62) / vak[3]);
    // Een telefoonscherm vult de breedte al: inzoomen zou tekst afsnijden (behalve bij een vel papier: zoom).
    const inzoomen = heel ? klein : opTelefoon(nu) ? klein * zoom : Math.max(klein * 1.3, 1.02);
    const schaal = Math.max(klein, Math.min(past, inzoomen));

    const ballon = $('ballon');
    const bw = ballon.offsetWidth;
    const bh = ballon.offsetHeight;
    const RAND = 12;
    const LUCHT = 18;
    let beste = null;
    // Een paar camerastanden en vier kanten proberen; de ballon mag de klikplek nooit bedekken en liefst ook
    // niet wat er besproken wordt.
    const standen = [];
    for (const ay of [0.5, 0.35, 0.65, 0.25, 0.75, 0.15, 0.85])
      for (const ax of [0.5, 0.35, 0.65]) standen.push([vak, ax, ay], [klik, ax, ay]);
    for (const [doel, ax, ay] of standen) {
      const tx = klem(W * ax - (doel[0] + doel[2] / 2) * schaal, W - iw * schaal, 0);
      const ty = klem(H * ay - (doel[1] + doel[3] / 2) * schaal, H - ih * schaal, 0);
      const op = v => [v[0] * schaal + tx, v[1] * schaal + ty, v[2] * schaal, v[3] * schaal];
      const k = op(klik);
      const t = toon ? op(toon) : null;
      const mx = k[0] + k[2] / 2;
      const my = k[1] + k[3] / 2;
      for (const [kant, x, y] of [
        ['onder', mx - bw / 2, k[1] + k[3] + LUCHT],
        ['boven', mx - bw / 2, k[1] - LUCHT - bh],
        ['rechts', k[0] + k[2] + LUCHT, my - bh / 2],
        ['links', k[0] - LUCHT - bw, my - bh / 2]
      ]) {
        const b = [klem(x, RAND, W - bw - RAND), klem(y, RAND, H - bh - RAND), bw, bh];
        const kosten =
          overlap(b, groter(k, 8)) * 1000 +
          (t ? overlap(b, t) * 20 + buiten(t, W, H) * 10 : 0) +
          buiten(k, W, H) * 1000 +
          (Math.abs(ay - 0.5) + Math.abs(ax - 0.5)) * 40 +
          (kant === 'onder' ? 0 : 5);
        if (!beste || kosten < beste.kosten) beste = { kosten, kant, b, k, tx, ty };
      }
    }

    const { b, k, kant, tx, ty } = beste;
    const camera = $('camera');
    camera.style.width = iw + 'px';
    camera.style.height = ih + 'px';
    if (direct) camera.style.transition = 'none';
    camera.style.transform = `translate(${tx}px, ${ty}px) scale(${schaal})`;
    if (direct) {
      void camera.offsetWidth;
      camera.style.transition = '';
    }
    // Klikplek: iets ruimer dan de knop, en met een vinger altijd goed te raken (44 px).
    const rx = Math.max(4, (44 - k[2]) / 2);
    const ry = Math.max(4, (44 - k[3]) / 2);
    const plek = $('plek').style;
    plek.left = k[0] - rx + 'px';
    plek.top = k[1] - ry + 'px';
    plek.width = k[2] + rx * 2 + 'px';
    plek.height = k[3] + ry * 2 + 'px';
    plek.setProperty('--groei-x', 1 + 26 / (k[2] + rx * 2));
    plek.setProperty('--groei-y', 1 + 26 / (k[3] + ry * 2));
    ballon.style.left = b[0] + 'px';
    ballon.style.top = b[1] + 'px';
    const punt = ballon.querySelector('i');
    punt.removeAttribute('style');
    const px = klem(k[0] + k[2] / 2 - b[0] - 7, 18, bw - 32) + 'px';
    const py = klem(k[1] + k[3] / 2 - b[1] - 7, 18, bh - 32) + 'px';
    Object.assign(
      punt.style,
      {
        onder: { top: '-6px', left: px },
        boven: { bottom: '-6px', left: px },
        rechts: { left: '-6px', top: py },
        links: { right: '-6px', top: py }
      }[kant]
    );
  }

  function klem(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }
  function groter(v, r) {
    return [v[0] - r, v[1] - r, v[2] + r * 2, v[3] + r * 2];
  }
  function samen(a, b) {
    const x = Math.min(a[0], b[0]);
    const y = Math.min(a[1], b[1]);
    return [x, y, Math.max(a[0] + a[2], b[0] + b[2]) - x, Math.max(a[1] + a[3], b[1] + b[3]) - y];
  }
  // Overlap van a en b, in procenten van het kleinste van de twee.
  function overlap(a, b) {
    const w = Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]);
    const h = Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]);
    return w > 0 && h > 0 ? (w * h * 100) / Math.min(a[2] * a[3], b[2] * b[3]) : 0;
  }
  // Hoeveel procent van v buiten het venster valt.
  function buiten(v, W, H) {
    return 100 - overlap(v, [0, 0, W, H]);
  }
})();
