#!/usr/bin/env node
// Data-authoring helper. Computes, per vessel class, whether a route's vessel can physically transit
// the Panama and Suez canals laden and in ballast, and writes a `canal_constraint` note onto every
// route in data/routes.json.
//
//   node tools/build-canal-constraints.mjs
//
// WHY THIS EXISTS
// The brief requires that where physics forces a Cape of Good Hope routing, the map says so and gives
// the reason. Without this, a reader cannot tell whether TD22 goes round the Cape because the Baltic
// says so (it does not — the definition names no routing) or because a VLCC simply cannot fit through
// either canal (it cannot: beam 60 m against a 51.25 m Neopanamax chamber).

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/geo.mjs';

// ---------------------------------------------------------------------------
// Canal limits. Every figure below is from the canal authority itself.
// ---------------------------------------------------------------------------
const PANAMA = {
  source: 'Panama Canal Authority, OP Notice to Shipping N-1-2026 "Vessel Requirements", 1 January 2026',
  source_url: 'https://pancanal.com/wp-content/uploads/2021/08/N01-2026-Vessel-Requirements_BMV.pdf',
  neopanamax: { loa_m: 370.33, beam_m: 51.25, design_draft_m_tfw: 15.24 },
  panamax: { loa_m: 289.6, beam_m: 32.31, max_draft_m_tfw: 12.04 },
  air_draft_m: 57.91,
  // Drought-driven restrictions. ACP Advisories A-22-2026 (1 Jul) and A-25-2026 (5 Aug).
  draft_schedule: [
    { from: '2026-07-24', draft_m_tfw: 14.94 },
    { from: '2026-08-15', draft_m_tfw: 14.78 },
    { from: '2026-08-26', draft_m_tfw: 14.63 },
    { from: '2026-09-03', draft_m_tfw: 14.48, note: 'and until further notice' },
  ],
  advisories: [
    'https://pancanal.com/wp-content/uploads/2026/04/ADV-22-2026-Draft-adjustment-in-the-Neopanamax-Locks.pdf',
    'https://pancanal.com/wp-content/uploads/2026/08/ADV-25-2026-Adjustment-to-the-Maximum-Allowable-Draft-in-the-Neopanamax-Locks.pdf',
  ],
};

const SUEZ = {
  source: 'Suez Canal Authority, Rules of Navigation, Article 52 and Tables 1 and 2',
  source_url: 'https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page75.html',
  max_beam_m: 77.50,
  max_draught_m: 20.12,            // only at beam up to 49.99 m
  ballast_recommended_max_draught_m: 12.19,
  // Beam / maximum loaded draught pairs read off SCA Table 2.
  beam_draught_table: [
    { beam_m: 49.99, draught_m: 20.12 },
    { beam_m: 60.08, draught_m: 16.74 },
    { beam_m: 61.10, draught_m: 16.46 },
    { beam_m: 77.50, draught_m: 12.19 },
  ],
};

const suezMaxDraughtForBeam = (beam) => {
  const t = SUEZ.beam_draught_table;
  if (beam <= t[0].beam_m) return t[0].draught_m;
  for (let i = 1; i < t.length; i++) {
    if (beam <= t[i].beam_m) {
      const a = t[i - 1], b = t[i];
      const k = (beam - a.beam_m) / (b.beam_m - a.beam_m);
      return a.draught_m + (b.draught_m - a.draught_m) * k;
    }
  }
  return null; // wider than the canal permits
};

