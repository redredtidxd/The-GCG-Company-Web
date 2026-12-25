import { REDAI_WEB_URL } from '../../config.mjs';
import { esc, pageHead, sectionLabel, statusTag, arrowSvg, nextLinks } from '../components.mjs';
import { entityMark } from '../marks.mjs';

function studioMeta(t, items) {
  return items.map((item) => `<div class="studio-meta-row">
      <dt>${esc(item.k)}</dt>
      <dd>${item.status ? statusTag(t, item.status) : esc(item.v)}</dd>
    </div>`).join('');
}

export function renderStudios(ctx) {
  const { t, r } = ctx;
  const p = t.studios;

  const anchors = p.anchors.items.map((item) =>
    `<li><a class="anchor-link" href="${item.href}">${esc(item.label)}</a></li>`
  ).join('');

  const initiativeRows = p.redai.initiatives.map((row) => {
    const href = row.external ? REDAI_WEB_URL : r(row.page, row.hash);
    const externalAttrs = row.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    const externalNote = row.external ? `<span class="sr-only"> (${esc(t.ui.externalSite)})</span>` : '';
    return `<a class="entity-row entity-row--initiative" href="${href}"${externalAttrs} data-reveal>
      <span class="entity-num" aria-hidden="true">${row.num}</span>
      <span class="entity-id">
        ${entityMark(row.mark)}
        <span class="entity-text">
          <span class="entity-name">${esc(row.name)}${externalNote}</span>
          <span class="entity-kind">${esc(row.kind)}</span>
        </span>
      </span>
      <span class="entity-desc">${esc(row.desc)}</span>
      <span class="entity-status">${statusTag(t, row.status)}</span>
      <span class="entity-arrow" aria-hidden="true">${arrowSvg()}</span>
    </a>`;
  }).join('');

  const areaRows = p.future.areas.map((area, index) => `<li class="area-row">
      <span class="area-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="area-name">${esc(area)}</span>
    </li>`).join('');

  const statusItems = t.statusKey.items.map((item, index) => `<li class="status-key-item" data-reveal>
      <span class="status-key-num" aria-hidden="true">0${index + 1}</span>
      ${statusTag(t, item.key)}
      <p class="status-key-desc">${esc(item.desc)}</p>
    </li>`).join('');

  const body = `
    ${pageHead(ctx, p.head)}

    <nav class="anchor-nav" aria-label="${esc(t.ui.onThisPage)}">
      <div class="wrap anchor-nav-inner">
        <span class="anchor-label">${esc(t.ui.onThisPage)}</span>
        <ul class="anchor-list">${anchors}</ul>
      </div>
    </nav>

    <section class="section studio-block studio-block--active" id="redai-hq" aria-labelledby="redai-title">
      <div class="wrap grid-12 studio-grid">
        <aside class="studio-id" data-reveal>
          <p class="studio-index">${esc(p.redai.index)}</p>
          ${entityMark('redai')}
          <h2 class="studio-name" id="redai-title">${esc(p.redai.name)}</h2>
          <p class="studio-tagline">${esc(p.redai.tagline)}</p>
          <dl class="studio-meta">${studioMeta(t, p.redai.meta)}</dl>
        </aside>
        <div class="studio-detail">
          <div class="prose prose--large studio-prose" data-reveal>
            <p>${esc(p.redai.p1)}</p>
            <p>${esc(p.redai.p2)}</p>
          </div>
          <div class="initiative-block">
            <h3 class="sub-head" data-reveal>${esc(p.redai.initiativesTitle)}</h3>
            <div class="entity-list entity-list--initiatives">${initiativeRows}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section surface-paper-deep future-fields" id="future-divisions" aria-labelledby="future-title">
      <div class="wrap grid-12">
        <div class="future-label">${sectionLabel(p.future.label)}</div>
        <div class="future-main">
          <h2 class="display-2" id="future-title" data-reveal>${p.future.title}</h2>
          <div class="prose prose--large future-prose" data-reveal>
            <p>${esc(p.future.p1)}</p>
          </div>
          <h3 class="sub-head" data-reveal>${esc(p.future.areasTitle)}</h3>
          <ol class="area-list field-list" data-reveal>${areaRows}</ol>
          <p class="future-note" data-reveal>${esc(p.future.note)}</p>
        </div>
      </div>
    </section>

    <section class="section studio-status" id="status-key" aria-labelledby="status-key-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-top">${sectionLabel(t.statusKey.label)}</div>
          <div class="section-head-main">
            <h2 class="display-2" id="status-key-title" data-reveal>${t.statusKey.title}</h2>
            <p class="section-note" data-reveal>${esc(t.statusKey.note)}</p>
          </div>
        </div>
        <ol class="status-key-list">${statusItems}</ol>
      </div>
    </section>

    ${nextLinks(ctx, p.next)}
  `;

  return { body };
}
