// GCG Monogram and product marks.
// The GCG Monogram joins three chamfered geometric letters in one symbol:
// the first G stands for the group, the C for the connection between its
// divisions and the last G for growth.

export const GCG_MARK_VIEWBOX = '0 0 148 56';
export const GCG_PATHS = {
  g1: 'M 42 15 L 35 8 H 14 L 6 16 V 40 L 14 48 H 42 V 31 H 24',
  c: 'M 92 15 L 85 8 H 64 L 56 16 V 40 L 64 48 H 85 L 92 42',
  g2: 'M 142 15 L 135 8 H 114 L 106 16 V 40 L 114 48 H 142 V 31 H 124'
};

const ENTITY_MARKS = {
  // RedAI-HQ: a measured grid with one active block.
  redai: `
    <rect x="6.5" y="6.5" width="35" height="35" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M24 6.5v35M6.5 24h35" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <rect x="10.5" y="10.5" width="10" height="10" fill="var(--accent)"/>
    <rect x="27.5" y="27.5" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
  `,
  // Outnode AI: a central node linked to a small network.
  outnodeAi: `
    <circle cx="24" cy="24" r="16.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 4"/>
    <path d="M24 12.5v6.8M27.8 26.4l7.4 4.5M20.2 26.4 12.8 31" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="24" cy="24" r="5" fill="var(--accent)"/>
    <circle cx="24" cy="9" r="2.8" fill="currentColor"/>
    <circle cx="38.5" cy="32.5" r="2.8" fill="currentColor"/>
    <circle cx="9.5" cy="32.5" r="2.8" fill="currentColor"/>
  `,
  // Outnode Chat: the website of the Outnode AI substudio.
  chat: `
    <rect x="6.5" y="8.5" width="35" height="25" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M11.5 14.5h25M11.5 20.5h25M11.5 26.5h25" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <rect x="16" y="13" width="4" height="4" fill="var(--accent)"/>
    <rect x="28" y="19" width="4" height="4" fill="var(--accent)"/>
    <rect x="20" y="25" width="4" height="4" fill="var(--accent)"/>
  `
};

export const GCG_MARK_INNER = `
  <g fill="none" stroke-width="8" stroke-linecap="butt" stroke-linejoin="miter">
    <path d="${GCG_PATHS.g1}" stroke="currentColor"/>
    <path class="gcg-c" d="${GCG_PATHS.c}" stroke="var(--gcg-accent, var(--accent-strong))"/>
    <path d="${GCG_PATHS.g2}" stroke="currentColor"/>
  </g>
`;

export function gcgMarkSvg(className = '') {
  return `<span class="mark mark--gcg${className ? ` ${className}` : ''}" aria-hidden="true"><svg viewBox="${GCG_MARK_VIEWBOX}" focusable="false">${GCG_MARK_INNER}</svg></span>`;
}

export function entityMark(extraClass = '') {
  return `<span class="mark mark--entity mark--${extraClass}" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false">${ENTITY_MARKS[extraClass] || ''}</svg></span>`;
}

// Flat square icon for favicons, app icons and the manifest.
export function standaloneIconSvg(size = 64) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#141611"/>
  <g transform="translate(5 21.4) scale(0.3649)" fill="none" stroke-width="8" stroke-linecap="butt" stroke-linejoin="miter">
    <path d="${GCG_PATHS.g1}" stroke="#F3EFE5"/>
    <path d="${GCG_PATHS.c}" stroke="#C18B56"/>
    <path d="${GCG_PATHS.g2}" stroke="#F3EFE5"/>
  </g>
</svg>`;
}
