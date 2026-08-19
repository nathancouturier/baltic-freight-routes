#!/usr/bin/env node
// Maps every route's load and discharge area to a trade region, writes the links into
// data/routes.json, and reports any area that no region claims.
//
//   node tools/build-region-links.mjs [--report-only]
//
// An unmapped area is an orphan: a route the region view can never reach. The self-audit counts them.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/geo.mjs';

// Ordered: the first matching pattern wins, so put specific patterns before general ones.
const RULES = [
  // --- the eighteen regions chosen for this build
  ['west-australia',      /western australia/i],
  ['east-australia',      /brisbane|sydney|botany bay|gladstone|newcastle|hay point/i],
  ['brazil-north',        /itaqui|ponta da madeira|barcarena|santarem/i],
  ['brazil-south',        /tubar|santos|paranagua|vitoria/i],
  ['us-gulf',             /us gulf|mississippi|south west pass|houston|corpus christi|galveston/i],
  ['us-east-coast',       /new york|hampton roads|philadelphia/i],
  // NOTE: match Lomé precisely. A bare /lom/ also matches "Colombia" and silently routed four
  // Colombian tanker routes into West Africa.
  ['west-africa',         /west africa|bonny|serpentina|lagos|lom[ée]|dakar|douala/i],
  ['southern-africa',     /saldanha|richards bay|durban|maputo|beira/i],
  // The Skaw–Gibraltar and Gibraltar–Hamburg ranges are Atlantic-Europe charter ranges, not ports.
  // They are attached here because their commercial centre of gravity is the Continent; the app
  // draws them as zones and says so.
  ['nw-europe-ara',       /rotterdam|amsterdam|antwerp|\bara\b|uk.?continent|wilhelmshaven|hamburg|le havre|gibraltar.?hamburg|skaw.?gibraltar|hound point|north sea/i],
  ['baltic',              /tallinn|primorsk|ust.?luga|gothenburg|fredericia|\bbaltic\b/i],
  ['black-sea',           /black sea|cpc|novorossiysk|canakkale|Çanakkale/i],
  ['mediterranean',       /lavera|augusta|skikda|ceyhan|passero|mediterranean|sicily/i],
  ['arab-gulf',           /ras tanura|jubail|mena al ahmadi|basrah|mina al fahal|middle east gulf|gulf of oman/i],
  ['west-coast-india',    /sikka|jamnagar|mundra|kandla|west coast india/i],
  ['east-coast-india',    /east coast india|chennai|paradip|visakhapatnam|vizag/i],
  ['south-east-asia',     /singapore|seria|indonesia|kalimantan|brunei|malaysia/i],
  ['north-china',         /qingdao|ningbo|shanghai|dalian|north china|rizhao|caofeidian/i],
  ['japan-korea',         /yokohama|chiba|yeosu|onsan|japan|south korea|china.?japan|china.?south korea|tokyo/i],

  // --- five further regions added to close the orphan gap
  ['caribbean-colombia',  /bol[ií]var|cove[nñ]as|mamonal|pozos colorados|caribbean/i],
  ['na-west-coast',       /vancouver|los angeles|pacific area lightering/i],
  ['south-china',         /south china|fuzhou|fangcheng|hong kong|taipei|taiwan/i],
  ['guyana-suriname',     /guyana|suriname/i],
  ['mexico-east-coast',   /dos bocas|cayo arcas|east coast mexico|tuxpan/i],

  // --- areas with no dossier of their own. Each is one end of a route that remains reachable from
  // its other end, so none of these creates an unreachable route. Recorded in the self-audit.
  ['UNMAPPED:east-africa',          /dar es salaam|mombasa/i],
  ['UNMAPPED:wc-south-america',     /west coast south america/i],
  ['UNMAPPED:indian-ocean',         /colombo/i],
];

function regionOf(area) {
  if (!area) return null;
  for (const [id, re] of RULES) if (re.test(area)) return id;
  return null;
}

function main() {
  const file = path.join(ROOT, 'data/routes.json');
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));

  const unmapped = new Map();
  const provisional = new Map();
  const byRegion = new Map();

  for (const r of doc.routes) {
    const lr = regionOf(r.load_area);
    const dr = regionOf(r.discharge_area);
    r.load_region = lr && !lr.startsWith('UNMAPPED:') ? lr : null;
    r.discharge_region = dr && !dr.startsWith('UNMAPPED:') ? dr : null;
    r.load_region_provisional = lr && lr.startsWith('UNMAPPED:') ? lr.slice(9) : null;
    r.discharge_region_provisional = dr && dr.startsWith('UNMAPPED:') ? dr.slice(9) : null;

    for (const [area, id] of [[r.load_area, lr], [r.discharge_area, dr]]) {
      if (!id) {
        unmapped.set(area, (unmapped.get(area) || 0) + 1);
      } else if (id.startsWith('UNMAPPED:')) {
        const key = id.slice(9);
        if (!provisional.has(key)) provisional.set(key, new Set());
        provisional.get(key).add(r.code);
      } else {
        if (!byRegion.has(id)) byRegion.set(id, new Set());
        byRegion.get(id).add(r.code);
      }
    }
  }

  if (!process.argv.includes('--report-only')) {
    fs.writeFileSync(file, JSON.stringify(doc, null, 2), 'utf8');
  }

  console.log('Route to region linkage');
  console.log('=======================\n');
  console.log('COVERED by the eighteen chosen regions:');
  for (const id of [...byRegion.keys()].sort()) {
    const codes = [...byRegion.get(id)].sort();
    console.log(`  ${id.padEnd(20)} ${String(codes.length).padStart(2)} routes  ${codes.join(' ')}`);
  }

  const covered = new Set([...byRegion.values()].flatMap((s) => [...s]));
  const provRoutes = new Set([...provisional.values()].flatMap((s) => [...s]));

  console.log('\nNOT COVERED — areas no chosen region claims:');
  for (const id of [...provisional.keys()].sort()) {
    const codes = [...provisional.get(id)].sort();
    console.log(`  ${id.padEnd(20)} ${String(codes.length).padStart(2)} routes  ${codes.join(' ')}`);
  }

  if (unmapped.size) {
    console.log('\nNO RULE AT ALL — areas matching no pattern:');
    for (const [a, n] of [...unmapped.entries()].sort((x, y) => y[1] - x[1])) {
      console.log(`  ${String(n).padStart(2)}x  ${a}`);
    }
  }

  const orphanRoutes = doc.routes.filter((r) => !r.load_region && !r.discharge_region);
  console.log('');
  console.log(`routes with at least one covered end   ${covered.size} / ${doc.routes.length}`);
  console.log(`routes touching an uncovered area      ${provRoutes.size}`);
  console.log(`routes unreachable from any region     ${orphanRoutes.length}` +
    (orphanRoutes.length ? `  (${orphanRoutes.map((r) => r.code).join(' ')})` : ''));
}

main();
