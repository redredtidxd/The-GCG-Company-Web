import { esc, pageHead, sectionLabel, nextLinks } from '../components.mjs';

export function renderAbout(ctx) {
  const { t, r } = ctx;
  const p = t.about;

  const facts = p.what.facts.map((fact) => `<div class="fact">
      <dt>${esc(fact.k)}</dt>
      <dd>${esc(fact.v)}</dd>
    </div>`).join('');

  const org = p.operating.org;

  const orgChildren = org.children.map((child) => `<li>
      <span class="org-child-tag">${esc(child.tag)}</span>
      <span class="org-child-name">${esc(child.name)}</span>
      <span class="org-child-stage">${esc(t.statusLabels[child.status])}</span>
    </li>`).join('');

  const approachRows = p.approach.items.map((item) => `<li class="approach-row" data-reveal>
      <span class="approach-num" aria-hidden="true">${item.num}</span>
      <h3 class="approach-title">${esc(item.title)}</h3>
      <p class="approach-text">${esc(item.text)}</p>
    </li>`).join('');

  const body = `
    ${pageHead(ctx, p.head)}

    <section class="section about-what" aria-labelledby="about-what-title">
      <div class="wrap grid-12">
        <div class="about-what-label">${sectionLabel(p.what.label)}</div>
        <div class="about-what-main">
          <h2 class="display-2" id="about-what-title" data-reveal>${esc(p.what.heading)}</h2>
          <div class="prose prose--large" data-reveal>
            <p>${esc(p.what.p1)}</p>
            <p>${esc(p.what.p2)}</p>
          </div>
        </div>
        <aside class="facts" aria-labelledby="facts-title" data-reveal>
          <h2 class="facts-title" id="facts-title">${esc(p.what.factsTitle)}</h2>
          <dl class="facts-list">${facts}</dl>
        </aside>
      </div>
    </section>

    <section class="surface-ink why" aria-labelledby="why-title">
      <div class="wrap grid-12">
        <div class="why-label">${sectionLabel(p.why.label, true)}</div>
        <h2 class="why-statement" id="why-title" data-reveal>${esc(p.why.statement)}</h2>
        <div class="why-cols" data-reveal>
          <p class="lead-serif lead-serif--light">${esc(p.why.p1)}</p>
          <p class="body-text body-text--light">${esc(p.why.p2)}</p>
        </div>
      </div>
    </section>

    <section class="section operating" aria-labelledby="operating-title">
      <div class="wrap">
        <div class="operating-head grid-12">
          <div class="operating-head-label">${sectionLabel(p.operating.label)}</div>
          <div class="operating-head-main">
            <h2 class="display-2" id="operating-title" data-reveal>${p.operating.title}</h2>
            <div class="prose operating-prose" data-reveal>
              <p>${esc(p.operating.p1)}</p>
              <p>${esc(p.operating.p2)}</p>
            </div>
          </div>
        </div>

        <div class="org-panel surface-ink" role="group" aria-label="${esc(org.aria)}" data-reveal>
          <div class="org-top">
            <span class="org-tag">${esc(org.parentTag)}</span>
            <strong class="org-name">${esc(org.parentName)}</strong>
            <span class="org-role">${esc(org.parentRole)}</span>
          </div>
          <div class="org-branches">
            <div class="org-branch">
              <span class="org-tag">${esc(org.activeTag)}</span>
              <strong class="org-name">${esc(org.activeName)}</strong>
              <span class="org-role">${esc(org.activeRole)}</span>
              <ul class="org-children">${orgChildren}</ul>
              <p class="org-ownership-note">${esc(org.ownershipNote)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section surface-paper-deep approach" aria-labelledby="approach-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-top">${sectionLabel(p.approach.label)}</div>
          <div class="section-head-main">
            <h2 class="display-2" id="approach-title" data-reveal>${p.approach.title}</h2>
          </div>
        </div>
        <ol class="approach-list">${approachRows}</ol>
      </div>
    </section>

    ${nextLinks(ctx, p.next)}
  `;

  return { body };
}
