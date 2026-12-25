// node build.mjs            -> dist/   the real site, one folder per page
// node build.mjs --links    prints each city's service links for its Google listing
// node build.mjs --preview  -> preview/index.html   the whole site in one file, for review
import { mkdir, writeFile, readFile, cp, rm } from 'node:fs/promises';
import { site } from './src/data/site.mjs';
import { pages, notFound, clientData, serviceLinks, esc } from './src/pages.mjs';

const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const seen = new Set();
for (const p of pages) { if (seen.has(p.path) || seen.has(p.title)) throw Error('Duplicate page or title: ' + p.path); seen.add(p.path).add(p.title); }
for (const p of pages) for (const [, u] of p.html.matchAll(/href="(\/[^"]*)"/g)) if (!seen.has(u.split('#')[0])) throw Error(`${p.path} links to missing ${u}`);

if (process.argv.includes('--links')) {
  for (const c of serviceLinks) console.log(`\n${c.city}  ${c.phone}\n` + c.links.map(([n, u]) => `  ${n.padEnd(26)}${u}`).join('\n'));
} else if (process.argv.includes('--preview')) {
  const css = await readFile('public/style.css', 'utf8'), js = await readFile('public/app.js', 'utf8');
  let style = css;
  for (const m of new Set(css.match(/\/fonts\/[\w-]+\.woff2/g))) style = style.replaceAll(m, 'data:font/woff2;base64,' + (await readFile('public' + m)).toString('base64'));
  const key = (u) => (u === '/' ? 'home' : u.replace(/^\/|\/$/g, '').replace(/\//g, '--'));
  const link = (h) => h.replace(/(?<![-\w])href="(\/[^"#]*)(?:#([\w-]+))?"/g, (_, u, a) => `href="#${key(u)}"${a ? ` data-at="${a}"` : ''}`);
  const map = Object.fromEntries(pages.map((p) => [key(p.path), { t: p.title, h: link(p.html) }]));
  await mkdir('preview', { recursive: true });
  await writeFile('preview/index.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Pest control site preview</title><meta name="claude:search" content="A clickable preview of a pest control website. Open rooms in a night-time cutaway house to see which pest hides there, browse services, and visit sample city pages with their own phone numbers. Deep teal, butter yellow and red-orange, with drawn insects. Also called a website mockup or landing page prototype."><meta name="viewport" content="width=device-width,initial-scale=1"><style>${style}</style></head><body><div id="app">${map.home.h}</div><script>window.DATA=${json(clientData)};window.PAGES=${json(map)}</script><script>${js}</script></body></html>`);
  console.log('preview/index.html,', pages.length, 'pages');
} else {
  await rm('dist', { recursive: true, force: true });
  const doc = (p) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}"><link rel="canonical" href="${site.url + p.path}">${site.sample || p === notFound ? '<meta name="robots" content="noindex">' : ''}<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${site.url + p.path}"><meta property="og:type" content="website"><meta name="theme-color" content="#0f4247"><link rel="preload" href="/fonts/gabarito-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css">${p.schema.length ? `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': p.schema })}</script>` : ''}</head><body><div id="app">${p.html}</div><script>window.DATA=${json(clientData)}</script><script src="/app.js" defer></script></body></html>`;
  await cp('public', 'dist', { recursive: true });
  for (const p of pages) { await mkdir('dist' + p.path, { recursive: true }); await writeFile(`dist${p.path}index.html`, doc(p)); }
  await writeFile('dist/404.html', doc(notFound));
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${site.url + p.path}</loc></url>`).join('')}</urlset>`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
  console.log('dist/,', pages.length, 'pages');
}
