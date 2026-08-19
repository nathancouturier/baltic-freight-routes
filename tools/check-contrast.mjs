#!/usr/bin/env node
// Accessibility check for the palette: WCAG contrast against the map and panel backgrounds, and
// pairwise separation of the five route colours under normal vision and under the three common
// forms of colour-vision deficiency.
//
//   node tools/check-contrast.mjs
//
// Simulation uses the Viénot, Brettel and Mollon (1999) LMS projection, the method behind most
// colour-blindness simulators. It is a model, not a substitute for testing with real users.

const PALETTE = {
  bg:        '#0B121C',
  bgPanel:   '#101A27',
  bgRaise:   '#16222F',
  land:      '#161F2B',
  ink:       '#D2DCE7',
  inkDim:    '#8A9AAC',
  inkFaint:  '#71849A',
  capesize:  '#4EA3E0',
  panamax:   '#3FB07A',
  supramax:  '#E08A3C',
  dirty:     '#E05252',
  clean:     '#D98CC4',
};

const ROUTE_KEYS = ['capesize', 'panamax', 'supramax', 'dirty', 'clean'];

const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const srgb2lin = (c) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const lin2srgb = (c) => { const s = c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055; return Math.max(0, Math.min(255, Math.round(s * 255))); };
const lum = (h) => { const [r, g, b] = hex2rgb(h).map(srgb2lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const l1 = lum(a), l2 = lum(b); const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1]; return (hi + 0.05) / (lo + 0.05); };

// sRGB -> LMS (Hunt-Pointer-Estevez, D65)
const RGB2LMS = [[0.31399022, 0.63951294, 0.04649755],
                 [0.15537241, 0.75789446, 0.08670142],
                 [0.01775239, 0.10944209, 0.87256922]];
const LMS2RGB = [[5.47221206, -4.6419601, 0.16963708],
                 [-1.1252419, 2.29317094, -0.1678952],
                 [0.02980165, -0.19318073, 1.16364789]];
const mul = (M, v) => M.map((row) => row.reduce((s, k, i) => s + k * v[i], 0));

const SIM = {
  protanopia:   [[0, 1.05118294, -0.05116099], [0, 1, 0], [0, 0, 1]],
  deuteranopia: [[1, 0, 0], [0.9513092, 0, 0.04866992], [0, 0, 1]],
  tritanopia:   [[1, 0, 0], [0, 1, 0], [-0.86744736, 1.86727089, 0]],
};

function simulate(hex, kind) {
  const lin = hex2rgb(hex).map(srgb2lin);
  const lms = mul(RGB2LMS, lin);
  const out = mul(LMS2RGB, mul(SIM[kind], lms));
  return '#' + out.map(lin2srgb).map((c) => c.toString(16).padStart(2, '0')).join('');
}

// CIE76 in Lab is adequate for a "can these be told apart" screen.
function lab(hex) {
  const [r, g, b] = hex2rgb(hex).map(srgb2lin);
  let X = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047;
  let Y = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 1.0;
  let Z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  [X, Y, Z] = [f(X), f(Y), f(Z)];
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
}
const deltaE = (a, b) => {
  const A = lab(a), B = lab(b);
  return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]);
};

let failures = 0;

console.log('Contrast against backgrounds (WCAG 2.1)');
console.log('=======================================');
console.log('non-text / graphical objects need 3.0 : 1, body text needs 4.5 : 1\n');
console.log('colour        vs map bg   vs panel    verdict');
for (const k of [...ROUTE_KEYS, 'ink', 'inkDim', 'inkFaint']) {
  const cBg = contrast(PALETTE[k], PALETTE.bg);
  const cPanel = contrast(PALETTE[k], PALETTE.bgPanel);
  const isText = ['ink', 'inkDim', 'inkFaint'].includes(k);
  const need = isText ? 4.5 : 3.0;
  const ok = Math.min(cBg, cPanel) >= need;
  if (!ok) failures++;
  console.log(`  ${k.padEnd(11)} ${cBg.toFixed(2).padStart(6)}    ${cPanel.toFixed(2).padStart(6)}    `
    + `${ok ? 'PASS' : 'FAIL'} (needs ${need.toFixed(1)}${isText ? ', text' : ', graphic'})`);
}

console.log('\n\nRoute colour separation, pairwise deltaE (CIE76)');
console.log('================================================');
console.log('deltaE below 15 means two lines would be hard to tell apart if drawn together.\n');

for (const kind of ['normal', 'deuteranopia', 'protanopia', 'tritanopia']) {
  const conv = (h) => (kind === 'normal' ? h : simulate(h, kind));
  const pairs = [];
  for (let i = 0; i < ROUTE_KEYS.length; i++) {
    for (let j = i + 1; j < ROUTE_KEYS.length; j++) {
      pairs.push({
        a: ROUTE_KEYS[i], b: ROUTE_KEYS[j],
        d: deltaE(conv(PALETTE[ROUTE_KEYS[i]]), conv(PALETTE[ROUTE_KEYS[j]])),
      });
    }
  }
  pairs.sort((x, y) => x.d - y.d);
  const worst = pairs[0];
  console.log(`${kind.padEnd(14)} worst pair: ${worst.a} / ${worst.b} = ${worst.d.toFixed(1)}`);
  for (const p of pairs.filter((p) => p.d < 15)) {
    console.log(`    tight: ${p.a} / ${p.b} = ${p.d.toFixed(1)}`);
  }
}

console.log(`
Note on why this is survivable
------------------------------
The interface draws exactly ONE vessel family at a time. Two route colours are therefore never on
the map together, so a tight pair above cannot actually be confused in use. The five colours do
appear together in the legend and on the family buttons, and both carry a text label beside the
swatch. Where a tight pair exists, that text label is the discriminator, not the hue.`);

process.exit(failures ? 1 : 0);
