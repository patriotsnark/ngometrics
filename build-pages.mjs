/* Writes a real page for every NGO and section, in English and in Indonesian (under id/), plus sitemap.xml and 404.html,
   so Google can find each one. Run it again after every change to data.js, app.js or index.html:  node build-pages.mjs
   The pages come from app.js itself, so names and scores are always the same as on the site. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const SITE = (process.env.SITE_URL || 'https://patriotsnark.github.io/ngometrics').replace(/\/+$/, ''), ROOT = new URL(SITE).pathname.replace(/\/*$/, '/');
const dir = import.meta.dirname, rd = f => fs.readFileSync(path.join(dir, f), 'utf8');

/* just enough of a browser for app.js to draw its pages */
const els = {}, el = () => ({ innerHTML: '', value: '', dataset: {}, style: {}, classList: { remove() { }, toggle() { } }, setAttribute() { }, nextElementSibling: {} });
const $ = s => els[s] ??= el(), tpl0 = rd('index.html');
$('base').getAttribute = () => ROOT; $('.brand').innerHTML = tpl0.match(/<a class="brand"[^>]*>([\s\S]*?)<\/a>/)[1];
const html = { lang: 'en', dataset: { k: 'home' } }, win = { document: { documentElement: html, querySelector: $, querySelectorAll: () => [] }, location: { hash: '' }, addEventListener() { }, scrollTo() { }, console };
vm.createContext(win); vm.runInContext(rd('data.js'), win); const src = rd('app.js');
vm.runInContext(src.slice(0, src.indexOf("const old = location.hash")) + '\nglobalThis.X = { about, draw, NGOS, pages, set lang(v) { L = v; } };', win);
const X = win.X, keys = ['home', ...Object.keys(X.pages).filter(k => !/^(home|profile)$/.test(k)), ...X.NGOS.map(n => n.id)];
if (new Set(keys).size !== keys.length || keys.some(k => /^(id|logos)$/.test(k))) throw Error('two pages share one address');

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), rel = (k, l) => (l ? 'id/' : '') + (k === 'home' ? '' : k + '/');
const alts = k => [['en', 0], ['id', 1], ['x-default', 0]].map(([h, l]) => [h, `${SITE}/${rel(k, l)}`]);
const fill = (h, id, x) => h.replace(new RegExp(`(<(\\w+)[^>]* id="${id}"[^>]*>)(</\\2>)`), (_, a, t, b) => a + x + b);
const made = [];
for (const l of [0, 1]) for (const k of keys) {
  X.lang = l; html.dataset.k = k; for (const i of ['tb', 'cl', 'ct', 'sl']) $('#' + i).innerHTML = '';
  $('#fl [aria-pressed=true]').dataset = { f: '' }; X.draw();
  let main = $('#main').innerHTML; for (const i of ['tb', 'cl', 'ct', 'sl']) if ($('#' + i).innerHTML) main = fill(main, i, $('#' + i).innerHTML);
  const [title, desc] = X.about(k), url = `${SITE}/${rel(k, l)}`, n = X.NGOS.find(n => n.id === k), name = n ? (l && n.nameId || n.name) : title.split(' | ')[0];
  const ld = k === 'home' ? { '@context': 'https://schema.org', '@type': 'WebSite', name: 'NGOMetrics', alternateName: ['NGOWatch Indonesia', 'NGO Watch Indonesia', 'NGOMetrics by Patriot Snark'], url: SITE + '/', inLanguage: ['en', 'id'], publisher: { '@type': 'Organization', name: 'Patriot Snark', url: new URL('/', SITE).href } }
    : { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['NGOMetrics', rel('home', l)], ...(n ? [[l ? 'LSM' : 'NGOs', rel('ngos', l)]] : []), [name, rel(k, l)]].map(([a, u], i) => ({ '@type': 'ListItem', position: i + 1, name: a, item: `${SITE}/${u}` })) };
  const seo = `<!--page--><base href="${ROOT}"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">${alts(k).map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join('')}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}/og.png"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script><!--/page-->`;
  const out = tpl0.replace(/<html[^>]*>/, `<html lang="${l ? 'id' : 'en'}" data-k="${k}">`).replace(/<!--page-->[\s\S]*?<!--\/page-->/, () => seo)
    .replace(/(<a class="brand" href=")[^"]*/, (_, a) => a + ROOT + rel('home', l)).replace(/(<nav id="nav"[^>]*>)[\s\S]*?<\/nav>/, (_, a) => a + $('#nav').innerHTML + '</nav>')
    .replace(/<main id="main">[\s\S]*<\/main>/, () => `<main id="main">${main}</main>`).replace(/<footer id="foot">[\s\S]*<\/footer>/, () => `<footer id="foot">${$('#foot').innerHTML}</footer>`);
  const f = path.join(dir, rel(k, l), 'index.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, out); made.push([k, url]);
}
fs.writeFileSync(path.join(dir, '404.html'), rd('index.html').replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | NGOMetrics</title><meta name="robots" content="noindex">').replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '').replace(/<script type="application[\s\S]*?<\/script>/, '')
  .replace(/<main id="main">[\s\S]*<\/main>/, `<main id="main"><div class="hd"><div class="in"><div><h1>Page not found</h1><p>Halaman tidak ditemukan. <a style="color:inherit" href="${ROOT}ngos/">See all NGOs</a> / <a style="color:inherit" href="${ROOT}id/ngos/">Lihat semua LSM</a></p></div></div></div></main>`).replace(/<script src=[\s\S]*?<\/script>/g, ''));
const day = new Date(Math.max(...['data.js', 'app.js'].map(f => fs.statSync(path.join(dir, f)).mtimeMs)) + 252e5).toISOString().slice(0, 10);
fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${made.map(([k, u]) => `<url><loc>${u}</loc><lastmod>${day}</lastmod>${alts(k).map(([h, v]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${v}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
console.log(`${made.length} pages`);
