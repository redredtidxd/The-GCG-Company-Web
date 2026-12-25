import path from 'node:path';
import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import {
  SITE_URL, SITE_URL_CONFIGURED, SITE_NAME, PAGE_DEFS, LANGS,
  getPageDef, pathFor, routeFor, absUrl, otherLang
} from '../src/config.mjs';
import { content } from '../src/content/index.mjs';
import { layout } from '../src/templates/layout.mjs';
import { renderHome } from '../src/templates/pages/home.mjs';
import { renderAbout } from '../src/templates/pages/about.mjs';
import { renderStudios } from '../src/templates/pages/studios.mjs';
import { renderOutnodeAi } from '../src/templates/pages/outnode-ai.mjs';
import { renderProjects } from '../src/templates/pages/projects.mjs';
import { renderContact } from '../src/templates/pages/contact.mjs';
import { buildImages } from './images.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const renderers = {
  home: renderHome,
  about: renderAbout,
  studios: renderStudios,
  outnodeAi: renderOutnodeAi,
  projects: renderProjects,
  contact: renderContact
};

function makeContext(lang, pageId, assetVersion) {
  const def = getPageDef(pageId);
  const t = content[lang];
  return {
    lang,
    otherLang: otherLang(lang),
    pageId,
    pageNumber: def.number,
    assets: {
      css: `/assets/styles.css?v=${assetVersion.css}`,
      js: `/assets/main.js?v=${assetVersion.js}`
    },
    t,
    otherT: content[otherLang(lang)],
    meta: t.meta[pageId],
    currentYear: new Date().getFullYear(),
    canonical: absUrl(pathFor(pageId, lang)),
    alternates: {
      en: absUrl(pathFor(pageId, 'en')),
      es: absUrl(pathFor(pageId, 'es'))
    },
    r: (id, hash = '') => routeFor(id, lang, hash),
    routeFor
  };
}

async function bundleCss() {
  const cssDir = path.join(root, 'src/assets/css');
  const files = (await readdir(cssDir)).filter((file) => file.endsWith('.css')).sort();
  if (!files.length) throw new Error('No CSS sources found.');
  const parts = await Promise.all(files.map(async (file) => {
    const css = await readFile(path.join(cssDir, file), 'utf8');
    return `/* ---- ${file} ---- */\n${css}`;
  }));
  return `/* The GCG Company — generated from src/assets/css/*.css */\n\n${parts.join('\n\n')}\n`;
}

function buildManifest() {
  return JSON.stringify({
    name: SITE_NAME,
    short_name: 'GCG',
    description: 'Independent technology and creative group.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f3efe5',
    theme_color: '#141611',
    icons: [
      { src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }
    ]
  }, null, 2) + '\n';
}

function buildSitemap() {
  const entries = PAGE_DEFS.map((def) => {
    const en = absUrl(pathFor(def.id, 'en'));
    const es = absUrl(pathFor(def.id, 'es'));
    const links = [
      `<xhtml:link rel="alternate" hreflang="en" href="${en}"/>`,
      `<xhtml:link rel="alternate" hreflang="es" href="${es}"/>`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`
    ].join('');
    return [en, es].map((url) => `  <url>\n    <loc>${url}</loc>${links}\n  </url>`).join('\n');
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
}

async function main() {
  await rm(dist, { recursive: true, force: true });
  await mkdir(path.join(dist, 'assets', 'fonts'), { recursive: true });

  // Static assets (CSS and JS get content-hash query versions for safe caching)
  await cp(path.join(root, 'src/assets/fonts'), path.join(dist, 'assets', 'fonts'), { recursive: true });
  const cssText = await bundleCss();
  const jsText = await readFile(path.join(root, 'src/assets/main.js'), 'utf8');
  const assetVersion = {
    css: createHash('sha256').update(cssText).digest('hex').slice(0, 10),
    js: createHash('sha256').update(jsText).digest('hex').slice(0, 10)
  };
  await writeFile(path.join(dist, 'assets', 'styles.css'), cssText, 'utf8');
  await writeFile(path.join(dist, 'assets', 'main.js'), jsText, 'utf8');

  // HTML pages
  const built = [];
  for (const lang of LANGS) {
    for (const def of PAGE_DEFS) {
      const render = renderers[def.id];
      if (!render) throw new Error(`Missing renderer for ${def.id}`);
      const ctx = makeContext(lang, def.id, assetVersion);
      const rendered = render(ctx);
      const html = layout(ctx, rendered);
      const route = pathFor(def.id, lang);
      const outFile = route === '/'
        ? path.join(dist, 'index.html')
        : path.join(dist, route.replace(/^\/|\/$/g, ''), 'index.html');
      await mkdir(path.dirname(outFile), { recursive: true });
      await writeFile(outFile, html, 'utf8');
      built.push({ page: def.id, lang, route, url: absUrl(route), file: path.relative(root, outFile) });
    }
  }

  // Generated files
  await writeFile(path.join(dist, 'site.webmanifest'), buildManifest(), 'utf8');
  await writeFile(path.join(dist, 'robots.txt'), SITE_URL_CONFIGURED
    ? `User-agent: *\nAllow: /\n\nSitemap: ${absUrl('/sitemap.xml')}\n`
    : 'User-agent: *\nAllow: /\n', 'utf8');
  if (SITE_URL_CONFIGURED) await writeFile(path.join(dist, 'sitemap.xml'), buildSitemap(), 'utf8');

  const images = await buildImages({ dist, content, pages: PAGE_DEFS, siteName: SITE_NAME });

  console.log(`Built ${built.length} HTML pages for ${LANGS.join(', ')}.`);
  console.log(`Generated ${images.og} Open Graph images and ${images.icons} icons.`);
  console.log(`Asset versions: css=${assetVersion.css} js=${assetVersion.js}`);
  console.log(SITE_URL_CONFIGURED
    ? `Site origin: ${SITE_URL}`
    : 'Site origin: not configured. Canonical, hreflang link tags, og:url, og:image, JSON-LD and sitemap.xml are omitted until SITE_URL is set.');
  built.forEach((item) => console.log(`  ${item.lang.toUpperCase()}  ${SITE_URL_CONFIGURED ? item.url : item.route}  ->  ${item.file}`));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
