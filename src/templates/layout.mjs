import { SITE_URL, SITE_URL_CONFIGURED, absUrl } from '../config.mjs';
import { esc, header, footer } from './components.mjs';

function structuredData(ctx, canonical, ogImage) {
  const { lang, t, meta } = ctx;
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'The GCG Company',
        url: `${SITE_URL}/`,
        description: t.brand.descriptor,
        logo: {
          '@type': 'ImageObject',
          url: absUrl('/assets/icon-512.png'),
          width: 512,
          height: 512
        }
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_URL}/`,
        name: 'The GCG Company',
        inLanguage: ['en', 'es'],
        publisher: { '@id': orgId }
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: meta.title,
        description: meta.description,
        inLanguage: lang,
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImage,
          width: 1200,
          height: 630
        }
      }
    ]
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function layout(ctx, { body, noindex = false }) {
  const { lang, pageId, t, meta, canonical, alternates } = ctx;
  const ogImage = absUrl(`/assets/og/${pageId}-${lang}.png`);
  const jsonLd = structuredData(ctx, canonical, ogImage);

  // Absolute URLs are only emitted when a public SITE_URL is configured.
  const urlMeta = SITE_URL_CONFIGURED
    ? `\n  <link rel="canonical" href="${canonical}">\n  <link rel="alternate" hreflang="en" href="${alternates.en}">\n  <link rel="alternate" hreflang="es" href="${alternates.es}">\n  <link rel="alternate" hreflang="x-default" href="${alternates.en}">`
    : '';
  const socialMeta = SITE_URL_CONFIGURED
    ? `\n  <meta property="og:url" content="${canonical}">\n  <meta property="og:image" content="${ogImage}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="${esc(meta.ogAlt || meta.title)}">\n  <meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:title" content="${esc(meta.title)}">\n  <meta name="twitter:description" content="${esc(meta.description)}">\n  <meta name="twitter:image" content="${ogImage}">`
    : `\n  <meta name="twitter:card" content="summary">\n  <meta name="twitter:title" content="${esc(meta.title)}">\n  <meta name="twitter:description" content="${esc(meta.description)}">`;
  const jsonLdScript = SITE_URL_CONFIGURED ? `\n  <script type="application/ld+json">${jsonLd}</script>` : '';

  return `<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  ${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow">'}${urlMeta}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/icon-180.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#f3efe5">
  <meta name="color-scheme" content="light dark">
  <script>(function(){try{var s=localStorage.getItem('gcg-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();</script>
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="The GCG Company">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta property="og:locale:alternate" content="${t.otherOgLocale}">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">${socialMeta}
  <link rel="preload" href="/assets/fonts/archivo-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/source-serif-4-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${ctx.assets.css}">${jsonLdScript}
</head>
<body id="top" class="page page--${pageId}">
  <a class="skip-link" href="#main">${esc(t.ui.skip)}</a>
  ${header(ctx)}
  <main id="main" tabindex="-1" class="page-main">
${body}
  </main>
  ${footer(ctx)}
  <script src="${ctx.assets.js}" defer></script>
</body>
</html>
`;
}
