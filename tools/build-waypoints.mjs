#!/usr/bin/env node
// Data-authoring helper (not part of the site build). Writes data/waypoints.json and self-checks
// every coordinate against the vendored Natural Earth land polygons.
//
//   node tools/build-waypoints.mjs [--check-only]
//
// Every waypoint must sit in navigable water, except points explicitly marked `onLandOk` because
// they lie inside an artificial cut that Natural Earth does not model as water (the canals).

import fs from 'node:fs';
import path from 'node:path';
import { d3, ROOT, loadLand, coastVertices, makeCoastIndex, fmt } from './lib/geo.mjs';

// ---------------------------------------------------------------------------
// Chokepoints. `chain` traces the navigable centreline where the passage is long
// enough that a single point would let a great circle cut the corner.
// ---------------------------------------------------------------------------
const CHOKEPOINTS = {
  panama_canal: { name: 'Panama Canal', onLandOk: true,
    chain: [[-79.92, 9.41], [-79.80, 9.28], [-79.68, 9.12], [-79.58, 8.97], [-79.53, 8.88]] },
  suez_canal: { name: 'Suez Canal', onLandOk: true,
    chain: [[32.31, 31.28], [32.32, 31.05], [32.35, 30.60], [32.44, 30.20], [32.56, 29.93]] },
  kiel_canal: { name: 'Kiel Canal', onLandOk: true,
    chain: [[9.15, 53.89], [9.70, 54.15], [10.15, 54.37]] },
  bab_el_mandeb: { name: 'Bab el-Mandeb', chain: [[43.15, 13.05], [43.35, 12.58]] },
  hormuz: { name: 'Strait of Hormuz', chain: [[56.90, 26.30], [56.50, 26.55], [56.15, 26.65]] },
  malacca: { name: 'Malacca Strait',
    chain: [[97.60, 6.40], [99.00, 4.60], [100.40, 3.00], [101.60, 2.10]] },
  singapore_strait: { name: 'Singapore Strait', chain: [[103.40, 1.18], [103.80, 1.23], [104.30, 1.22]] },
  // Canonical direction: Java Sea -> Indian Ocean.
  sunda_strait: { name: 'Sunda Strait', chain: [[105.85, -5.55], [105.55, -6.15]] },
  lombok_strait: { name: 'Lombok Strait', chain: [[115.75, -8.20], [115.80, -8.90]] },
  bosphorus: { name: 'Bosphorus', chain: [[29.14, 41.24], [29.05, 41.11], [28.98, 41.02]] },
  dardanelles: { name: 'Dardanelles', chain: [[26.70, 40.42], [26.40, 40.15], [26.18, 40.03]] },
  // Canonical direction: Atlantic -> Mediterranean. Use 'cp:gibraltar!' for westbound.
  gibraltar: { name: 'Strait of Gibraltar', chain: [[-5.90, 35.95], [-5.35, 35.92]] },
  dover_strait: { name: 'Dover Strait', chain: [[1.50, 50.95], [1.90, 51.20]] },
  skaw: { name: 'Skaw / Skagen', chain: [[10.70, 57.80]] },
  great_belt: { name: 'Great Belt', chain: [[10.95, 55.30], [11.00, 55.00]] },
  cape_of_good_hope: { name: 'Cape of Good Hope', chain: [[18.20, -35.20]] },
  cape_agulhas: { name: 'Cape Agulhas', chain: [[20.02, -35.30]] },
  cape_horn: { name: 'Cape Horn', chain: [[-67.30, -56.30]] },
  torres_strait: { name: 'Torres Strait', chain: [[142.50, -10.05]] },
  bonifacio: { name: 'Strait of Bonifacio', chain: [[9.25, 41.32]] },
  luzon_strait: { name: 'Luzon Strait', chain: [[120.90, 20.70]] },
  taiwan_strait: { name: 'Taiwan Strait', chain: [[119.30, 24.40], [120.60, 25.40]] },
  mozambique_channel: { name: 'Mozambique Channel', chain: [[41.20, -13.50], [38.50, -21.00]] },
  passero: { name: 'Cape Passero', chain: [[15.30, 36.60]] },
  canakkale: { name: 'Çanakkale', chain: [[26.35, 40.12]] },
  colombo_passing: { name: 'Colombo passing', chain: [[79.70, 6.85]] },
};