// ---------------------------------------------------------------------------
// Vessel classes. Dry bulk dimensions are the Baltic's own standard vessels from
// Guide to Market Benchmarks v8.6 Appendix 2. Tanker dimensions are typical for the
// class: the Baltic specifies DWT and consumption but not beam or draft, so these are
// representative figures and are labelled as such.
// ---------------------------------------------------------------------------
const CLASSES = {
  Capesize:            { dwt: 182000, loa_m: 292,   beam_m: 45.0,  laden_draft_m: 18.2,   ballast_draft_m: 9.0,  dims: 'baltic' },
  'Panamax/Kamsarmax': { dwt: 82500,  loa_m: 229,   beam_m: 32.25, laden_draft_m: 14.43,  ballast_draft_m: 7.5,  dims: 'baltic' },
  'Supramax/Ultramax': { dwt: 63500,  loa_m: 199.98, beam_m: 32.24, laden_draft_m: 13.418, ballast_draft_m: 6.8, dims: 'baltic' },
  VLCC:                { dwt: 300000, loa_m: 330,   beam_m: 60.0,  laden_draft_m: 22.5,   ballast_draft_m: 9.5,  dims: 'typical' },
  Suezmax:             { dwt: 160000, loa_m: 275,   beam_m: 48.0,  laden_draft_m: 17.0,   ballast_draft_m: 8.0,  dims: 'typical' },
  Aframax:             { dwt: 115000, loa_m: 250,   beam_m: 44.0,  laden_draft_m: 15.0,   ballast_draft_m: 7.5,  dims: 'typical' },
  LR2:                 { dwt: 115000, loa_m: 250,   beam_m: 44.0,  laden_draft_m: 15.0,   ballast_draft_m: 7.5,  dims: 'typical' },
  LR1:                 { dwt: 75000,  loa_m: 228,   beam_m: 32.2,  laden_draft_m: 13.5,   ballast_draft_m: 7.0,  dims: 'typical' },
  'Panamax tanker':    { dwt: 75000,  loa_m: 228,   beam_m: 32.2,  laden_draft_m: 13.5,   ballast_draft_m: 7.0,  dims: 'typical' },
  MR:                  { dwt: 50000,  loa_m: 183,   beam_m: 32.2,  laden_draft_m: 13.0,   ballast_draft_m: 6.5,  dims: 'typical' },
  'Handy (clean)':     { dwt: 37800,  loa_m: 180,   beam_m: 30.0,  laden_draft_m: 11.0,   ballast_draft_m: 5.8,  dims: 'typical' },
  'Handy (dirty)':     { dwt: 37800,  loa_m: 180,   beam_m: 30.0,  laden_draft_m: 11.0,   ballast_draft_m: 5.8,  dims: 'typical' },
  Handysize:           { dwt: 38200,  loa_m: 180,   beam_m: 29.8,  laden_draft_m: 10.538, ballast_draft_m: 5.5,  dims: 'baltic' },
};

const currentPanamaDraft = (onDate) => {
  let cur = PANAMA.draft_schedule[0];
  for (const s of PANAMA.draft_schedule) if (s.from <= onDate) cur = s;
  return cur;
};

function panamaVerdict(v, onDate) {
  const cur = currentPanamaDraft(onDate);
  if (v.beam_m > PANAMA.neopanamax.beam_m) {
    return {
      canal: 'Panama', laden: false, ballast: false, binding: 'beam',
      reason: `Beam about ${v.beam_m} m against a ${PANAMA.neopanamax.beam_m} m Neopanamax chamber. `
            + `Beam, not draft, is the binding constraint: this class cannot transit at all, laden or in ballast.`,
    };
  }
  const laden = v.laden_draft_m <= cur.draft_m_tfw;
  const ballast = v.ballast_draft_m <= cur.draft_m_tfw;
  return {
    canal: 'Panama', laden, ballast, binding: laden ? null : 'draft',
    reason: laden
      ? `Fits the Neopanamax locks: beam ${v.beam_m} m against ${PANAMA.neopanamax.beam_m} m, laden draft `
        + `about ${v.laden_draft_m} m against the ${cur.draft_m_tfw} m TFW maximum in force from ${cur.from}. `
        + `The margin is thin and the authorised draft has been stepping down through 2026.`
      : `Beam fits (${v.beam_m} m against ${PANAMA.neopanamax.beam_m} m) but laden draft of about `
        + `${v.laden_draft_m} m exceeds the ${cur.draft_m_tfw} m TFW maximum in force from ${cur.from}. `
        + `Laden transit is not possible${ballast ? '; in ballast it would fit' : ''}.`,
  };
}

function suezVerdict(v) {
  if (v.beam_m > SUEZ.max_beam_m) {
    return { canal: 'Suez', laden: false, ballast: false, binding: 'beam',
      reason: `Beam about ${v.beam_m} m exceeds the ${SUEZ.max_beam_m} m maximum.` };
  }
  const allowed = suezMaxDraughtForBeam(v.beam_m);
  const laden = v.laden_draft_m <= allowed;
  return {
    canal: 'Suez', laden, ballast: v.ballast_draft_m <= SUEZ.ballast_recommended_max_draught_m,
    binding: laden ? null : 'draught at this beam',
    reason: laden
      ? `Transits laden: at about ${v.beam_m} m beam the Suez Canal Authority allows up to `
        + `${allowed.toFixed(2)} m draught, and this class loads to about ${v.laden_draft_m} m.`
      : `Cannot transit fully laden: at about ${v.beam_m} m beam the Authority allows only `
        + `${allowed.toFixed(2)} m draught, against a laden draft of about ${v.laden_draft_m} m. `
        + `In practice such a vessel either part-discharges, moves oil overland through the SUMED `
        + `pipeline, or routes via the Cape of Good Hope. In ballast it transits normally.`,
  };
}

