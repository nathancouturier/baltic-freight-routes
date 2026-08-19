#!/usr/bin/env node
// Builds data/regions.json: the 23 trade regions, their map geometry, and their route linkage.
// Dossier content (production, trade shares, terminals, players) is merged in from the research
// pass; this tool owns the region list, the map geometry and the computed route links.
//
//   node tools/build-regions.mjs
//
// Run AFTER tools/build-region-links.mjs, which writes load_region / discharge_region onto routes.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, d3, loadLand } from './lib/geo.mjs';

// centroid = where the region label and click target sit; bbox = [west, south, east, north]
// used to zoom the map when a region is selected. Both are cartographic, not political claims.
const REGIONS = [
  { id: 'west-australia', name: 'Western Australia', continent: 'Oceania',
    centroid: [117.5, -21.0], bbox: [112.0, -26.0, 122.0, -16.0] },
  { id: 'east-australia', name: 'Eastern Australia', continent: 'Oceania',
    centroid: [151.5, -25.0], bbox: [145.0, -35.0, 155.0, -18.0] },
  { id: 'brazil-north', name: 'Brazil North', continent: 'South America',
    centroid: [-46.0, -2.0], bbox: [-52.0, -8.0, -42.0, 2.0] },
  { id: 'brazil-south', name: 'Brazil South', continent: 'South America',
    centroid: [-42.0, -22.0], bbox: [-49.0, -27.0, -38.0, -18.0] },
  { id: 'us-gulf', name: 'US Gulf', continent: 'North America',
    centroid: [-92.0, 28.0], bbox: [-98.0, 25.0, -85.0, 31.0] },
  { id: 'us-east-coast', name: 'US East Coast', continent: 'North America',
    centroid: [-74.5, 38.0], bbox: [-81.0, 32.0, -69.0, 43.0] },
  { id: 'na-west-coast', name: 'North America West Coast', continent: 'North America',
    centroid: [-126.0, 44.0], bbox: [-135.0, 32.0, -117.0, 52.0] },
  { id: 'mexico-east-coast', name: 'Mexico East Coast', continent: 'North America',
    centroid: [-93.0, 19.5], bbox: [-97.0, 17.0, -89.0, 22.0] },
  { id: 'caribbean-colombia', name: 'Caribbean and Colombia', continent: 'South America',
    centroid: [-74.5, 11.0], bbox: [-78.0, 8.0, -70.0, 14.0] },
  { id: 'guyana-suriname', name: 'Guyana and Suriname', continent: 'South America',
    centroid: [-56.5, 7.5], bbox: [-59.0, 5.0, -53.0, 10.0] },
  { id: 'west-africa', name: 'West Africa', continent: 'Africa',
    centroid: [2.0, 3.0], bbox: [-18.0, -6.0, 12.0, 15.0] },
  { id: 'southern-africa', name: 'Southern Africa', continent: 'Africa',
    centroid: [24.0, -31.0], bbox: [15.0, -36.0, 36.0, -24.0] },
  { id: 'nw-europe-ara', name: 'North West Europe and ARA', continent: 'Europe',
    centroid: [3.5, 52.5], bbox: [-6.0, 48.0, 10.0, 58.0] },
  { id: 'baltic', name: 'Baltic', continent: 'Europe',
    centroid: [20.0, 58.0], bbox: [9.0, 53.0, 30.0, 61.0] },
  { id: 'black-sea', name: 'Black Sea', continent: 'Europe',
    centroid: [34.0, 43.5], bbox: [26.0, 40.0, 42.0, 47.0] },
  { id: 'mediterranean', name: 'Mediterranean', continent: 'Europe',
    centroid: [14.0, 37.0], bbox: [-6.0, 30.0, 36.0, 45.0] },
  { id: 'arab-gulf', name: 'Arab Gulf', continent: 'Asia',
    centroid: [52.0, 26.5], bbox: [46.0, 22.0, 60.0, 30.5] },
  { id: 'west-coast-india', name: 'West Coast India', continent: 'Asia',
    centroid: [70.5, 20.0], bbox: [66.0, 14.0, 75.0, 24.0] },
  { id: 'east-coast-india', name: 'East Coast India', continent: 'Asia',
    centroid: [83.5, 16.0], bbox: [78.0, 10.0, 89.0, 22.0] },
  { id: 'south-east-asia', name: 'South East Asia', continent: 'Asia',
    centroid: [110.0, 0.0], bbox: [95.0, -10.0, 125.0, 8.0] },
  { id: 'south-china', name: 'South China', continent: 'Asia',
    centroid: [115.0, 22.5], bbox: [106.0, 18.0, 122.0, 27.0] },
  { id: 'north-china', name: 'North China', continent: 'Asia',
    centroid: [121.0, 35.0], bbox: [117.0, 29.0, 126.0, 41.0] },
  { id: 'japan-korea', name: 'Japan and Korea', continent: 'Asia',
    centroid: [133.0, 35.0], bbox: [126.0, 30.0, 143.0, 42.0] },
];

