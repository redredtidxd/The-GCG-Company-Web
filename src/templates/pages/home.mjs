import { esc, statusTag, sectionLabel, arrowSvg, heroArtwork } from '../components.mjs';
import { entityMark } from '../marks.mjs';

export function renderHome(ctx) {
  const { t, r } = ctx;
  const p = t.home;

  const titleLines = p.hero.lines.map((line, index) => {
    const isLast = index === p.hero.lines.length - 1;
    const dot = isLast ? '<span class="hero-dot">.</span>' : '';
    return `<span class="hero-line${index === 1 ? ' hero-em' : ''}">${esc(line)}${dot}</span>`;
  }).join(' ');

  const studioRows = p.studios.rows.map((row) => `<a class="entity-row" href="${r(row.page, row.hash)}" data-reveal>
      <span class="entity-num" aria-hidden="true">${row.num}</span>
      <span class="entity-id">
        ${entityMark(row.mark)}
        <span class="entity-text">
          <span class="entity-name">${esc(row.name)}</span>
          <span class="entity-kind">${esc(row.kind)}</span>
        </span>
      </span>
      <span class="entity-desc">${esc(row.desc)}</span>
      <span class="entity-status">${statusTag(t, row.status)}</span>
      <span class="entity-arrow" aria-hidden="true">${arrowSvg()}</span>
    </a>`).join('');

  const teasers = p.projects.items.map((item) => `<a class="teaser" href="${r(item.page, item.hash)}" data-reveal>
      <div class="teaser-top">
        <span class="teaser-num" aria-hidden="true">${item.num}</span>
        ${statusTag(t, item.status)}
      </div>
      <div class="teaser-body">
        <h3 class="teaser-title">${esc(item.name)}</h3>
        <p class="teaser-desc">${esc(item.desc)}</p>
      </div>
      <span class="teaser-link">${esc(item.linkLabel)} ${arrowSvg()}</span>
    </a>`).join('');

  const principles = p.vision.principles.map((item) => `<li class="principle">
      <span class="principle-num" aria-hidden="true">${item.num}</span>
      <div class="principle-body">
        <h3 class="principle-title">${esc(item.title)}</h3>
        <p class="principle-text">${esc(item.text)}</p>
      </div>
    </li>`).join('');

  const heroIndex = p.hero.index.map((item) => `<li class="hero-index-item">
      <span class="hero-index-num" aria-hidden="true">${item.num}</span>
      <span class="hero-index-main">
        <span class="hero-index-name">${esc(item.name)}</span>
        <span class="hero-index-desc">${esc(item.desc)}</span>
      </span>
      ${statusTag(t, item.status)}
    </li>`).join('');

  const body = `
    <section class="hero surface-ink" aria-labelledby="hero-title">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow eyebrow--light"><span class="eyebrow-mark" aria-hidden="true"></span>${esc(p.hero.eyebrow)}</p>
          <h1 class="hero-title" id="hero-title">${titleLines}</h1>
          <div class="hero-foot">
            <p class="hero-lede">${esc(p.hero.lede)}</p>
            <div class="hero-actions">
              <a class="btn btn--accent" href="${r(p.hero.primary.page)}">${esc(p.hero.primary.label)} ${arrowSvg()}</a>
              <a class="btn btn--ghost" href="${r(p.hero.secondary.page)}">${esc(p.hero.secondary.label)}</a>
            </div>
          </div>
        </div>
        ${heroArtwork(t)}
      </div>
      <div class="wrap">
        <ol class="hero-index" aria-label="${esc(t.ui.atGlance)}">${heroIndex}</ol>
      </div>
    </section>

    <section class="section home-intro" aria-labelledby="intro-statement">
      <div class="wrap grid-12">
        <div class="home-intro-label" data-reveal>${sectionLabel(p.intro.label)}</div>
        <h2 class="home-intro-statement" id="intro-statement" data-reveal>${esc(p.intro.statement)}</h2>
        <div class="home-intro-body" data-reveal>
          <p class="lead-serif">${esc(p.intro.p1)}</p>
          <p class="body-text">${esc(p.intro.p2)}</p>
          <a class="text-link" href="${r(p.intro.link.page)}"><span>${esc(p.intro.link.label)}</span>${arrowSvg()}</a>
        </div>
      </div>
    </section>

    <section class="section home-studios" aria-labelledby="home-studios-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-top">
            ${sectionLabel(p.studios.label)}
            <a class="text-link section-head-link" href="${r(p.studios.link.page)}"><span>${esc(p.studios.link.label)}</span>${arrowSvg()}</a>
          </div>
          <div class="section-head-main">
            <h2 class="display-2" id="home-studios-title" data-reveal>${p.studios.title}</h2>
            <p class="section-note" data-reveal>${esc(p.studios.note)}</p>
          </div>
        </div>
        <div class="entity-list">${studioRows}</div>
      </div>
    </section>

    <section class="section surface-paper-deep home-projects" aria-labelledby="home-projects-title">
      <div class="wrap grid-12">
        <div class="home-projects-intro">
          ${sectionLabel(p.projects.label)}
          <h2 class="display-2" id="home-projects-title" data-reveal>${p.projects.title}</h2>
          <p class="body-text" data-reveal>${esc(p.projects.copy)}</p>
          <a class="text-link" href="${r(p.projects.link.page)}"><span>${esc(p.projects.link.label)}</span>${arrowSvg()}</a>
        </div>
        <div class="teaser-list">${teasers}</div>
      </div>
    </section>

    <section class="section surface-ink home-vision" aria-labelledby="vision-title">
      <div class="wrap grid-12">
        <div class="vision-left">
          ${sectionLabel(p.vision.label, true)}
          <h2 class="display-2" id="vision-title" data-reveal>${p.vision.title}</h2>
          <p class="vision-lede" data-reveal>${esc(p.vision.lede)}</p>
        </div>
        <ol class="principles" data-reveal>${principles}</ol>
      </div>
    </section>
  `;

  return { body };
}
