import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const assetsDir = resolve(here, '..', 'assets');
mkdirSync(assetsDir, { recursive: true });

function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GOLD_PALETTE = ['#C9A227', '#D8B45A', '#E6C980', '#F0D89A'];

function particleField(rng, count, x0, y0, w, h) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const u = Math.pow(rng(), 1.6);
    const v = Math.pow(rng(), 1.5);
    const x = (x0 + u * w).toFixed(2);
    const y = (y0 + v * h).toFixed(2);
    const r = (0.5 + rng() * 0.5).toFixed(2);
    const color = GOLD_PALETTE[Math.floor(rng() * GOLD_PALETTE.length)];
    const alpha = (0.55 + rng() * 0.45).toFixed(2);
    out.push(`    <circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${alpha}"/>`);
  }
  return out.join('\n');
}

function particlesSvg({ width, height, corners, seed }) {
  const rng = mulberry32(seed);
  const groups = corners
    .map((c) => particleField(rng, c.count, c.x, c.y, c.w, c.h))
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
  <!-- Fine gold particles: 1-2px, top corners only. Layer opacity 14%. -->
  <g opacity="0.14">
${groups}
  </g>
</svg>
`;
}

function baseSvg({ width, height, mobile }) {
  const flow = mobile
    ? '<linearGradient id="flow" x1="0" y1="0" x2="0" y2="1">'
    : '<linearGradient id="flow" x1="0.396" y1="-0.189" x2="0.604" y2="1.189">';
  const c = mobile
    ? { cx: '0.94', cy: '0.05' }
    : { cx: '0.94', cy: '0.04' };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    ${flow}
      <stop offset="0" stop-color="#F7E4E1"/>
      <stop offset="0.45" stop-color="#F2E2CD"/>
      <stop offset="1" stop-color="#FCFAF7"/>
    </linearGradient>
    <radialGradient id="blushUpperRight" cx="${c.cx}" cy="${c.cy}" r="0.72">
      <stop offset="0" stop-color="#F7E4E1" stop-opacity="0.85"/>
      <stop offset="0.55" stop-color="#F7E4E1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="pearlLowerLeft" cx="0.04" cy="0.96" r="0.68">
      <stop offset="0" stop-color="#FCFAF7" stop-opacity="0.88"/>
      <stop offset="0.62" stop-color="#FCFAF7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="centerNeutral" cx="0.5" cy="0.5" r="0.56">
      <stop offset="0" stop-color="#FDFBF8" stop-opacity="0.9"/>
      <stop offset="0.62" stop-color="#FDFBF8" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#FDFBF8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#flow)"/>
  <rect width="${width}" height="${height}" fill="url(#blushUpperRight)"/>
  <rect width="${width}" height="${height}" fill="url(#pearlLowerLeft)"/>
  <rect width="${width}" height="${height}" fill="url(#centerNeutral)"/>
</svg>
`;
}