// Areas that are one end of a route but have no dossier of their own. Recorded so the UI can say
// so honestly rather than silently dropping the link.
const UNCOVERED = [
  { area: 'East Africa (Dar es Salaam)', routes: ['TC17'] },
  { area: 'Colombo passing point', routes: ['S15_63'] },
  { area: 'West Coast South America', routes: ['TC24'] },
];

function main() {
  const routesDoc = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/routes.json'), 'utf8'));

  const byId = new Map(REGIONS.map((r) => [r.id, { ...r, loads: [], discharges: [] }]));
  for (const rt of routesDoc.routes) {
    if (rt.load_region && byId.has(rt.load_region)) byId.get(rt.load_region).loads.push(rt.code);
    if (rt.discharge_region && byId.has(rt.discharge_region)) byId.get(rt.discharge_region).discharges.push(rt.code);
  }

  const land = loadLand('110m');
  const regions = [...byId.values()].map((r) => {
    r.loads.sort(); r.discharges.sort();
    return {
      ...r,
      route_count: new Set([...r.loads, ...r.discharges]).size,
      // Informational only. A centroid at sea is correct for a maritime region such as the US Gulf
      // or the Black Sea, and on land is correct for a producing region such as Western Australia.
      // Neither is an error; the field exists so the UI can place a label sensibly.
      centroid_at_sea: !d3.geoContains(land, r.centroid),
      dossier: null,   // merged in from the research pass
    };
  });

  const doc = {
    meta: {
      generated: '2026-08-18',
      region_count: regions.length,
      note: 'Twenty-three trade regions. Eighteen were scoped originally; five (Caribbean and Colombia, '
          + 'North America West Coast, South China, Guyana and Suriname, Mexico East Coast) were added '
          + 'after the linkage tool showed eighteen left three routes unreachable from any region. '
          + 'Route linkage is computed by tools/build-region-links.mjs, not hand-listed.',
      figure_discipline: 'Share of world production and share of world seaborne export trade are stored '
          + 'as separate fields with their own reference years and sources. They are different numbers '
          + 'and neither is derived from the other. Any figure with a reference year of 2023 or earlier '
          + 'carries dated: true.',
      uncovered_areas: UNCOVERED,
    },
    regions,
  };

  fs.writeFileSync(path.join(ROOT, 'data/regions.json'), JSON.stringify(doc, null, 2), 'utf8');

  const linked = new Set(regions.flatMap((r) => [...r.loads, ...r.discharges]));
  console.log(`wrote data/regions.json — ${regions.length} regions`);
  console.log(`routes reachable from at least one region: ${linked.size} / ${routesDoc.routes.length}`);
  console.log('');
  console.log('region                     routes  loads  discharges  label anchor');
  for (const r of regions) {
    console.log(`  ${r.id.padEnd(22)} ${String(r.route_count).padStart(5)}  ${String(r.loads.length).padStart(5)}  `
      + `${String(r.discharges.length).padStart(10)}  ${r.centroid_at_sea ? 'at sea' : 'on land'}`);
  }
  const empty = regions.filter((r) => r.route_count === 0);
  if (empty.length) {
    console.log(`\nNOTE — regions no Baltic route touches: ${empty.map((r) => r.id).join(', ')}`);
    console.log('  These are real trade regions but no route in the dataset names them as a load or');
    console.log('  discharge area. The UI shows the dossier with an explicit "no benchmark route" note.');
  }
  console.log(`\nareas with no dossier: ${UNCOVERED.map((u) => u.area).join('; ')}`);
}

main();