function main() {
  const onDate = process.argv[2] || new Date().toISOString().slice(0, 10);
  const file = path.join(ROOT, 'data/routes.json');
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));

  const classVerdicts = {};
  for (const [name, v] of Object.entries(CLASSES)) {
    classVerdicts[name] = { vessel: v, panama: panamaVerdict(v, onDate), suez: suezVerdict(v) };
  }

  let written = 0, forced = 0;
  for (const r of doc.routes) {
    const cv = classVerdicts[r.vessel_class];
    if (!cv) continue;
    const chokes = (r.chokepoints || []).map((c) => c.toLowerCase());
    const usesPanama = chokes.some((c) => c.includes('panama'));
    const usesSuez = chokes.some((c) => c.includes('suez'));
    const usesCape = chokes.some((c) => c.includes('good hope') || c.includes('agulhas'));

    let headline;
    if (usesPanama) {
      headline = `This route transits the Panama Canal. ${cv.panama.reason}`;
    } else if (usesSuez) {
      headline = `This route transits the Suez Canal. ${cv.suez.reason}`;
    } else if (usesCape) {
      // Only call the Cape "forced" when BOTH canals are shut to this class laden. A class that can
      // still transit Suez is rounding the Cape by choice, and saying otherwise would be a real error:
      // a laden Capesize does transit Suez, it simply has no reason to on these pairings.
      const panamaOpen = cv.panama.laden;
      const suezOpen = cv.suez.laden;
      if (!panamaOpen && !suezOpen) {
        headline = `The Cape of Good Hope routing is forced: neither canal is open to this class laden. `
                 + `Panama: ${cv.panama.reason} Suez: ${cv.suez.reason}`;
        forced++;
      } else if (suezOpen && !panamaOpen) {
        headline = `The drawn track rounds the Cape of Good Hope by choice, not by constraint. `
                 + `This class does transit Suez laden: ${cv.suez.reason} `
                 + `Panama is shut to it — ${cv.panama.reason} — but the Cape is simply the shorter or `
                 + `customary way round for this pairing.`;
      } else {
        headline = `The drawn track rounds the Cape of Good Hope. Both canals are physically open to `
                 + `this class laden; the Cape is the shorter or customary way round for this pairing, `
                 + `not a constraint.`;
      }
    } else {
      headline = `No canal is involved in the drawn routing.`;
    }

    r.canal_constraint = {
      summary: headline,
      vessel_class: r.vessel_class,
      dimensions_basis: cv.vessel.dims === 'baltic'
        ? 'Baltic standard vessel, Guide to Market Benchmarks v8.6 Appendix 2'
        : 'Representative for the class; the Baltic specifies DWT and consumption but not beam or draft',
      beam_m: cv.vessel.beam_m,
      laden_draft_m: cv.vessel.laden_draft_m,
      panama: { laden: cv.panama.laden, ballast: cv.panama.ballast, binding: cv.panama.binding },
      suez: { laden: cv.suez.laden, ballast: cv.suez.ballast, binding: cv.suez.binding },
      assessed_on: onDate,
      sources: [PANAMA.source_url, SUEZ.source_url],
    };
    written++;
  }

  doc.canal_limits = { panama: PANAMA, suez: SUEZ, class_verdicts: classVerdicts, assessed_on: onDate };

  fs.writeFileSync(file, JSON.stringify(doc, null, 2), 'utf8');

  console.log(`canal constraint written to ${written}/${doc.routes.length} routes (assessed ${onDate})`);
  console.log(`routes where physics forces the Cape rather than a canal: ${forced}`);
  console.log('');
  console.log('Per-class verdicts');
  console.log('class                 beam   laden   Panama laden  Panama ballast  Suez laden  Suez ballast');
  for (const [n, cv] of Object.entries(classVerdicts)) {
    console.log(
      n.padEnd(21) + String(cv.vessel.beam_m).padStart(5) + String(cv.vessel.laden_draft_m).padStart(8)
      + String(cv.panama.laden).padStart(14) + String(cv.panama.ballast).padStart(16)
      + String(cv.suez.laden).padStart(12) + String(cv.suez.ballast).padStart(14));
  }
}

main();
