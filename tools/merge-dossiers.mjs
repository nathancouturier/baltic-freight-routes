#!/usr/bin/env node
// Merges regional dossiers into data/regions.json.
//
//   node tools/merge-dossiers.mjs
//
// Reads every docs/research/regions/<region-id>.json and attaches it to the matching region.
// Designed to be re-runnable and partial: research runs get killed by usage limits, so the merge
// takes whatever dossiers exist on disk and leaves the rest null rather than failing.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/geo.mjs';

const DIR = path.join(ROOT, 'docs/research/regions');

// A dossier is only accepted if it carries the shape the UI expects and at least one sourced figure.
function validate(id, d) {
  const problems = [];
  if (!d || typeof d !== 'object') return ['not an object'];
  if (d.id && d.id !== id) problems.push(`id field "${d.id}" does not match filename "${id}"`);
  if (!d.summary) problems.push('no summary');
  for (const key of ['commodities', 'terminals', 'players']) {
    if (!Array.isArray(d[key])) problems.push(`${key} is not an array`);
  }
  const c = d.commodities || [];
  const sourced = c.filter((x) => x.production_source || x.share_world_production_source
    || x.share_world_seaborne_exports_source).length;
  if (c.length && !sourced) problems.push('no commodity carries any source');
  for (const x of c) {
    const anyValue = x.production_value != null || x.share_world_production_pct != null
      || x.share_world_seaborne_exports_pct != null;
    if (anyValue && !x.production_year && !x.share_world_production_year
        && !x.share_world_seaborne_exports_year) {
      problems.push(`${x.commodity}: carries a figure with no reference year`);
    }
  }
  return problems;
}

function main() {
  const file = path.join(ROOT, 'data/regions.json');
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));

  if (!fs.existsSync(DIR)) {
    console.log(`no dossier directory at ${path.relative(ROOT, DIR)} — nothing to merge`);
    fs.mkdirSync(DIR, { recursive: true });
  }

  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')) : [];
  const byId = new Map(doc.regions.map((r) => [r.id, r]));
  let merged = 0, rejected = 0, datedFigures = 0, totalFigures = 0;
  const unknown = [];

  for (const f of files) {
    const id = f.replace(/\.json$/, '');
    const region = byId.get(id);
    if (!region) { unknown.push(id); continue; }

    let d;
    try { d = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); }
    catch (e) { console.log(`  REJECT ${id}: unreadable JSON — ${e.message}`); rejected++; continue; }

    const problems = validate(id, d);
    if (problems.length) {
      console.log(`  REJECT ${id}: ${problems.join('; ')}`);
      rejected++;
      continue;
    }

    for (const c of d.commodities || []) {
      const years = [c.production_year, c.share_world_production_year, c.share_world_seaborne_exports_year]
        .filter((y) => y != null);
      if (years.length) {
        totalFigures++;
        const newest = Math.max(...years);
        c.dated = newest <= 2023;
        if (c.dated) datedFigures++;
      }
    }

    region.dossier = d;
    merged++;
  }

  doc.meta.dossiers = {
    merged,
    of: doc.regions.length,
    dated_figures: datedFigures,
    total_figures: totalFigures,
    note: 'A region with dossier: null has not been researched yet. The UI says so explicitly rather '
        + 'than showing an empty panel.',
  };

  fs.writeFileSync(file, JSON.stringify(doc, null, 2), 'utf8');

  console.log(`merged ${merged} dossier(s) into ${doc.regions.length} regions`);
  if (rejected) console.log(`rejected ${rejected}`);
  if (unknown.length) console.log(`unknown region ids on disk: ${unknown.join(', ')}`);
  console.log(`figures carrying a year: ${totalFigures}, of which dated (2023 or earlier): ${datedFigures}`);
  const missing = doc.regions.filter((r) => !r.dossier).map((r) => r.id);
  console.log(`\nstill without a dossier (${missing.length}): ${missing.join(', ') || 'none'}`);
}

main();