// ---------------------------------------------------------------------------
// Ports, terminals and offshore loading points. Coordinates are placed in the
// water off the berth so a drawn line does not run inland.
// `zone: true` marks a delivery/redelivery RANGE, drawn as an area in the app,
// never as a pin. The coordinate is a representative point only.
// ---------------------------------------------------------------------------
const PLACES = {
  // --- South America
  tubarao:        { name: 'Tubarão', country: 'BR', lonlat: [-40.22, -20.29] },
  santos:         { name: 'Santos', country: 'BR', lonlat: [-46.30, -24.02] },
  guyana:         { name: 'Guyana (Stabroek offshore)', country: 'GY', lonlat: [-57.20, 7.60] },
  puerto_bolivar: { name: 'Puerto Bolívar', country: 'CO', lonlat: [-71.97, 12.28] },
  covenas:        { name: 'Coveñas', country: 'CO', lonlat: [-75.85, 9.45], offshore: true },
  mamonal:        { name: 'Mamonal (Cartagena)', country: 'CO', lonlat: [-75.62, 10.28] },
  pozos_colorados:{ name: 'Pozos Colorados', country: 'CO', lonlat: [-74.25, 11.15] },
  recalada:       { name: 'Recalada pilot station', country: 'AR', lonlat: [-56.30, -35.17] },

  // --- North America
  rotterdam_ny:   { name: 'New York', country: 'US', lonlat: [-73.95, 40.50] },
  houston:        { name: 'Houston', country: 'US', lonlat: [-94.90, 29.35] },
  galveston_lightering: { name: 'Galveston offshore lightering area', country: 'US', lonlat: [-94.30, 28.85], offshore: true },
  corpus_christi: { name: 'Corpus Christi', country: 'US', lonlat: [-97.20, 27.75] },
  south_west_pass: { name: 'South West Pass (Mississippi)', country: 'US', lonlat: [-89.42, 28.90] },
  us_gulf:        { name: 'US Gulf', country: 'US', lonlat: [-93.50, 28.60], zone: true },
  los_angeles:    { name: 'Los Angeles', country: 'US', lonlat: [-118.25, 33.70] },
  vancouver:      { name: 'Vancouver', country: 'CA', lonlat: [-123.30, 49.28] },
  pacific_area_lightering: { name: 'Pacific Area Lightering', country: null, lonlat: [-126.50, 46.00], offshore: true },
  dos_bocas:      { name: 'Dos Bocas', country: 'MX', lonlat: [-93.20, 18.45] },
  cayo_arcas:     { name: 'Cayo Arcas', country: 'MX', lonlat: [-91.97, 20.20], offshore: true },

  // --- North West Europe
  rotterdam:      { name: 'Rotterdam', country: 'NL', lonlat: [4.05, 51.98] },
  amsterdam:      { name: 'Amsterdam (IJmuiden)', country: 'NL', lonlat: [4.52, 52.47] },
  antwerp:        { name: 'Antwerp', country: 'BE', lonlat: [3.20, 51.55] },
  ara:            { name: 'Amsterdam–Rotterdam–Antwerp range', country: null, lonlat: [3.90, 51.90], zone: true },
  uk_continent:   { name: 'UK–Continent', country: null, lonlat: [1.20, 51.60], zone: true },
  le_havre:       { name: 'Le Havre', country: 'FR', lonlat: [0.05, 49.47] },
  hamburg:        { name: 'Hamburg (Elbe approach)', country: 'DE', lonlat: [8.30, 54.00] },
  wilhelmshaven:  { name: 'Wilhelmshaven (Jade approach)', country: 'DE', lonlat: [8.05, 53.90] },
  hound_point:    { name: 'Hound Point (Firth of Forth)', country: 'GB', lonlat: [-3.40, 56.00] },
  gothenburg:     { name: 'Gothenburg', country: 'SE', lonlat: [11.75, 57.60] },
  fredericia:     { name: 'Fredericia', country: 'DK', lonlat: [9.85, 55.55] },
  tallinn:        { name: 'Tallinn', country: 'EE', lonlat: [24.70, 59.50] },
  primorsk:       { name: 'Primorsk', country: 'RU', lonlat: [28.70, 60.30] },

  // --- Mediterranean and Black Sea
  gibraltar_port: { name: 'Gibraltar', country: 'GI', lonlat: [-5.35, 36.10] },
  lavera:         { name: 'Lavera', country: 'FR', lonlat: [5.00, 43.35] },
  augusta:        { name: 'Augusta', country: 'IT', lonlat: [15.28, 37.20] },
  skikda:         { name: 'Skikda', country: 'DZ', lonlat: [6.93, 36.98] },
  ceyhan:         { name: 'Ceyhan', country: 'TR', lonlat: [35.92, 36.83] },
  cpc:            { name: 'CPC terminal, Novorossiysk', country: 'RU', lonlat: [37.65, 44.62] },

  // --- West and Southern Africa
  bonny_offshore: { name: 'Bonny Offshore Terminal', country: 'NG', lonlat: [7.10, 4.20], offshore: true },
  serpentina:     { name: 'Serpentina FPSO', country: 'GQ', lonlat: [8.35, 3.65], offshore: true },
  lagos:          { name: 'Lagos', country: 'NG', lonlat: [3.35, 6.35] },
  lome_offshore:  { name: 'Lomé offshore', country: 'TG', lonlat: [1.28, 6.05], offshore: true },
  dakar:          { name: 'Dakar', country: 'SN', lonlat: [-17.45, 14.65] },
  douala:         { name: 'Douala', country: 'CM', lonlat: [9.35, 3.85] },
  west_africa:    { name: 'West Africa, Dakar–Douala range', country: null, lonlat: [1.00, 5.00], zone: true },
  saldanha_bay:   { name: 'Saldanha Bay', country: 'ZA', lonlat: [17.90, -33.03] },
  richards_bay:   { name: 'Richards Bay', country: 'ZA', lonlat: [32.15, -28.85] },
  dar_es_salaam:  { name: 'Dar es Salaam', country: 'TZ', lonlat: [39.60, -6.95] },

  // --- Middle East and Indian Ocean
  ras_tanura:     { name: 'Ras Tanura', country: 'SA', lonlat: [50.20, 26.70] },
  jubail:         { name: 'Jubail', country: 'SA', lonlat: [49.70, 27.10] },
  mena_al_ahmadi: { name: 'Mena al Ahmadi', country: 'KW', lonlat: [48.20, 29.05] },
  basrah:         { name: 'Basrah (Al Basrah oil terminal)', country: 'IQ', lonlat: [48.30, 29.65], offshore: true },
  mina_al_fahal:  { name: 'Mina Al Fahal', country: 'OM', lonlat: [58.50, 23.65] },
  sikka:          { name: 'Sikka (Jamnagar)', country: 'IN', lonlat: [69.80, 22.60] },
  vizag:          { name: 'Visakhapatnam', country: 'IN', lonlat: [83.35, 17.65] },
  chennai:        { name: 'Chennai', country: 'IN', lonlat: [80.35, 13.08] },
  paradip:        { name: 'Paradip', country: 'IN', lonlat: [86.75, 20.23] },
  east_coast_india: { name: 'East Coast India, Chennai–Paradip range', country: null, lonlat: [83.50, 16.50], zone: true },
  colombo:        { name: 'Colombo', country: 'LK', lonlat: [79.78, 6.93] },

  // --- South East Asia and Australia
  singapore:      { name: 'Singapore', country: 'SG', lonlat: [103.75, 1.22] },
  seria:          { name: 'Seria', country: 'BN', lonlat: [114.30, 4.65] },
  kalimantan:     { name: 'Kalimantan coal anchorage', country: 'ID', lonlat: [117.60, -1.00], offshore: true },
  indonesia:      { name: 'Indonesia', country: 'ID', lonlat: [114.50, -3.50], zone: true },
  brisbane:       { name: 'Brisbane', country: 'AU', lonlat: [153.30, -27.35] },
  sydney:         { name: 'Sydney', country: 'AU', lonlat: [151.30, -33.85] },
  botany_bay:     { name: 'Botany Bay', country: 'AU', lonlat: [151.25, -34.02] },
  port_hedland:   { name: 'Port Hedland', country: 'AU', lonlat: [118.55, -20.25] },
  dampier:        { name: 'Dampier', country: 'AU', lonlat: [116.70, -20.55] },
  west_australia: { name: 'Western Australia', country: 'AU', lonlat: [117.80, -20.30], zone: true },

  // --- North East Asia
  qingdao:        { name: 'Qingdao', country: 'CN', lonlat: [120.40, 36.02] },
  ningbo:         { name: 'Ningbo-Zhoushan', country: 'CN', lonlat: [122.25, 29.95] },
  shanghai:       { name: 'Shanghai', country: 'CN', lonlat: [122.10, 31.10] },
  dalian:         { name: 'Dalian', country: 'CN', lonlat: [121.80, 38.90] },
  fuzhou:         { name: 'Fuzhou', country: 'CN', lonlat: [119.80, 26.00] },
  fangcheng:      { name: 'Fangchenggang', country: 'CN', lonlat: [108.40, 21.60] },
  hong_kong:      { name: 'Hong Kong', country: 'HK', lonlat: [114.10, 22.20] },
  taipei:         { name: 'Taipei (Keelung)', country: 'TW', lonlat: [121.75, 25.20] },
  yokohama:       { name: 'Yokohama', country: 'JP', lonlat: [139.75, 35.40] },
  chiba:          { name: 'Chiba', country: 'JP', lonlat: [140.00, 35.55] },
  yeosu:          { name: 'Yeosu', country: 'KR', lonlat: [127.75, 34.75] },

  // --- Ranges used as delivery / redelivery zones
  north_china:    { name: 'North China, Shanghai–Dalian range', country: null, lonlat: [122.00, 35.00], zone: true },
  south_china:    { name: 'South China, Fuzhou–Fangcheng range', country: null, lonlat: [116.50, 22.50], zone: true },
  china_japan:    { name: 'China–Japan range', country: null, lonlat: [126.00, 32.00], zone: true },
  china_south_korea: { name: 'China–South Korea range', country: null, lonlat: [124.00, 34.00], zone: true },
  hk_south_korea: { name: 'Hong Kong–South Korea range incl. Taiwan', country: null, lonlat: [122.50, 28.00], zone: true },
  skaw_passero:   { name: 'Skaw–Passero range', country: null, lonlat: [-6.50, 46.50], zone: true },
  skaw_gibraltar: { name: 'Skaw–Gibraltar range', country: null, lonlat: [-6.00, 45.50], zone: true },
  gibraltar_hamburg: { name: 'Gibraltar–Hamburg range', country: null, lonlat: [-5.80, 48.40], zone: true },
  singapore_japan: { name: 'Singapore–Japan range', country: null, lonlat: [120.00, 20.00], zone: true },
};

