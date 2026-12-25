import { esc, productHead, metaStrip, sectionLabel, statusTag, arrowSvg, nextLinks } from '../components.mjs';
import { entityMark } from '../marks.mjs';

export function renderOutnodeAi(ctx) {
  const { t } = ctx;
  const p = t.outnodeAi;

  const counts = { existing: 0, creation: 0, listed: 0 };
  p.nseries.models.forEach((model) => { counts[model.stage] += 1; });
  const total = p.nseries.models.length;
  const summary = p.nseries.note
    .replace('{total}', String(total))
    .replace('{existing}', String(counts.existing))
    .replace('{creation}', String(counts.creation))
    .replace('{listed}', String(counts.listed));

  const seriesRows = p.series.map((item) => `<li class="series-row" data-reveal>
      <span class="series-code" aria-hidden="true">${esc(item.num)}</span>
      <div class="series-main">
        <h3 class="series-name">${esc(item.name)}</h3>
        <span class="series-role">${esc(item.role)}</span>
      </div>
      <p class="series-desc">${esc(item.desc)}</p>
      <div class="series-aside">
        ${item.status ? `<span class="model-tag model-tag--${item.status}">${esc(t.statusLabels[item.status])}</span>` : ''}
        ${item.href ? `<a class="series-link" href="${item.href}"><span>${esc(item.linkLabel)}</span>${arrowSvg()}</a>` : ''}
        <span class="series-note">${esc(item.note)}</span>
      </div>
    </li>`).join('');

  const modelRows = p.nseries.models.map((model, index) => `<li class="nseries-item" data-reveal>
      <span class="nseries-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="nseries-name">${esc(model.name)}</span>
      <span class="nseries-stage"><span class="model-tag model-tag--${model.stage}">${esc(t.statusLabels[model.stage])}</span></span>
    </li>`).join('');

  const chatFacts = p.chat.facts.map((fact) => `<div class="fact">
      <dt>${esc(fact.k)}</dt>
      <dd>${fact.status ? statusTag(t, fact.status) : esc(fact.v)}</dd>
    </div>`).join('');

  const confirmed = p.status.confirmed.map((item) => `<li>${esc(item)}</li>`).join('');
  const pending = p.status.pending.map((item) => `<li>${esc(item)}</li>`).join('');

  const body = `
    ${productHead(ctx, { head: p.head, mark: 'outnodeAi' })}
    ${metaStrip(t, p.metaStrip)}

    <section class="section product-body" aria-labelledby="nexus-title">
      <div class="wrap">
        <aside class="disclosure" role="note" data-reveal>
          <p class="disclosure-label">${esc(p.disclosure.label)}</p>
          <p class="disclosure-text">${esc(p.disclosure.text)}</p>
        </aside>

        <div class="portfolio-head grid-12">
          <div class="portfolio-head-label">${sectionLabel(p.overview.label)}</div>
          <div class="portfolio-head-main">
            <h2 class="display-2" id="nexus-title" data-reveal>${p.overview.title}</h2>
            <div class="prose portfolio-intro" data-reveal>
              <p class="lead-serif">${esc(p.overview.p1)}</p>
              <p class="body-text">${esc(p.overview.p2)}</p>
            </div>
          </div>
        </div>

        <div class="series-block" id="series">
          <ol class="series-list">${seriesRows}</ol>
        </div>
      </div>
    </section>

    <section class="section surface-paper-deep nseries-section" id="n-series" aria-labelledby="nseries-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-top">${sectionLabel(p.nseries.label)}</div>
          <div class="section-head-main">
            <h2 class="display-2" id="nseries-title" data-reveal>${p.nseries.title}</h2>
            <p class="section-note" data-reveal>${esc(summary)}</p>
          </div>
        </div>
        <p class="nseries-lead" data-reveal>${esc(p.nseries.lead)}</p>
        <ol class="nseries-list">${modelRows}</ol>
        <p class="nseries-footnote">${esc(p.nseries.footnote)}</p>
      </div>
    </section>

    <section class="section chat-platform" id="outnode-chat" aria-labelledby="platform-title">
      <div class="wrap grid-12">
        <div class="chat-platform-label">${sectionLabel(p.chat.label)}</div>
        <div class="chat-platform-main">
          <div class="chat-website-head">
            ${entityMark('chat')}
            <span class="chat-website-kicker">${esc(p.chat.kicker)}</span>
          </div>
          <h2 class="display-2" id="platform-title" data-reveal>${p.chat.title}</h2>
          <div class="prose prose--large chat-prose" data-reveal>
            <p>${esc(p.chat.p1)}</p>
            <p>${esc(p.chat.p2)}</p>
          </div>
        </div>
        <aside class="chat-facts" aria-label="${esc(p.chat.factsTitle)}" data-reveal>
          <dl class="facts-list">${chatFacts}</dl>
        </aside>
      </div>
    </section>

    <section class="section surface-ink product-status" aria-labelledby="ai-status-title">
      <div class="wrap grid-12">
        <div class="product-status-label">${sectionLabel(p.status.label, true)}</div>
        <div class="product-status-main">
          <h2 class="display-2" id="ai-status-title" data-reveal>${p.status.title}</h2>
          <div class="known-grid">
            <div class="known-col" data-reveal>
              <h3 class="known-title"><span class="known-mark known-mark--yes" aria-hidden="true"></span>${esc(p.status.confirmedTitle)}</h3>
              <ul class="known-list">${confirmed}</ul>
            </div>
            <div class="known-col known-col--pending" data-reveal>
              <h3 class="known-title"><span class="known-mark known-mark--no" aria-hidden="true"></span>${esc(p.status.pendingTitle)}</h3>
              <ul class="known-list">${pending}</ul>
            </div>
          </div>
          <p class="closing-note" data-reveal>${esc(p.status.closing)}</p>
        </div>
      </div>
    </section>

    ${nextLinks(ctx, p.next)}
  `;

  return { body };
}
