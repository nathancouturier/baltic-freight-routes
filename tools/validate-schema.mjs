#!/usr/bin/env node
// Schema and arithmetic validator for data/routes.json and data/waypoints.json.
//
//   node tools/validate-schema.mjs [--json]
//
// Checks:
//   1. every route carries the required fields, with values from the allowed sets
//   2. basket weights sum to exactly 100 per basket, to within floating-point tolerance
//   3. every basket constituent resolves to a route record, and every route claiming a weight is
//      actually a constituent of the basket it names
//   4. every source id referenced by a route exists in the sources table
//   5. no route carries a quantitative claim with an empty source list
//   6. waypoint references are resolvable and coordinates are well formed
//
// Exits non-zero on any failure.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/geo.mjs';

const AS_JSON = process.argv.includes('--json');

const REQUIRED = [
  'code', 'index_family', 'basket', 'vessel_class', 'contract_type', 'pricing_unit',
  'load_area', 'discharge_area', 'paraphrase', 'status', 'confidence', 'sources', 'chokepoints',
];
const ENUMS = {
  contract_type: ['voyage', 'time_charter'],
  status: ['active', 'revised', 'discontinued'],
  confidence: ['high', 'medium', 'low'],
  index_family: ['BCI', 'BPI', 'BSI', 'BDTI', 'BCTI'],
  routing_basis: ['definitional', 'conventional'],
};
const WEIGHT_TOLERANCE = 1e-6;

const problems = [];
const fail = (kind, where, detail) => problems.push({ kind, where, detail });