function main() {
  const land = loadLand('50m');
  const nearestCoastKm = makeCoastIndex(coastVertices(land));
  const failures = [];
  let checked = 0;

  for (const [key, cp] of Object.entries(CHOKEPOINTS)) {
    cp.chain.forEach((p, i) => {
      checked++;
      const onLand = d3.geoContains(land, p);
      if (onLand && !cp.onLandOk) {
        failures.push({ key: `${key}[${i}]`, name: cp.name, point: p, inlandKm: nearestCoastKm(p) });
      }
    });
  }
  for (const [key, pl] of Object.entries(PLACES)) {
    checked++;
    const onLand = d3.geoContains(land, pl.lonlat);
    if (onLand) failures.push({ key, name: pl.name, point: pl.lonlat, inlandKm: nearestCoastKm(pl.lonlat) });
  }

  console.log(`waypoint self-check: ${checked} coordinates against land-50m`);
  if (failures.length) {
    console.log(`\n${failures.length} ON LAND — fix these:`);
    for (const f of failures.sort((a, b) => b.inlandKm - a.inlandKm)) {
      console.log(`  ${f.key.padEnd(28)} ${f.name.padEnd(38)} ${fmt(f.point)}  ${f.inlandKm.toFixed(1)} km inland`);
    }
  } else {
    console.log('all coordinates are in navigable water (canals exempted by declaration)');
  }

  if (process.argv.includes('--check-only')) { process.exit(failures.length ? 1 : 0); }

  const doc = {
    meta: {
      generated: '2026-08-18',
      atlas: 'Natural Earth via world-atlas 2.0.2, land-50m',
      note: 'Coordinates are placed by this project in navigable water and self-checked against land '
          + 'polygons. They are approximate and are not sourced from a nautical chart. Points marked '
          + '"zone" are delivery/redelivery ranges: the coordinate is a representative point, not a '
          + 'port, and the app draws them as areas. See docs/open-questions.md OQ-12.',
      canal_note: 'Canal chains sit inside land polygons because Natural Earth does not model canals '
                + 'as water. They are declared onLandOk and are exempt in the validator.',
    },
    chokepoints: CHOKEPOINTS,
    places: PLACES,
  };
  fs.writeFileSync(path.join(ROOT, 'data/waypoints.json'), JSON.stringify(doc, null, 2), 'utf8');
  console.log(`\nwrote data/waypoints.json — ${Object.keys(CHOKEPOINTS).length} chokepoints, ${Object.keys(PLACES).length} places`);
  process.exit(failures.length ? 1 : 0);
}

main();
