#!/usr/bin/env node
// Route geometry validator.
//
//   node tools/validate-routes.mjs [--resolution 50m|110m] [--step 25] [--tolerance 15] [--json]
//
// Checks every route LineString in data/routes.json for:
//   1. malformed coordinates
//   2. unsplit antimeridian jumps
//   3. land crossings, sampled at a fixed ground interval
//
// Exits non-zero if any check fails. Zero land crossings is a release gate.
//
// WHY THERE ARE PERMITTED CORRIDORS
// Natural Earth land polygons contain no canals. The Suez Canal centreline sits about 62 km inside
// the land polygon and the Panama Canal about 24 km inside it. A naive land test therefore fails
// every canal transit. Rather than loosening the tolerance until real errors slip through, the
// canal corridors are declared explicitly below and a sample is exempt only if it falls inside one.
// Each corridor is a tight bounding box around the actual navigable cut.

import fs from 'node:fs';
import path from 'node:path';
import {
  d3, ROOT, loadLand, coastVertices, makeCoastIndex,
  sampleSegment, crossesAntimeridian, badCoordinate, fmt, chainLengthNm,
} from './lib/geo.mjs';

const argv = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : dflt;
};
const RESOLUTION = opt('resolution', '50m');
const STEP_KM = Number(opt('step', '25'));
const TOLERANCE_KM = Number(opt('tolerance', '15'));
const AS_JSON = argv.includes('--json');

// [west, south, east, north] around each navigable artificial cut.
const PERMITTED_CORRIDORS = [
  { name: 'Suez Canal',   bbox: [32.15, 29.85, 32.70, 31.35] },
  { name: 'Panama Canal', bbox: [-80.00, 8.80, -79.45, 9.45] },
  { name: 'Kiel Canal',   bbox: [9.05, 53.80, 10.25, 54.45] },
];

const inCorridor = (p) =>
  PERMITTED_CORRIDORS.find(
    (c) => p[0] >= c.bbox[0] && p[0] <= c.bbox[2] && p[1] >= c.bbox[1] && p[1] <= c.bbox[3],
  );

function linesOf(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'LineString') return [geometry.coordinates];
  if (geometry.type === 'MultiLineString') return geometry.coordinates;
  return [];
}

function main() {
  const routesFile = path.join(ROOT, 'data/routes.json');
  if (!fs.existsSync(routesFile)) {
    console.error('data/routes.json not found'); process.exit(2);
  }
  const doc = JSON.parse(fs.readFileSync(routesFile, 'utf8'));
  const land = loadLand(RESOLUTION);
  const nearestCoastKm = makeCoastIndex(coastVertices(land));

  const problems = [];
  const stats = {
    routes: doc.routes.length, withGeometry: 0, withoutGeometry: 0,
    segments: 0, samples: 0, onLandSamples: 0, corridorExempt: 0,
    resolution: RESOLUTION, stepKm: STEP_KM, toleranceKm: TOLERANCE_KM,
  };

  for (const r of doc.routes) {
    const lines = linesOf(r.geometry);
    if (!lines.length) { stats.withoutGeometry++; continue; }
    stats.withGeometry++;

    lines.forEach((coords, li) => {
      coords.forEach((p, i) => {
        const bad = badCoordinate(p);
        if (bad) problems.push({ code: r.code, kind: 'coordinate', detail: `vertex ${i}: ${bad}` });
      });

      for (let i = 1; i < coords.length; i++) {
        const a = coords[i - 1], b = coords[i];
        if (badCoordinate(a) || badCoordinate(b)) continue;
        stats.segments++;

        if (crossesAntimeridian(a, b)) {
          problems.push({
            code: r.code, kind: 'antimeridian',
            detail: `line ${li} segment ${i - 1}->${i} jumps ${fmt(a)} to ${fmt(b)}; split the geometry at 180 degrees`,
          });
          continue;
        }

        for (const s of sampleSegment(a, b, STEP_KM)) {
          stats.samples++;
          if (!d3.geoContains(land, s)) continue;
          stats.onLandSamples++;
          const corridor = inCorridor(s);
          if (corridor) { stats.corridorExempt++; continue; }
          const inland = nearestCoastKm(s);
          if (inland > TOLERANCE_KM) {
            problems.push({
              code: r.code, kind: 'land',
              detail: `line ${li} segment ${i - 1}->${i} crosses land at ${fmt(s)}, about ${inland.toFixed(0)} km inland`,
            });
          }
        }
      }

      const nm = chainLengthNm(coords.filter((p) => !badCoordinate(p)));
      if (nm === 0) problems.push({ code: r.code, kind: 'geometry', detail: `line ${li} has zero length` });
    });
  }

  const byKind = problems.reduce((m, p) => ((m[p.kind] = (m[p.kind] || 0) + 1), m), {});

  if (AS_JSON) {
    console.log(JSON.stringify({ stats, byKind, problems }, null, 2));
  } else {
    console.log('Route geometry validation');
    console.log('=========================');
    console.log(`atlas             land-${RESOLUTION}`);
    console.log(`sample interval   ${STEP_KM} km`);
    console.log(`inland tolerance  ${TOLERANCE_KM} km`);
    console.log(`permitted canals  ${PERMITTED_CORRIDORS.map((c) => c.name).join(', ')}`);
    console.log('');
    console.log(`routes                ${stats.routes}`);
    console.log(`  with geometry       ${stats.withGeometry}`);
    console.log(`  without geometry    ${stats.withoutGeometry}`);
    console.log(`segments              ${stats.segments}`);
    console.log(`samples tested        ${stats.samples}`);
    console.log(`  fell on land        ${stats.onLandSamples}`);
    console.log(`  exempt (canals)     ${stats.corridorExempt}`);
    console.log('');
    console.log(`land crossings        ${byKind.land || 0}`);
    console.log(`antimeridian defects  ${byKind.antimeridian || 0}`);
    console.log(`coordinate errors     ${byKind.coordinate || 0}`);
    console.log(`geometry errors       ${byKind.geometry || 0}`);
    if (problems.length) {
      console.log('');
      console.log('FAILURES');
      for (const p of problems.slice(0, 200)) console.log(`  [${p.kind}] ${p.code}: ${p.detail}`);
      if (problems.length > 200) console.log(`  ... and ${problems.length - 200} more`);
    }
    console.log('');
    console.log(problems.length ? `FAIL — ${problems.length} problem(s)` : 'PASS — no problems found');
  }

  process.exit(problems.length ? 1 : 0);
}

main();
