import path from 'node:path';
import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import { SITE_URL, SITE_URL_CONFIGURED, REDAI_WEB_URL, PAGE_DEFS, LANGS, NAV_IDS, pathFor, absUrl, otherLang } from '../src/config.mjs';
import { content } from '../src/content/index.mjs';
import { esc } from '../src/templates/components.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const errors = [];
const warnings = [];
let checks = 0;

function ok(condition, message) {
  checks += 1;
  if (!condition) errors.push(message);
  return condition;
}

async function exists(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full));
    else out.push(full);
  }
  return out;
}

function pageFile(route) {
  return route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.replace(/^\/|\/$/g, ''), 'index.html');
}

function stripNonContent(html) {
  return html
    .replace(/<div class="lang-switch"[\s\S]*?<\/div>/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

const htmlCache = new Map();
async function loadTarget(route) {
  const file = pageFile(route);
  if (!(await exists(file))) return null;
  if (!htmlCache.has(file)) htmlCache.set(file, await readFile(file, 'utf8'));
  return htmlCache.get(file);
}

async function main() {
  if (!(await exists(path.join(dist, 'assets/styles.css')))) {
    throw new Error('dist is missing. Run "npm run build" first.');
  }

  const expected = [];
  for (const lang of LANGS) {
    for (const def of PAGE_DEFS) expected.push({ lang, id: def.id, route: pathFor(def.id, lang) });
  }

  // 1. Files exist
  for (const item of expected) {
    ok(await exists(pageFile(item.route)), `Missing page file for ${item.lang}/${item.id}: ${item.route}`);
  }

  // 2. Per-page checks
  for (const item of expected) {
    const { lang, id, route } = item;
    const t = content[lang];
    const meta = t.meta[id];
    const html = await loadTarget(route);
    if (!html) continue;
    const label = `${lang}/${id} (${route})`;
    const canonical = absUrl(route);
    const other = otherLang(lang);
    const otherRoute = pathFor(id, other);
    const ogImage = absUrl(`/assets/og/${id}-${lang}.png`);

    ok(html.startsWith('<!doctype html>'), `${label}: missing doctype`);
    ok(new RegExp(`<html lang="${lang}" dir="ltr"`).test(html), `${label}: wrong html lang/dir`);
    ok((html.match(/<h1\b/g) || []).length === 1, `${label}: expected exactly one h1`);

    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '';
    ok(title === esc(meta.title), `${label}: <title> does not match content meta`);

    const desc = html.match(/<meta name="description" content="([^"]*)">/)?.[1] || '';
    ok(desc === esc(meta.description), `${label}: description does not match content meta`);
    ok(desc.length >= 70 && desc.length <= 185, `${label}: description length ${desc.length} outside 70–185`);

    ok(html.includes(`<meta property="og:title" content="${esc(meta.title)}">`), `${label}: og:title mismatch`);
    ok(html.includes(`<meta property="og:description" content="${esc(meta.description)}">`), `${label}: og:description mismatch`);
    ok(html.includes(`<meta property="og:locale" content="${t.ogLocale}">`), `${label}: og:locale mismatch`);
    ok(html.includes(`<meta property="og:locale:alternate" content="${t.otherOgLocale}">`), `${label}: og:locale:alternate mismatch`);

    if (SITE_URL_CONFIGURED) {
      ok(html.includes(`<link rel="canonical" href="${canonical}">`), `${label}: canonical mismatch`);
      ok(html.includes(`<link rel="alternate" hreflang="en" href="${absUrl(pathFor(id, 'en'))}">`), `${label}: hreflang en mismatch`);
      ok(html.includes(`<link rel="alternate" hreflang="es" href="${absUrl(pathFor(id, 'es'))}">`), `${label}: hreflang es mismatch`);
      ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${absUrl(pathFor(id, 'en'))}">`), `${label}: hreflang x-default mismatch`);
      ok(html.includes(`<meta property="og:url" content="${canonical}">`), `${label}: og:url mismatch`);
      ok(html.includes(`<meta property="og:image" content="${ogImage}">`), `${label}: og:image mismatch`);
      ok(html.includes('<meta name="twitter:card" content="summary_large_image">'), `${label}: twitter card missing`);
      ok(await exists(path.join(dist, 'assets/og', `${id}-${lang}.png`)), `${label}: OG image file missing`);
      ok(ogImage.startsWith(SITE_URL), `${label}: OG image is not absolute under SITE_URL`);

      // JSON-LD
      const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
      try {
        const data = JSON.parse(ld || '');
        ok(data['@context'] === 'https://schema.org' && Array.isArray(data['@graph']) && data['@graph'].length === 3, `${label}: JSON-LD graph unexpected`);
      } catch {
        ok(false, `${label}: JSON-LD is not valid JSON`);
      }
    } else {
      // Without a public origin, absolute-URL metadata must stay out of the pages.
      ok(!html.includes('rel="canonical"'), `${label}: canonical must be omitted while SITE_URL is not configured`);
      ok(!html.includes('rel="alternate"'), `${label}: hreflang links must be omitted while SITE_URL is not configured`);
      ok(!html.includes('og:url'), `${label}: og:url must be omitted while SITE_URL is not configured`);
      ok(!html.includes('og:image'), `${label}: og:image must be omitted while SITE_URL is not configured`);
      ok(!html.includes('twitter:image'), `${label}: twitter:image must be omitted while SITE_URL is not configured`);
      ok(!html.includes('summary_large_image'), `${label}: large social card must be omitted while SITE_URL is not configured`);
      ok(!html.includes('application/ld+json'), `${label}: JSON-LD must be omitted while SITE_URL is not configured`);
    }

    // Language switch target
    const switchHref = html.match(/<a class="lang-cell" href="([^"]+)"/)?.[1];
    ok(switchHref === otherRoute, `${label}: language switch goes to ${switchHref}, expected ${otherRoute}`);
    ok((html.match(/class="lang-cell is-current"/g) || []).length === 1, `${label}: expected one current language cell`);

    // Primary navigation: every page present with the right language, active item marked
    for (const navId of NAV_IDS) {
      const href = pathFor(navId, lang);
      ok(html.includes(`href="${href}"`), `${label}: missing link to ${href}`);
    }
    const currentCount = (html.match(/aria-current="page"/g) || []).length;
    if (id === 'home') ok(currentCount === 0, `${label}: home should not mark a primary nav item current`);
    else {
      ok(currentCount === 1, `${label}: expected one aria-current="page", found ${currentCount}`);
      ok(new RegExp(`aria-current="page">\\s*<span class="nav-num"[^>]*>\\d+</span>\\s*<span class="nav-text">`).test(html), `${label}: aria-current is not on the primary nav link`);
    }

    // Language mixing guard: strip switch labels and scripts, then look for wrong-language interface strings
    const visible = stripNonContent(html);
    if (lang === 'en') {
      for (const phrase of ['>Sobre nosotros<', '>Estudios<', '>Proyectos<', '>Contacto<', '>Ver el ', '>Volver arriba<']) {
        ok(!visible.includes(phrase), `${label}: Spanish interface string found on English page: ${phrase}`);
      }
    } else {
      for (const phrase of ['>About<', '>Studios<', '>Projects<', '>Contact<', '>Back to top<', '>View the ', '>Read more<']) {
        ok(!visible.includes(phrase), `${label}: English interface string found on Spanish page: ${phrase}`);
      }
    }

    // Placeholder / serialization leaks
    for (const bad of ['undefined', 'NaN', '[object Object]']) {
      ok(!visible.includes(bad), `${label}: serialization leak "${bad}"`);
    }

    // Removed terms and new interface controls
    const lowerVisible = visible.toLowerCase();
    for (const bad of ['gims', 'gcg studios', 'interim', 'provisional']) {
      ok(!lowerVisible.includes(bad), `${label}: removed term found in page: "${bad}"`);
    }
    for (const bad of ['to be confirmed', 'por confirmar', 'placeholder', 'marcador']) {
      ok(!lowerVisible.includes(bad), `${label}: placeholder wording found in page: "${bad}"`);
    }
    ok(!/gims/i.test(html), `${label}: removed term found in markup: Gims`);
    ok(html.includes('data-theme-toggle'), `${label}: theme toggle missing`);
    ok(html.includes('gcg-theme'), `${label}: initial theme script missing`);
    const extLinks = html.split(`href="${REDAI_WEB_URL}"`).length - 1;
    ok(extLinks >= 2, `${label}: expected RedAI-Web links in header and footer`);

    // Duplicate IDs
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dupes = ids.filter((value, index) => ids.indexOf(value) !== index);
    ok(dupes.length === 0, `${label}: duplicate ids: ${[...new Set(dupes)].join(', ')}`);

    // Internal links, assets and anchors
    const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((m) => decodeEntities(m[1]));
    for (const ref of refs) {
      if (ref.startsWith('http://') || ref.startsWith('https://')) {
        ok(ref.startsWith(SITE_URL) || ref.startsWith(REDAI_WEB_URL), `${label}: unexpected external URL in href/src: ${ref}`);
        continue;
      }
      if (ref.startsWith('mailto:') || ref.startsWith('tel:')) {
        ok(false, `${label}: contact link must not exist without supplied data: ${ref}`);
        continue;
      }
      if (ref.startsWith('#')) {
        const anchor = ref.slice(1);
        ok(ids.includes(anchor), `${label}: missing same-page anchor #${anchor}`);
        continue;
      }
      if (ref.startsWith('/assets/') || ref === '/site.webmanifest') {
        const assetPath = ref.split('#')[0].split('?')[0].replace(/^\//, '');
        ok(await exists(path.join(dist, assetPath)), `${label}: missing asset ${ref}`);
        continue;
      }
      ok(ref.startsWith('/'), `${label}: unexpected relative link ${ref}`);
      const [pathname, hash] = ref.split('#');
      const target = await loadTarget(pathname);
      ok(Boolean(target), `${label}: broken internal link ${ref}`);
      if (target && hash) {
        const targetIds = [...target.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
        ok(targetIds.includes(hash), `${label}: missing anchor #${hash} in ${pathname}`);
      }
    }

    if (id === 'contact') {
      const c = content[lang].contact.channels;
      ok(visible.includes(esc(c.title)), `contact (${lang}): contact notice title missing`);
      ok(visible.includes(esc(c.intro)), `contact (${lang}): contact notice text missing`);
      ok(!/<form\b|<input\b|<textarea\b/i.test(html), `contact (${lang}): form element must not be present`);
    }
  }

  // 3. CSS asset URLs
  const css = await readFile(path.join(dist, 'assets/styles.css'), 'utf8');
  const cssUrls = [...css.matchAll(/url\((['"]?)([^'")]+)\1\)/g)].map((m) => m[2]);
  for (const url of cssUrls) {
    if (url.startsWith('data:')) continue;
    ok(url.startsWith('/assets/'), `CSS: unexpected url ${url}`);
    ok(await exists(path.join(dist, url.replace(/^\//, ''))), `CSS: missing asset ${url}`);
  }

  // 4. Sitemap + robots + manifest
  const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
  if (SITE_URL_CONFIGURED) {
    const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const expectedUrls = expected.map((item) => absUrl(item.route));
    ok(locs.length === expected.length, `sitemap: expected ${expected.length} URLs, found ${locs.length}`);
    for (const url of expectedUrls) ok(locs.includes(url), `sitemap: missing ${url}`);
    for (const loc of locs) {
      ok(loc.startsWith(SITE_URL), `sitemap: URL outside SITE_URL: ${loc}`);
      const route = loc.slice(SITE_URL.length) || '/';
      ok(Boolean(await loadTarget(route)), `sitemap: URL has no generated page: ${loc}`);
    }
    ok((sitemap.match(/hreflang="x-default"/g) || []).length === expected.length, 'sitemap: hreflang annotation count mismatch');
    ok(robots.includes(`Sitemap: ${absUrl('/sitemap.xml')}`), 'robots.txt: sitemap URL missing');
  } else {
    ok(!(await exists(path.join(dist, 'sitemap.xml'))), 'sitemap.xml: must not exist while SITE_URL is not configured');
    ok(!robots.includes('Sitemap:'), 'robots.txt: sitemap line must be omitted while SITE_URL is not configured');
    const textFiles = (await walk(dist)).filter((file) => /\.(html|xml|txt|webmanifest|css|js|json)$/i.test(file));
    for (const file of textFiles) {
      const text = await readFile(file, 'utf8');
      ok(!text.includes(SITE_URL), `dist: placeholder origin leaked into ${path.relative(dist, file)}`);
    }
  }

  const manifest = JSON.parse(await readFile(path.join(dist, 'site.webmanifest'), 'utf8'));
  ok(manifest.name === 'The GCG Company', 'manifest: name mismatch');
  for (const icon of manifest.icons) ok(await exists(path.join(dist, icon.src.replace(/^\//, ''))), `manifest: missing icon ${icon.src}`);
  ok(await exists(path.join(dist, 'assets/favicon.svg')), 'favicon.svg missing');
  for (const size of [32, 180, 192, 512]) ok(await exists(path.join(dist, `assets/icon-${size}.png`)), `icon-${size}.png missing`);

  // 5. Expected total HTML pages (only generated site pages, no stray debug files)
  const allHtml = (await walk(dist)).filter((file) => file.endsWith('.html'));
  ok(allHtml.length === expected.length, `dist: expected ${expected.length} HTML files, found ${allHtml.length}`);

  // Report
  console.log(`Checked ${expected.length} pages, ${checks} assertions.`);
  console.log(`Internal links/anchors, CSS assets, icons, OG images, robots and manifest verified.`);
  console.log(SITE_URL_CONFIGURED
    ? `Site origin: ${SITE_URL} (canonical, hreflang, social URLs, JSON-LD and sitemap verified).`
    : 'Site origin: not configured (canonical, hreflang, social URLs, JSON-LD and sitemap are absent by design).');
  if (warnings.length) {
    console.log(`\nWarnings (${warnings.length}):`);
    warnings.forEach((warning) => console.log(`  - ${warning}`));
  }
  if (errors.length) {
    console.error(`\nFailures (${errors.length}):`);
    errors.forEach((error) => console.error(`  - ${error}`));
    process.exit(1);
  }
  console.log('Result: PASS');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
