import { NAV_IDS, REDAI_WEB_URL, routeFor, getPageDef, otherLang } from '../config.mjs';
import { gcgMarkSvg, entityMark, GCG_PATHS } from './marks.mjs';

export function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return '&#39;';
    }
  });
}

export function arrowSvg(className = '') {
  return `<svg class="icon icon--arrow ${className}" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 12.5 12.5 3.5M5 3.5h7.5V11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>`;
}

export function statusTag(t, key, extraClass = '') {
  return `<span class="status status--${key}${extraClass ? ` ${extraClass}` : ''}">${esc(t.statusLabels[key])}</span>`;
}

export function sectionLabel(text, light = false) {
  return `<p class="sec-label${light ? ' sec-label--light' : ''}"><span class="sec-label-mark" aria-hidden="true"></span>${text}</p>`;
}

export function brandLockup(ctx, variant = 'header') {
  const { t, r } = ctx;
  return `<a class="brand brand--${variant}" href="${r('home')}" aria-label="${esc(t.ui.homeAria)}">
    ${gcgMarkSvg()}
    <span class="brand-text" aria-hidden="true">
      <span class="brand-name">${esc(t.brand.name)}</span>
      <span class="brand-sub">${esc(t.brand.descriptor)}</span>
    </span>
  </a>`;
}

export function langSwitch(ctx) {
  const { lang, pageId, t } = ctx;
  const target = otherLang(lang);
  const href = routeFor(pageId, target);
  const cells = ['en', 'es'].map((code) => {
    if (code === lang) {
      return `<span class="lang-cell is-current" aria-current="true" lang="${code}">${code.toUpperCase()}</span>`;
    }
    return `<a class="lang-cell" href="${href}" lang="${code}" hreflang="${code}" aria-label="${esc(t.switchAria)}">${code.toUpperCase()}</a>`;
  }).join('');
  return `<div class="lang-switch" role="group" aria-label="${esc(t.ui.language)}">${cells}</div>`;
}

function themeToggle(ctx) {
  const { t } = ctx;
  return `<button class="theme-toggle" type="button" data-theme-toggle data-label-dark="${esc(t.ui.themeToDark)}" data-label-light="${esc(t.ui.themeToLight)}" aria-label="${esc(t.ui.themeToDark)}" title="${esc(t.ui.themeToDark)}" aria-pressed="false">
        <span class="theme-icon theme-icon--moon" aria-hidden="true"><svg viewBox="0 0 20 20" focusable="false"><path d="M15.8 12.3A6.6 6.6 0 0 1 7.7 4.2a6.8 6.8 0 1 0 8.1 8.1Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></span>
        <span class="theme-icon theme-icon--sun" aria-hidden="true"><svg viewBox="0 0 20 20" focusable="false"><circle cx="10" cy="10" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2v2.2M10 15.8V18M2 10h2.2M15.8 10H18M4.3 4.3l1.6 1.6M14.1 14.1l1.6 1.6M15.7 4.3l-1.6 1.6M5.9 14.1l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg></span>
      </button>`;
}

function externalLabelSuffix(t) {
  return `<span class="sr-only"> (${esc(t.ui.externalSite)})</span>`;
}

export function header(ctx) {
  const { t, pageId, r } = ctx;
  const items = NAV_IDS.map((id) => {
    const current = id === pageId;
    return `<li class="nav-item">
      <a class="nav-link${current ? ' is-active' : ''}" href="${r(id)}"${current ? ' aria-current="page"' : ''}>
        <span class="nav-num" aria-hidden="true">${getPageDef(id).number}</span>
        <span class="nav-text">${esc(t.nav[id])}</span>
      </a>
    </li>`;
  }).join('');

  return `<header class="site-header" data-header data-open-label="${esc(t.ui.menuOpen)}" data-close-label="${esc(t.ui.menuClose)}">
    <div class="wrap header-inner">
      ${brandLockup(ctx)}
      <nav class="primary-nav" id="primary-nav" aria-label="${esc(t.ui.primaryNav)}">
        <ul class="nav-list">${items}</ul>
        <div class="nav-aside">
          <a class="nav-ext" href="${REDAI_WEB_URL}" target="_blank" rel="noopener noreferrer">
            <span>${esc(t.ui.redaiWeb)}</span>${arrowSvg()}${externalLabelSuffix(t)}
          </a>
          <p class="nav-note" aria-hidden="true">${esc(t.brand.name)} — ${esc(t.brand.descriptor)}</p>
        </div>
      </nav>
      <div class="header-tools">
        <a class="header-ext" href="${REDAI_WEB_URL}" target="_blank" rel="noopener noreferrer">
          <span>${esc(t.ui.redaiWeb)}</span>${arrowSvg()}${externalLabelSuffix(t)}
        </a>
        ${themeToggle(ctx)}
        ${langSwitch(ctx)}
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="${esc(t.ui.menuOpen)}" data-menu-toggle>
          <span class="menu-toggle-box" aria-hidden="true"><span></span><span></span></span>
        </button>
      </div>
    </div>
  </header>`;
}

