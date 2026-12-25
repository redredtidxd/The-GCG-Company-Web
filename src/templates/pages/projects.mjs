import { REDAI_WEB_URL } from '../../config.mjs';
import { esc, pageHead, statusTag, sectionLabel, arrowSvg, nextLinks } from '../components.mjs';

export function renderProjects(ctx) {
  const { t, r } = ctx;
  const p = t.projects;
  const dir = p.directory;
  const total = dir.rows.length;

  const counts = { active: 0, alpha: 0, development: 0, planned: 0, archived: 0 };
  dir.rows.forEach((row) => { counts[row.status] += 1; });

  const filterButtons = ['all', 'active', 'alpha', 'development', 'planned', 'archived'].map((key) => {
    const isAll = key === 'all';
    const count = isAll ? total : counts[key];
    const label = isAll ? dir.allLabel : t.statusLabels[key];
    return `<button type="button" class="filter-btn${isAll ? ' is-active' : ''}" data-filter="${key}" aria-pressed="${isAll ? 'true' : 'false'}">${esc(label)} <span class="filter-count">${count}</span></button>`;
  }).join('');

  const initialResult = dir.resultTemplate.replace('{shown}', total).replace('{total}', total);

  const projectRows = dir.rows.map((row) => {
    const href = row.external ? REDAI_WEB_URL : r(row.page, row.hash);
    const externalAttrs = row.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    const externalNote = row.external ? `<span class="sr-only"> (${esc(t.ui.externalSite)})</span>` : '';
    return `<article class="project-row" data-status="${row.status}" data-reveal>
      <span class="project-num" aria-hidden="true">${row.num}</span>
      <div class="project-id">
        <span class="project-type">${esc(row.type)}</span>
        <h3 class="project-name"><a class="project-link" href="${href}"${externalAttrs}>${esc(row.name)}${externalNote}</a></h3>
        <p class="project-desc">${esc(row.desc)}</p>
      </div>
      <span class="project-field" data-label="${esc(dir.listHead[2])}">${esc(row.field)}</span>
      <span class="project-status" data-label="${esc(dir.listHead[3])}">${statusTag(t, row.status)}</span>
      <span class="project-arrow" aria-hidden="true">${arrowSvg()}</span>
    </article>`;
  }).join('');

  const statusItems = t.statusKey.items.map((item, index) => `<li class="status-key-item" data-reveal>
      <span class="status-key-num" aria-hidden="true">0${index + 1}</span>
      ${statusTag(t, item.key)}
      <p class="status-key-desc">${esc(item.desc)}</p>
    </li>`).join('');

  const body = `
    ${pageHead(ctx, p.head)}

    <section class="section projects-directory" aria-label="${esc(dir.label)}">
      <div class="wrap">
        <div class="filter-bar" data-project-filter data-result-template="${esc(dir.resultTemplate)}" data-none-text="${esc(dir.noneText)}" hidden>
          <div class="filter-group" role="group" aria-label="${esc(dir.filterAria)}">${filterButtons}</div>
          <p class="filter-result" data-project-result aria-live="polite">${esc(initialResult)}</p>
        </div>

        <div class="project-head" aria-hidden="true">
          <span>${esc(dir.listHead[0])}</span>
          <span>${esc(dir.listHead[1])}</span>
          <span>${esc(dir.listHead[2])}</span>
          <span>${esc(dir.listHead[3])}</span>
          <span></span>
        </div>
        <div class="project-list" data-project-list>
          ${projectRows}
          <p class="project-empty" data-project-empty hidden>${esc(dir.noneText)}</p>
        </div>
        <p class="archive-note">${esc(dir.archiveNote)}</p>
      </div>
    </section>

    <section class="section surface-paper-deep project-status-key" aria-labelledby="status-key-title">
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
