import { esc, pageHead, sectionLabel, nextLinks } from '../components.mjs';

export function renderContact(ctx) {
  const { t } = ctx;
  const p = t.contact;

  const points = p.aside.points.map((point) => `<li>${esc(point)}</li>`).join('');

  const body = `
    ${pageHead(ctx, p.head)}

    <section class="section contact-main" aria-label="${esc(p.channels.label)}">
      <div class="wrap grid-12">
        <div class="contact-left">
          ${sectionLabel(p.channels.label)}
          <h2 class="display-2" data-reveal>${esc(p.channels.title)}</h2>
          <p class="body-text contact-intro" data-reveal>${esc(p.channels.intro)}</p>
        </div>
        <aside class="contact-aside surface-ink" aria-labelledby="contact-boundary-title" data-reveal>
          <h2 class="contact-aside-title" id="contact-boundary-title">${esc(p.aside.title)}</h2>
          <ul class="contact-points">${points}</ul>
          <p class="contact-closed">${esc(p.aside.closed)}</p>
        </aside>
      </div>
    </section>

    ${nextLinks(ctx, p.next)}
  `;

  return { body };
}