export function footer(ctx) {
  const { t, r, currentYear } = ctx;
  const groupLinks = t.footer.groupLinks.map((item) =>
    `<li><a class="footer-link" href="${r(item.page, item.hash)}">${esc(item.label)}</a></li>`
  ).join('');
  const initiativeLinks = t.footer.initiativeLinks.map((item) => {
    if (item.external) {
      return `<li><a class="footer-link" href="${REDAI_WEB_URL}" target="_blank" rel="noopener noreferrer">${esc(item.label)} ${arrowSvg()}${externalLabelSuffix(t)}</a></li>`;
    }
    return `<li><a class="footer-link" href="${r(item.page, item.hash)}">${esc(item.label)}</a></li>`;
  }).join('');

  return `<footer class="site-footer surface-ink">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand-wrap">
          ${brandLockup(ctx, 'footer')}
        </div>
        <nav class="footer-nav" aria-label="${esc(t.ui.footerNav)}">
          <div class="footer-col">
            <p class="footer-heading">${esc(t.footer.groupTitle)}</p>
            <ul class="footer-list">${groupLinks}</ul>
          </div>
          <div class="footer-col">
            <p class="footer-heading">${esc(t.footer.initiativesTitle)}</p>
            <ul class="footer-list">${initiativeLinks}</ul>
          </div>
        </nav>
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">© ${currentYear} ${esc(t.footer.copyright)}</p>
        <a class="footer-top-link" href="#top"><span aria-hidden="true">↑</span> ${esc(t.ui.backToTop)}</a>
      </div>
    </div>
  </footer>`;
}

export function pageHead(ctx, { eyebrow, title, lede }) {
  return `<section class="page-head" aria-labelledby="page-title">
    <div class="wrap page-head-grid">
      <div class="page-head-main">
        <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"></span>${esc(eyebrow)}</p>
        <h1 class="page-title" id="page-title">${title}</h1>
      </div>
      <div class="page-head-aside">
        <p class="page-lede">${lede}</p>
      </div>
    </div>
  </section>`;
}

export function productHead(ctx, { head, mark }) {
  return `<section class="product-head surface-ink" aria-labelledby="page-title">
    <div class="wrap product-head-grid">
      <div class="product-head-copy">
        <p class="eyebrow eyebrow--light"><span class="eyebrow-mark" aria-hidden="true"></span>${esc(head.eyebrow)}</p>
        <h1 class="page-title page-title--light" id="page-title">${head.title}</h1>
        <p class="product-lede">${head.lede}</p>
      </div>
      <aside class="product-plate" aria-hidden="true">
        <span class="plate-code">${esc(head.plateCode)}</span>
        <div class="plate-mark">${entityMark(mark)}</div>
        <div class="plate-foot">
          <span>${esc(head.plateFoot[0])}</span>
          <span>${esc(head.plateFoot[1])}</span>
        </div>
      </aside>
    </div>
  </section>`;
}

export function metaStrip(t, items) {
  const cells = items.map((item) => `<div class="meta-cell">
      <dt>${esc(item.k)}</dt>
      <dd>${item.status ? statusTag(t, item.status) : esc(item.v)}</dd>
    </div>`).join('');
  return `<div class="meta-strip-wrap">
    <dl class="meta-strip wrap" data-reveal>${cells}</dl>
  </div>`;
}

export function nextLinks(ctx, items) {
  const { t, r } = ctx;
  const links = items.map((item, index) => `<a class="next-link" href="${r(item.page, item.hash)}">
      <span class="next-kicker"><span class="next-num">${String(index + 1).padStart(2, '0')}</span>${esc(item.kicker)}</span>
      <span class="next-title">${esc(item.title)} ${arrowSvg()}</span>
    </a>`).join('');
  return `<nav class="next-links" aria-label="${esc(t.ui.nextAria)}">
    <div class="wrap next-links-grid">${links}</div>
  </nav>`;
}

export function heroArtwork(t) {
  const hero = t.home.hero;
  return `<figure class="hero-art">
    <svg viewBox="0 0 420 360" role="img" aria-label="${esc(hero.artAlt)}" focusable="false">
      <rect width="420" height="360" fill="#171A15"/>
      <g transform="translate(62 124) scale(2)" fill="none" stroke-width="8" stroke-linecap="butt" stroke-linejoin="miter">
        <path d="${GCG_PATHS.g1}" stroke="#F3EFE5"/>
        <path d="${GCG_PATHS.c}" stroke="#C18B56"/>
        <path d="${GCG_PATHS.g2}" stroke="#F3EFE5"/>
      </g>
    </svg>
    <figcaption class="hero-art-caption">${esc(hero.artCaption)}</figcaption>
  </figure>`;
}