function softLightSvg({ width, height, mobile }) {
  const silkFold = mobile
    ? `<path d="M 560 -160 C 720 60 880 180 1120 230 L 1120 -160 Z" fill="url(#silkFold)"/>
    <path d="M 690 80 C 830 200 970 280 1120 315 L 1120 208 C 970 188 840 128 690 80 Z" fill="#FFFFFF" opacity="0.85"/>`
    : `<path d="M 1210 -180 C 1430 90 1610 240 1940 190 L 1940 -180 Z" fill="url(#silkFold)"/>
    <path d="M 1330 60 C 1540 230 1740 340 1940 360 L 1940 235 C 1750 210 1560 120 1330 60 Z" fill="#FFFFFF" opacity="0.85"/>`;
  const fog = mobile
    ? `<ellipse cx="110" cy="220" rx="380" ry="300" fill="url(#coolFog)"/>
    <ellipse cx="30" cy="380" rx="240" ry="220" fill="#DDE9F2" opacity="0.7"/>`
    : `<ellipse cx="220" cy="130" rx="540" ry="360" fill="url(#coolFog)"/>
    <ellipse cx="80" cy="300" rx="320" ry="260" fill="#DDE9F2" opacity="0.7"/>`;
  const leafTransform = mobile ? 'translate(996 1460)' : 'translate(1700 790)';
  const leafBlur = mobile ? 2.2 : 2.6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
  <defs>
    <linearGradient id="silkFold" x1="1" y1="0" x2="0.2" y2="1">
      <stop offset="0" stop-color="#FFFDFC" stop-opacity="0.95"/>
      <stop offset="0.45" stop-color="#F5E7DE" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#EBD9CD" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="coolFog" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#E2ECF3" stop-opacity="0.95"/>
      <stop offset="0.65" stop-color="#DCE7F0" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#DCE7F0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldLeaf" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C9A227"/>
      <stop offset="0.5" stop-color="#E8D2A0"/>
      <stop offset="1" stop-color="#F0D89A"/>
    </linearGradient>
    <filter id="silkBlur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="${mobile ? 86 : 92}"/>
    </filter>
    <filter id="fogBlur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="${mobile ? 92 : 104}"/>
    </filter>
    <filter id="leafBlur" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="${leafBlur}"/>
    </filter>
  </defs>

  <!-- Silk-fold light shape, upper-right: 10-11% opacity, Gaussian blur 86-92px -->
  <g opacity="${mobile ? '0.11' : '0.10'}" filter="url(#silkBlur)">
    ${silkFold}
  </g>

  <!-- Cooler fog layer, upper-left: 5% opacity, Gaussian blur 92-104px -->
  <g opacity="0.05" filter="url(#fogBlur)">
    ${fog}
  </g>

  <!-- Single gold-leaf accent cluster, outside primary content column: 12% opacity -->
  <g opacity="0.12" filter="url(#leafBlur)" transform="${leafTransform}">
    <path d="M 0 30 C 10 8 28 -2 46 4 C 38 24 20 38 0 30 Z" fill="url(#goldLeaf)"/>
    <path d="M 54 48 C 66 26 88 18 104 26 C 94 48 74 58 54 48 Z" fill="url(#goldLeaf)"/>
    <path d="M 22 78 C 32 58 54 50 68 58 C 60 78 40 88 22 78 Z" fill="url(#goldLeaf)"/>
    <path d="M 96 88 C 108 68 132 60 146 70 C 134 90 114 100 96 88 Z" fill="url(#goldLeaf)"/>
    <path d="M 62 14 C 70 -2 88 -6 98 2 C 90 16 76 22 62 14 Z" fill="url(#goldLeaf)"/>
  </g>
</svg>
`;
}

const files = {
  'base-gradient-web.svg': baseSvg({ width: 1920, height: 1080, mobile: false }),
  'soft-light-web.svg': softLightSvg({ width: 1920, height: 1080, mobile: false }),
  'particle-web.svg': particlesSvg({
    width: 1920,
    height: 1080,
    seed: 20260330,
    corners: [
      { count: 130, x: 0, y: 0, w: 340, h: 260 },
      { count: 130, x: 1580, y: 0, w: 340, h: 260 }
    ]
  }),
  'base-gradient-mobile.svg': baseSvg({ width: 1080, height: 2340, mobile: true }),
  'soft-light-mobile.svg': softLightSvg({ width: 1080, height: 2340, mobile: true }),
  'particle-mobile.svg': particlesSvg({
    width: 1080,
    height: 2340,
    seed: 20260331,
    corners: [
      { count: 64, x: 0, y: 0, w: 180, h: 240 },
      { count: 64, x: 900, y: 0, w: 180, h: 240 }
    ]
  })
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(resolve(assetsDir, name), content, 'utf8');
}

console.log(`Generated ${Object.keys(files).length} SVG layers in ${assetsDir}`);
