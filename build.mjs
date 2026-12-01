// Assembles src/pages/*.html with the shared partials into the site root.
// Each page starts with a comment: <!-- title: ... | description: ... -->
// Run: node build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const src = 'src';
const SITE = 'https://fridgesight.com';
const partial = (name) => readFileSync(join(src, 'partials', name), 'utf8');
const head = partial('head.html');
const header = partial('header.html');
const footer = partial('footer.html');

for (const file of readdirSync(join(src, 'pages')).filter((f) => f.endsWith('.html'))) {
  const raw = readFileSync(join(src, 'pages', file), 'utf8');
  const meta = raw.match(/^<!--\s*title:\s*(.*?)\s*\|\s*description:\s*(.*?)\s*-->\s*/s);
  if (!meta) throw new Error(`${file}: missing title/description comment`);
  const body = raw.slice(meta[0].length);
  const path = file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, '');
  const html = head.replace(/{{title}}/g, meta[1]).replace(/{{description}}/g, meta[2]).replace(/{{url}}/g, SITE + path)
    + header + '\n<main id="main">\n' + body.trim() + '\n</main>\n\n' + footer;
  // The 404 page should never be indexed or claim a URL of its own.
  writeFileSync(file, file === '404.html'
    ? html.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">').replace(/<meta property="og:url"[^>]*>\n/, '')
    : html);
  console.log('built', file);
}

// Sitemap for search engines (404 is left out).
const pages = readdirSync(join(src, 'pages')).filter((f) => f.endsWith('.html') && f !== '404.html');
const urls = pages.map((f) => `  <url><loc>${SITE}${f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, '')}</loc></url>`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log('built sitemap.xml');
