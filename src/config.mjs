export const SITE_NAME = 'The GCG Company';

// Production origin. Set SITE_URL to the real public origin (for example
// SITE_URL=https://www.your-domain.com) when the domain exists. Until then the
// build treats the origin as not configured: canonical links, hreflang link
// tags, og:url, og:image, JSON-LD and sitemap.xml are not emitted, so a
// placeholder domain is never presented as an official URL.
// Reserved hosts (.example, .invalid, .test, localhost, example.com/net/org)
// also count as not set.
export const PLACEHOLDER_SITE_URL = 'https://thegcgcompany.example';

function resolveSiteUrl(raw) {
  const value = String(raw || '').trim().replace(/\/+$/, '');
  if (!value) return { url: PLACEHOLDER_SITE_URL, configured: false };
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`SITE_URL is not a valid URL: ${value}`);
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`SITE_URL must use http or https: ${value}`);
  }
  const host = parsed.hostname.toLowerCase();
  const reserved = /(^|\.)(example|invalid|localhost|test)$/.test(host)
    || /(^|\.)example\.(com|net|org)$/.test(host)
    || host === '127.0.0.1' || host === '[::1]' || host === '::1';
  return { url: value, configured: !reserved };
}

const resolvedSiteUrl = resolveSiteUrl(process.env.SITE_URL);
export const SITE_URL = resolvedSiteUrl.url;
export const SITE_URL_CONFIGURED = resolvedSiteUrl.configured;

// RedAI-Web: public alpha website of the RedAI-HQ studio.
export const REDAI_WEB_URL = 'https://redaiweb.duckdns.org/';

export const LANGS = ['en', 'es'];
export const DEFAULT_LANG = 'en';

export const PAGE_DEFS = [
  { id: 'home', en: '', es: 'es', number: '00' },
  { id: 'about', en: 'about', es: 'es/sobre-nosotros', number: '01' },
  { id: 'studios', en: 'studios', es: 'es/estudios', number: '02' },
  { id: 'outnodeAi', en: 'outnode-ai', es: 'es/outnode-ai', number: '03' },
  { id: 'projects', en: 'projects', es: 'es/proyectos', number: '04' },
  { id: 'contact', en: 'contact', es: 'es/contacto', number: '05' }
];

export const NAV_IDS = ['about', 'studios', 'outnodeAi', 'projects', 'contact'];

export function getPageDef(pageId) {
  const def = PAGE_DEFS.find((page) => page.id === pageId);
  if (!def) throw new Error(`Unknown page: ${pageId}`);
  return def;
}

export function pathFor(pageId, lang) {
  const def = getPageDef(pageId);
  const slug = def[lang];
  if (slug === undefined) throw new Error(`No ${lang} slug for page: ${pageId}`);
  return slug === '' ? '/' : `/${slug}/`;
}

export function routeFor(pageId, lang, hash = '') {
  return `${pathFor(pageId, lang)}${hash ? `#${hash}` : ''}`;
}

export function absUrl(pathname) {
  return `${SITE_URL}${pathname}`;
}

export function otherLang(lang) {
  return lang === 'en' ? 'es' : 'en';
}
