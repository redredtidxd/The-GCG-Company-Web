import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { standaloneIconSvg, GCG_PATHS } from '../src/templates/marks.mjs';

const PALETTE = {
  ink: '#141611',
  paper: '#f3efe5',
  bronze: '#c18b56',
  bronzeBright: '#d9ad79',
  muted: '#b9b5a8'
};

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function markPaths(g1, central, g2) {
  return `<path d="${GCG_PATHS.g1}" stroke="${g1}"/><path d="${GCG_PATHS.c}" stroke="${central}"/><path d="${GCG_PATHS.g2}" stroke="${g2}"/>`;
}

function ogSvg({ lines, descriptor, lang, pageIndex, total, siteName }) {
  const width = 1200;
  const height = 630;
  const maxLen = Math.max(...lines.map((line) => line.length), 1);
  const fontSize = lines.length === 1
    ? Math.min(120, Math.max(74, Math.floor(860 / (maxLen * 0.56))))
    : Math.min(104, Math.max(58, Math.floor(960 / (maxLen * 0.56))));
  const lineHeight = fontSize * 1.04;
  const blockHeight = lineHeight * lines.length;
  const centerY = 326;
  const firstBaseline = centerY - blockHeight / 2 + fontSize * 0.78;

  const gridX = Array.from({ length: 13 }, (_, i) => Math.round(64 + i * ((width - 128) / 12)));
  const gridLines = gridX
    .map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="${PALETTE.paper}" stroke-opacity=".055"/>`)
    .join('');

  const titleLines = lines.map((line, index) => {
    const isLast = index === lines.length - 1;
    const y = Math.round(firstBaseline + index * lineHeight);
    return `<text x="64" y="${y}" fill="${isLast ? PALETTE.bronzeBright : PALETTE.paper}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fontSize}" letter-spacing="-2.5">${escapeXml(line)}</text>`;
  }).join('\n    ');

  const counter = `${String(pageIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const languageLabel = lang === 'es' ? 'ESPAÑOL' : 'ENGLISH';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${PALETTE.ink}"/>
  ${gridLines}

  <!-- Oversized GCG Monogram, cropped by the right edge -->
  <g transform="translate(668 126) scale(3.3)" fill="none" stroke-width="8" stroke-linecap="butt" stroke-linejoin="miter">
    <path d="${GCG_PATHS.g1}" stroke="${PALETTE.paper}" stroke-opacity=".08"/>
    <path d="${GCG_PATHS.c}" stroke="${PALETTE.bronze}" stroke-opacity=".62"/>
    <path d="${GCG_PATHS.g2}" stroke="${PALETTE.paper}" stroke-opacity=".08"/>
  </g>

  <!-- Brand lockup: GCG Monogram + full name -->
  <g transform="translate(64 52) scale(.46)" fill="none" stroke-width="8" stroke-linecap="butt" stroke-linejoin="miter">
    ${markPaths(PALETTE.paper, PALETTE.bronze, PALETTE.paper)}
  </g>
  <text x="140" y="78" fill="${PALETTE.paper}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="17" letter-spacing="2.4">${escapeXml(siteName.toUpperCase())}</text>
  <rect x="1032" y="62" width="9" height="9" fill="${PALETTE.bronze}"/>
  <text x="1136" y="78" text-anchor="end" fill="${PALETTE.muted}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" letter-spacing="2.4">${counter}</text>

  <!-- Page title -->
  <g>
    ${titleLines}
  </g>

  <!-- Footer strip -->
  <line x1="64" y1="552" x2="1136" y2="552" stroke="${PALETTE.paper}" stroke-opacity=".22"/>
  <text x="64" y="594" fill="${PALETTE.muted}" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing=".3">${escapeXml(descriptor)}</text>
  <text x="1136" y="594" text-anchor="end" fill="${PALETTE.paper}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" letter-spacing="2.4">${languageLabel}</text>
</svg>`;
}

export async function buildImages({ dist, content, pages, siteName = 'The GCG Company' }) {
  const assetsDir = path.join(dist, 'assets');
  const ogDir = path.join(assetsDir, 'og');
  await mkdir(ogDir, { recursive: true });

  // Favicon + install icons
  const iconSvg = standaloneIconSvg(64);
  await writeFile(path.join(assetsDir, 'favicon.svg'), iconSvg, 'utf8');

  await Promise.all([32, 180, 192, 512].map(async (size) => {
    await sharp(Buffer.from(iconSvg), { density: 576 })
      .resize(size, size, { kernel: 'lanczos3' })
      .png({ compressionLevel: 9 })
      .toFile(path.join(assetsDir, `icon-${size}.png`));
  }));

  // Open Graph cards, one per page and language
  let count = 0;
  for (const lang of ['en', 'es']) {
    const t = content[lang];
    for (let index = 0; index < pages.length; index += 1) {
      const def = pages[index];
      const meta = t.meta[def.id];
      if (!meta) throw new Error(`Missing meta for ${lang}/${def.id}`);
      const svg = ogSvg({
        lines: meta.ogLines,
        descriptor: t.brand.descriptor,
        lang,
        pageIndex: index,
        total: pages.length,
        siteName
      });
      await sharp(Buffer.from(svg))
        .png({ compressionLevel: 9 })
        .toFile(path.join(ogDir, `${def.id}-${lang}.png`));
      count += 1;
    }
  }

  return { icons: 4, og: count };
}
