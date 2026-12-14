// Vingerafdruk van wat er écht op een pagina staat, voor de wijzigingsdatum (lastmod) in sitemap.xml. Alleen de titel, de
// beschrijving en de tekst van de pagina zelf tellen mee. Menu, footer, opmaak, versienummers, datumregels en de blokken met
// links naar andere pagina's ("Lees ook", "Uit het blog") niet: anders lijkt na elke kleine wijziging de hele site nieuw
// en kunnen Google en Bing niet zien wat er echt veranderd is.
import { createHash } from 'node:crypto';

export function pageText(html) {
  const head = html.slice(0, html.indexOf('</head>'));
  const title = (head.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [, ''])[1];
  const desc = (head.match(/<meta\s[^>]*name="description"[^>]*>/) || [''])[0].replace(/[\s\S]*content="([^"]*)"[\s\S]*/, '$1');
  // De eerste <main>: op de startpagina's komt de app eronder, die verandert los van de tekst.
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/) || [, ''])[1]
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<nav class="post-more"[\s\S]*?<\/nav>/g, ' ')
    .replace(/<section class="site-related"[\s\S]*?<\/section>/g, ' ')
    .replace(/<p class="site-meta">[\s\S]*?<\/p>/g, ' ')
    .replace(/<time\b[\s\S]*?<\/time>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return `${title}|${desc}|${main}`.replace(/\s+/g, '');
}

export const pagePrint = html => createHash('sha1').update(pageText(html)).digest('hex').slice(0, 16);