function main() {
  const routes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/routes.json'), 'utf8'));
  const wpFile = path.join(ROOT, 'data/waypoints.json');
  const wp = fs.existsSync(wpFile) ? JSON.parse(fs.readFileSync(wpFile, 'utf8')) : null;

  const byCode = new Map();
  for (const r of routes.routes) {
    if (byCode.has(r.code)) fail('duplicate', r.code, 'route code appears more than once');
    byCode.set(r.code, r);
  }

  // 1. required fields and enums
  for (const r of routes.routes) {
    for (const f of REQUIRED) {
      if (r[f] === undefined || r[f] === null || r[f] === '') {
        fail('missing-field', r.code, `required field "${f}" is absent or empty`);
      }
    }
    for (const [f, allowed] of Object.entries(ENUMS)) {
      if (r[f] !== undefined && r[f] !== null && !allowed.includes(r[f])) {
        fail('bad-enum', r.code, `${f} = "${r[f]}" is not one of ${allowed.join(', ')}`);
      }
    }
    if (r.paraphrase && r.paraphrase.split(/\s+/).length > 45) {
      fail('paraphrase-too-long', r.code,
        `paraphrase is ${r.paraphrase.split(/\s+/).length} words; keep route definitions short and in our own words`);
    }
    if (r.contract_type === 'time_charter' && r.stem_size_t) {
      fail('stem-on-tc', r.code, 'a time charter route should not carry a cargo stem size');
    }
    if (r.contract_type === 'voyage' && r.status === 'active' && !r.stem_size_t) {
      fail('missing-stem', r.code, 'an active voyage route should carry a cargo stem size');
    }
  }

  // 2 & 3. basket arithmetic and membership
  for (const [name, b] of Object.entries(routes.baskets)) {
    const weights = Object.values(b.constituents);
    const sum = weights.reduce((a, c) => a + c, 0);
    if (Math.abs(sum - 100) > WEIGHT_TOLERANCE) {
      fail('basket-sum', name, `constituent weights sum to ${sum}, not 100`);
    }
    if (b.type === 'composite_of_indices') continue;
    for (const [code, w] of Object.entries(b.constituents)) {
      const r = byCode.get(code);
      if (!r) { fail('orphan-constituent', name, `constituent ${code} has no route record`); continue; }
      if (r.basket !== name) {
        fail('membership', code, `is a ${name} constituent but its basket field says "${r.basket}"`);
      }
      if (Math.abs((r.basket_weight_pct ?? -1) - w) > WEIGHT_TOLERANCE) {
        fail('weight-mismatch', code, `basket says ${w}, route record says ${r.basket_weight_pct}`);
      }
      if (r.status !== 'active') {
        fail('inactive-constituent', code, `is a ${name} constituent but its status is "${r.status}"`);
      }
    }
  }
  for (const r of routes.routes) {
    if (r.basket_weight_pct != null) {
      const b = routes.baskets[r.basket];
      if (!b || b.constituents[r.code] === undefined) {
        fail('phantom-weight', r.code, `carries a weight of ${r.basket_weight_pct} but is not in any basket`);
      }
    }
  }

  // 4 & 5. sources
  for (const r of routes.routes) {
    if (!Array.isArray(r.sources) || r.sources.length === 0) {
      fail('no-source', r.code, 'has no source at all');
      continue;
    }
    for (const id of r.sources) {
      if (!routes.sources[id]) fail('bad-source-ref', r.code, `references unknown source "${id}"`);
    }
    const quantitative = ['stem_size_t', 'reference_dwt', 'basket_weight_pct']
      .filter((f) => r[f] != null);
    if (quantitative.length && r.sources.length === 0) {
      fail('unsourced-number', r.code, `carries ${quantitative.join(', ')} with no source`);
    }
  }
  for (const [id, s] of Object.entries(routes.sources)) {
    if (!s.url) fail('source-no-url', id, 'source entry has no URL');
    if (!s.accessed) fail('source-no-date', id, 'source entry has no access date');
  }

  // 6. waypoints
  if (wp) {
    const checkPt = (where, p) => {
      if (!Array.isArray(p) || p.length < 2 || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) {
        fail('bad-coordinate', where, `${JSON.stringify(p)} is not a [lon,lat] pair`);
      } else if (p[0] < -180 || p[0] > 180 || p[1] < -90 || p[1] > 90) {
        fail('bad-coordinate', where, `${JSON.stringify(p)} is out of range`);
      }
    };
    for (const [k, c] of Object.entries(wp.chokepoints)) c.chain.forEach((p, i) => checkPt(`chokepoint ${k}[${i}]`, p));
    for (const [k, pl] of Object.entries(wp.places)) checkPt(`place ${k}`, pl.lonlat);

    const referenced = new Set();
    for (const r of routes.routes) {
      for (const tok of r.waypoint_chain ?? []) {
        if (typeof tok !== 'string' || tok.startsWith('[')) continue;
        const key = tok.endsWith('!') ? tok.slice(0, -1) : tok;
        const [kind, name] = key.split(':');
        referenced.add(key);
        if (kind === 'place' && !wp.places[name]) fail('bad-waypoint-ref', r.code, `unknown place "${name}"`);
        if (kind === 'cp' && !wp.chokepoints[name]) fail('bad-waypoint-ref', r.code, `unknown chokepoint "${name}"`);
      }
    }
    const unusedPlaces = Object.keys(wp.places).filter((k) => !referenced.has(`place:${k}`));
    const unusedCps = Object.keys(wp.chokepoints).filter((k) => !referenced.has(`cp:${k}`));
    if (unusedPlaces.length) {
      problems.push({ kind: 'note-unused', where: 'waypoints',
        detail: `${unusedPlaces.length} place(s) defined but unreferenced: ${unusedPlaces.join(', ')}`, warn: true });
    }
    if (unusedCps.length) {
      problems.push({ kind: 'note-unused', where: 'waypoints',
        detail: `${unusedCps.length} chokepoint(s) defined but unreferenced: ${unusedCps.join(', ')}`, warn: true });
    }
  }

  const errors = problems.filter((p) => !p.warn);
  const warnings = problems.filter((p) => p.warn);

  if (AS_JSON) {
    console.log(JSON.stringify({ errors, warnings }, null, 2));
  } else {
    console.log('Schema and arithmetic validation');
    console.log('================================');
    console.log(`routes                ${routes.routes.length}`);
    console.log(`sources               ${Object.keys(routes.sources).length}`);
    console.log(`baskets               ${Object.keys(routes.baskets).length}`);
    console.log('');
    for (const [name, b] of Object.entries(routes.baskets)) {
      const sum = Object.values(b.constituents).reduce((a, c) => a + c, 0);
      console.log(`  ${name.padEnd(5)} ${String(Object.keys(b.constituents).length).padStart(2)} constituents, `
        + `sum ${sum.toFixed(6).padStart(10)}, multiplier ${b.multiplier}`);
    }
    console.log('');
    const twoPlus = routes.routes.filter((r) => (r.sources ?? []).length >= 2).length;
    console.log(`routes with 2+ sources ${twoPlus} / ${routes.routes.length}`);
    console.log(`errors                 ${errors.length}`);
    console.log(`warnings               ${warnings.length}`);
    if (errors.length) {
      console.log('\nERRORS');
      for (const p of errors) console.log(`  [${p.kind}] ${p.where}: ${p.detail}`);
    }
    if (warnings.length) {
      console.log('\nWARNINGS');
      for (const p of warnings) console.log(`  [${p.kind}] ${p.where}: ${p.detail}`);
    }
    console.log('');
    console.log(errors.length ? `FAIL — ${errors.length} error(s)` : 'PASS — schema and basket arithmetic are sound');
  }

  process.exit(errors.length ? 1 : 0);
}

main();
