#!/usr/bin/env node
// Data-authoring helper (not part of the site build). Composes an ordered waypoint chain for every
// route, splits it at the antimeridian, computes its length, and writes the geometry back into
// data/routes.json.
//
//   node tools/build-geometry.mjs
//   node tools/validate-routes.mjs      <-- always run this afterwards
//
// A route chain is a list of tokens:
//   'place:qingdao'        a port or terminal from data/waypoints.json
//   'cp:malacca'           a chokepoint; expands to its full navigable centreline chain
//   'cp:malacca!'          the same chain reversed
//   [lon, lat]             an inline ocean-shaping point
//   'corridor:NAME'        a named ocean corridor from CORRIDORS below
//   'corridor:NAME!'       the same corridor reversed
//
// Ocean corridors exist so that, for example, every Cape of Good Hope routing is drawn on the same
// track. They are shaping geometry, not claims about a specific voyage.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, chainLengthNm, crossesAntimeridian, d3 } from './lib/geo.mjs';

const wp = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/waypoints.json'), 'utf8'));

// ---------------------------------------------------------------------------
// Ocean corridors, written west-to-east / north-to-south as named.
// ---------------------------------------------------------------------------
const CORRIDORS = {
  // Brazil <-> North West Europe, up the mid Atlantic and into the Western Approaches
  BR_NWEUR: [[-39.0, -19.0], [-37.0, -14.0], [-34.0, -9.5], [-32.5, -4.0], [-30.0, 4.0], [-26.0, 14.0],
             [-21.0, 24.0], [-16.5, 33.0], [-12.5, 40.0], [-10.0, 44.0], [-7.0, 47.0], [-5.5, 48.6]],
  // Brazil / River Plate <-> Cape of Good Hope, across the South Atlantic
  BR_CAPE: [[-40.0, -24.0], [-33.0, -29.0], [-20.0, -32.0], [-6.0, -34.0], [8.0, -35.0]],
  // Cape of Good Hope <-> Malacca north-west entrance, across the Indian Ocean
  CAPE_MALACCA: [[24, -36], [38, -32], [52, -24], [66, -14], [78, -6], [88, 1], [94, 5.0]],
  // Bab el-Mandeb / Gulf of Aden <-> Malacca, passing south of Sri Lanka
  ADEN_MALACCA: [[58.0, 14.0], [65.0, 10.0], [72.0, 6.5], [80.0, 3.5], [88.0, 3.5], [94.0, 5.0]],
  // Strait of Hormuz <-> Malacca, across the Arabian Sea and Bay of Bengal
  GULF_MALACCA: [[57.5, 25.0], [61.0, 21.0], [66.0, 15.0], [73.0, 8.0], [82.0, 4.5], [90.0, 4.0], [94.0, 5.0]],
  // Inner Persian Gulf: loading ports <-> the Strait of Hormuz, held off the Iranian coast
  GULF_INNER: [[51.8, 27.0], [53.5, 26.2], [55.2, 26.3]],
  // Gulf of Oman <-> Bab el-Mandeb, around Ras al Hadd and along the Omani and Yemeni coast
  OMAN_ADEN: [[58.5, 24.5], [60.0, 22.3], [59.5, 20.5], [57.0, 17.5], [54.0, 14.0],
              [50.0, 12.2], [45.5, 12.2]],
  // Malacca / Singapore <-> the East China Sea, up the South China Sea
  SCS_NORTH: [[105.2, 2.4], [108.5, 6.5], [112, 12], [115.5, 17.5], [118.5, 21.5]],
  // Taiwan Strait exit <-> Ningbo, held off the Zhejiang coast
  ECS_SOUTH: [[121.0, 26.0], [122.3, 28.2]],
  // East China Sea approaches
  ECS: [[122.6, 29.6], [123.2, 31.5], [123.5, 33.8]],
  // Gibraltar <-> Suez, along the Mediterranean via the Sicily Channel
  MED_EAST: [[-2.0, 36.0], [2.0, 37.5], [7.0, 38.3], [11.5, 37.4], [16.0, 34.5], [22.0, 33.2],
             [27.0, 32.2], [31.6, 31.5]],
  // Suez <-> Bab el-Mandeb, down the Gulf of Suez and the Red Sea
  RED_SEA: [[32.70, 29.40], [33.20, 28.40], [34.20, 27.20], [35.50, 24.50], [37.20, 21.50],
            [39.50, 18.50], [41.50, 15.80], [42.60, 14.20]],
  // Bab el-Mandeb <-> the Arabian Sea, out through the Gulf of Aden
  ADEN: [[44.5, 12.2], [49.0, 12.2], [54.0, 13.5], [58.0, 14.5]],
  // West Africa <-> North West Europe, standing well off the African bulge
  WAF_NWEUR: [[2.0, 3.0], [-2.0, 2.5], [-8.0, 3.5], [-14.0, 7.0], [-18.0, 12.0], [-19.5, 17.0],
              [-19.5, 23.0], [-18.0, 29.0], [-14.0, 34.0], [-11.5, 39.0], [-10.0, 43.0],
              [-7.0, 47.0], [-5.5, 48.6]],
  // West Africa <-> east coast South America
  WAF_ECSA: [[-2.0, 2.0], [-14.0, -3.0], [-25.0, -12.0], [-33.0, -19.0], [-38.0, -23.0], [-43.0, -24.5]],
  // US Gulf <-> the open Atlantic through the Florida Straits
  USG_ATLANTIC: [[-91, 27], [-86, 24.5], [-81.0, 24.0], [-79.0, 27.5], [-75.5, 31.5]],
  // US east coast <-> North West Europe, the northern great-circle track
  USEC_NWEUR: [[-70, 38], [-58, 44], [-42, 49], [-25, 51], [-12, 50], [-6.5, 49.2]],
  // US Gulf <-> Panama, across the western Caribbean
  USG_PANAMA: [[-92, 25], [-88.5, 22.5], [-85.0, 21.5], [-84.0, 18.0], [-81.5, 13.0], [-80.2, 10.5]],
  // Panama Pacific <-> North Asia, the transpacific track (crosses the antimeridian)
  PANAMA_NASIA: [[-79.6, 8.2], [-79.2, 7.0], [-81.5, 5.8], [-86.0, 6.8], [-100, 12], [-120, 19], [-140, 27],
                 [-160, 33], [-175, 36], [-180, 37],
                 [180, 37], [170, 38], [158, 37], [148, 35], [139, 33], [133, 31], [128, 30]],
  // Caribbean <-> US Gulf
  CARIB_USG: [[-77, 12], [-80, 17], [-84, 21], [-88, 25], [-93.5, 27.5]],
  // North West Europe internal: Skaw <-> the Continent
  BALTIC_ARA: [[11.2, 57.6], [9.0, 57.6], [6.5, 56.0], [4.8, 54.0], [4.3, 52.8]],
  // Western Australia <-> Lombok Strait
  WAUS_LOMBOK: [[117.5, -19.0], [116.5, -14.0], [116.0, -10.5]],
  // Lombok <-> North Asia via the Makassar Strait and east of the Philippines
  MAKASSAR_PHIL: [[117.0, -5.0], [118.5, -1.0], [120.5, 2.0], [123.0, 4.5], [126.0, 6.0],
                  [129.0, 9.0], [130.5, 14.0], [130.0, 20.0], [128.0, 25.0], [126.0, 28.5]],
  // South China Sea <-> Java Sea through the Karimata Strait
  KARIMATA: [[110.5, 4.5], [109.0, 1.0], [108.5, -2.5], [110.5, -4.5], [113.0, -4.2]],
  // Java Sea <-> Arafura Sea, passing south of Sulawesi and through the Banda Sea
  JAVA_ARAFURA: [[113.0, -4.5], [116.0, -5.5], [119.0, -6.8], [123.0, -7.5], [128.0, -8.5],
                 [133.0, -9.5], [138.0, -9.5], [141.5, -9.4]],
  // Torres Strait <-> the New South Wales coast, outside the Great Barrier Reef
  EAUS_COAST: [[144.5, -11.0], [147.5, -14.5], [151.0, -19.5], [153.5, -24.0], [153.6, -28.0],
               [153.4, -31.0], [152.3, -33.3]],
  // Japan / Korea <-> US west coast
  NASIA_USWC: [[142, 36], [155, 40], [170, 44], [180, 46], [-180, 46], [-165, 47], [-145, 45],
               [-130, 40], [-122, 34.5]],
  // Korea Strait <-> the Pacific east of Honshu, passing south of Japan
  JAPAN_SOUTH: [[129.0, 33.8], [129.3, 31.8], [131.0, 30.3], [134.0, 31.5], [137.5, 32.8],
                [140.5, 33.8], [142.0, 36.0]],
};

// ---------------------------------------------------------------------------
// Route chains.
// ---------------------------------------------------------------------------
const CHAINS = {
  // ---- Capesize voyage
  C2: ['place:tubarao', 'corridor:BR_NWEUR', 'cp:dover_strait', 'place:rotterdam'],
  C3: ['place:tubarao', 'corridor:BR_CAPE', 'cp:cape_of_good_hope', 'cp:cape_agulhas',
       'corridor:CAPE_MALACCA', 'cp:malacca', 'cp:singapore_strait', 'corridor:SCS_NORTH',
       'cp:taiwan_strait', 'corridor:ECS_SOUTH', 'corridor:ECS', 'place:qingdao'],
  C5: ['place:west_australia', 'corridor:WAUS_LOMBOK', 'cp:lombok_strait!', 'corridor:MAKASSAR_PHIL',
       [124.5, 31.0], 'place:qingdao'],
  C7: ['place:puerto_bolivar', [-70, 15], [-64, 22], [-55, 30], [-45, 38], [-30, 45], [-15, 48.5],
       [-7, 49.2], 'cp:dover_strait', 'place:rotterdam'],
  C17: ['place:saldanha_bay', [17, -35], 'cp:cape_agulhas', 'corridor:CAPE_MALACCA', 'cp:malacca',
        'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH',
        'corridor:ECS', 'place:qingdao'],

  // ---- Capesize time charter (representative rotations)
  C8_182: ['place:gibraltar_hamburg', [-9, 47], [-20, 45], [-40, 42], [-60, 40], [-72, 38],
           [-60, 41], [-40, 44], [-20, 47], [-9, 48.5], 'place:gibraltar_hamburg'],
  C9_182: ['place:ara', 'cp:dover_strait!', [-2, 49.5], [-8, 47.5], [-11.5, 41], [-9.8, 37],
           'cp:gibraltar', 'corridor:MED_EAST', 'cp:suez_canal', 'corridor:RED_SEA',
           'cp:bab_el_mandeb', 'corridor:ADEN_MALACCA', 'cp:malacca', 'cp:singapore_strait',
           'corridor:SCS_NORTH', 'cp:taiwan_strait', 'place:china_japan'],
  C10_182: ['place:qingdao', 'corridor:ECS!', 'corridor:ECS_SOUTH!', 'cp:taiwan_strait!',
            [119.5, 22.5], [121.5, 21.0], [124.0, 24.0], [126.0, 28.0], 'place:china_japan'],
  C14_182: ['place:qingdao', 'corridor:ECS!', 'corridor:ECS_SOUTH!', 'cp:taiwan_strait!',
            'corridor:SCS_NORTH!', 'cp:singapore_strait!', 'cp:malacca!', 'corridor:CAPE_MALACCA!',
            'cp:cape_agulhas', 'cp:cape_of_good_hope', 'corridor:BR_CAPE!', 'place:tubarao'],
  C16_182: ['place:china_japan', 'corridor:ECS!', 'corridor:ECS_SOUTH!', 'cp:taiwan_strait!',
            'corridor:SCS_NORTH!', 'cp:singapore_strait!', 'cp:malacca!', 'corridor:CAPE_MALACCA!',
            'cp:cape_agulhas', 'cp:cape_of_good_hope', [10, -33], [-5, -20], [-14, 0], [-19, 20],
            [-16.5, 33], [-10.5, 41], [-9.5, 44], 'place:skaw_passero'],

  // ---- Panamax time charter
  P1A_82: ['place:skaw_gibraltar', [-12, 45], [-30, 43], [-50, 41], [-68, 39], [-74, 37],
           [-60, 42], [-40, 46], [-20, 48], [-9, 47], 'place:skaw_gibraltar'],
  P2A_82: ['place:skaw_gibraltar', [-9.8, 43], [-9.9, 37.2], [-7.5, 36.3], 'cp:gibraltar', 'corridor:MED_EAST',
           'cp:suez_canal', 'corridor:RED_SEA', 'cp:bab_el_mandeb', 'corridor:ADEN_MALACCA',
           'cp:malacca', 'cp:singapore_strait', 'corridor:SCS_NORTH', 'place:hk_south_korea'],
  P3A_82: ['place:hk_south_korea', [124, 26], [130, 28], [138, 31], [148, 33], [160, 36],
           [158, 39], [148, 37], [138, 32], [130, 29], 'place:hk_south_korea'],
  P4_82: ['place:hk_south_korea', 'corridor:SCS_NORTH!', 'cp:singapore_strait!', 'cp:malacca!',
          'corridor:ADEN_MALACCA!', 'cp:bab_el_mandeb!', 'corridor:RED_SEA!', 'cp:suez_canal!',
          'corridor:MED_EAST!', 'cp:gibraltar!', [-9.8, 37], [-10.5, 42], 'place:skaw_gibraltar'],
  P5_82: ['place:south_china', [114.5, 19], [112.5, 12], 'corridor:KARIMATA', 'place:indonesia',
          'corridor:KARIMATA!', [112.5, 12], [114.5, 19], 'place:south_china'],
  P6_82: ['place:singapore', 'cp:malacca!', 'corridor:CAPE_MALACCA!', 'cp:cape_agulhas',
          'cp:cape_of_good_hope', [8, -35], [-6, -34], [-20, -32], [-33, -19], [-32.5, -4],
          [-30, 4], [-24, 16], [-19, 26], [-16.5, 33], 'cp:gibraltar', 'corridor:MED_EAST',
          'cp:suez_canal', 'corridor:RED_SEA', 'cp:bab_el_mandeb', 'corridor:ADEN_MALACCA',
          'cp:malacca', 'cp:singapore_strait', 'corridor:SCS_NORTH', 'place:hk_south_korea'],
  P7: ['place:south_west_pass', 'corridor:USG_PANAMA', 'cp:panama_canal', 'corridor:PANAMA_NASIA',
       [125, 31], 'place:qingdao'],
  P8: ['place:santos', [-43, -24.5], 'corridor:BR_CAPE', 'cp:cape_of_good_hope', 'cp:cape_agulhas',
       'corridor:CAPE_MALACCA', 'cp:malacca', 'cp:singapore_strait', 'corridor:SCS_NORTH',
       'cp:taiwan_strait', 'corridor:ECS_SOUTH', 'corridor:ECS', 'place:qingdao'],

  // ---- Supramax time charter
  S1B_63: ['cp:canakkale', [25.5, 39.5], [26.5, 36.5], [29.5, 33.5], [32.0, 31.6], 'cp:suez_canal',
           'corridor:RED_SEA', 'cp:bab_el_mandeb', 'corridor:ADEN_MALACCA', 'cp:malacca',
           'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH',
           'place:china_south_korea'],
  S1C_63: ['place:south_west_pass', 'corridor:USG_PANAMA', 'cp:panama_canal',
           'corridor:PANAMA_NASIA', [125, 31], 'place:north_china'],
  S2_63: ['place:north_china', 'corridor:ECS!', 'corridor:ECS_SOUTH!', 'cp:taiwan_strait!',
          'corridor:SCS_NORTH!', 'corridor:KARIMATA', 'place:indonesia', 'corridor:KARIMATA!',
          'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH', 'corridor:ECS',
          'place:north_china'],
  S3_63: ['place:north_china', 'corridor:ECS!', 'corridor:ECS_SOUTH!', 'cp:taiwan_strait!',
          'corridor:SCS_NORTH!', 'cp:singapore_strait!', 'cp:malacca!', 'corridor:CAPE_MALACCA!',
          'cp:cape_agulhas', 'cp:cape_of_good_hope', [12, -30], [8, -18], [5, -6],
          'place:west_africa'],
  S4A_63: ['place:us_gulf', 'corridor:USG_ATLANTIC', 'corridor:USEC_NWEUR', 'place:skaw_passero'],
  S4B_63: ['place:skaw_passero', 'corridor:USEC_NWEUR!', 'corridor:USG_ATLANTIC!', 'place:us_gulf'],
  S5_63: ['place:west_africa', 'corridor:WAF_ECSA', 'place:santos', [-43, -24.5], 'corridor:BR_CAPE',
          'cp:cape_of_good_hope', 'cp:cape_agulhas', 'corridor:CAPE_MALACCA', 'cp:malacca',
          'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH',
          'corridor:ECS', 'place:north_china'],
  S8_63: ['place:south_china', [114.5, 18], [112.5, 11], 'corridor:KARIMATA', 'place:indonesia',
          [111.0, -4.5], [108.0, -4.5], [106.2, -5.2], 'cp:sunda_strait', [104.5, -7.0],
          [100.0, -6.5], [93.0, -2.0], [87.0, 3.0], [84.0, 9.0], 'place:east_coast_india'],
  S9_63: ['place:west_africa', 'corridor:WAF_ECSA', 'place:santos', 'corridor:WAF_ECSA!',
          'corridor:WAF_NWEUR', 'place:skaw_passero'],
  S10_63: ['place:south_china', [114.5, 18], [112.5, 11], 'corridor:KARIMATA', 'place:indonesia',
           'corridor:KARIMATA!', [112.5, 11], [114.5, 18], 'place:south_china'],
  S15_63: ['cp:colombo_passing', [78, 3], [72, -6], [62, -18], [48, -27], [36, -33],
           'cp:cape_agulhas', [24, -36], [38, -32], 'corridor:CAPE_MALACCA', 'cp:malacca',
           'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH',
           'place:china_south_korea'],

  // ---- Dirty tankers
  TD2: ['place:ras_tanura', 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:GULF_MALACCA', 'cp:malacca',
        'place:singapore'],
  TD3C: ['place:ras_tanura', 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:GULF_MALACCA', 'cp:malacca',
         'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH',
         'place:ningbo'],
  TD6: ['place:cpc', [35, 43], [31, 42.5], 'cp:bosphorus!', [28.5, 40.6], 'cp:dardanelles',
        [25, 39.0], [23.5, 36.0], [20.0, 36.3], [16.5, 36.2], 'place:augusta'],
  TD7: ['place:hound_point', [-2, 56.2], [1, 55.5], [4, 54.5], 'place:wilhelmshaven'],
  TD8: ['place:mena_al_ahmadi', [50, 28], 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:GULF_MALACCA',
        'cp:malacca', 'place:singapore'],
  TD9: ['place:covenas', [-77, 11], [-81, 15], [-85, 20], [-90, 25], [-95.5, 27.5],
        'place:corpus_christi'],
  TD14: ['place:seria', [114.6, 5.6], [115.0, 6.8], [117.0, 7.6], [119.0, 6.0], [119.3, 2.5],
         [118.8, -2.0], [118.2, -5.5], [120.0, -7.6], [123.0, -7.5], [128.0, -8.5], [133.0, -9.5],
         [138.0, -9.5], [141.5, -9.4], 'cp:torres_strait', [144.5, -11.0], [147.5, -14.5],
         [151.0, -19.5], [153.5, -24.0], [153.9, -26.8], 'place:brisbane'],
  TD15: ['place:serpentina', 'place:bonny_offshore', [6, 2], [4, -4], [8, -18], [14, -30],
         'cp:cape_of_good_hope', 'cp:cape_agulhas', 'corridor:CAPE_MALACCA', 'cp:malacca',
         'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH',
         'place:ningbo'],
  TD19: ['place:ceyhan', [34, 35.5], [30, 34.5], [22, 34.0], [15.5, 36.2], [11.5, 37.5],
         [7.5, 39.0], [5.5, 42], 'place:lavera'],
  TD20: ['place:bonny_offshore', 'corridor:WAF_NWEUR', 'cp:dover_strait', 'place:rotterdam'],
  TD21: ['place:mamonal', 'corridor:CARIB_USG', 'place:houston'],
  TD22: ['place:galveston_lightering', [-93, 27], [-88, 24], [-82, 23.5], [-77, 25], [-70, 26],
         [-58, 20], [-45, 8], [-32, -3], [-25, -13], [-15, -25], [0, -33], 'cp:cape_of_good_hope',
         'cp:cape_agulhas', 'corridor:CAPE_MALACCA', 'cp:malacca', 'cp:singapore_strait',
         'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH', 'place:ningbo'],
  TD23: ['place:basrah', [49.5, 29], 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:OMAN_ADEN',
         'cp:bab_el_mandeb!', 'corridor:RED_SEA!', 'cp:suez_canal!', [32, 32], [28, 33.5],
         [22, 34.0], [15.5, 36.2], [11.5, 37.5], [8.0, 38.6], [5.5, 41.5], 'place:lavera'],
  TD25: ['place:houston', 'corridor:USG_ATLANTIC', 'corridor:USEC_NWEUR', 'cp:dover_strait',
         'place:rotterdam'],
  TD26: ['place:dos_bocas', 'place:cayo_arcas', [-93.5, 22], [-95, 26.5], 'place:houston'],
  TD27: ['place:guyana', [-55, 12], [-50, 20], [-42, 30], [-32, 40], [-20, 47], [-12, 49],
         [-7, 49.2], 'cp:dover_strait', 'place:rotterdam'],
  TD28: ['place:vancouver', [-123.2, 48.4], [-124.5, 48.35], [-126.5, 48.6], [-135, 50], [-150, 50],
         [-170, 48], [-180, 45], [180, 45], [170, 42], [158, 38], [148, 35], [139, 33], [133, 31],
         [128, 30], [125, 30], 'place:ningbo'],
  TD29: ['place:vancouver', [-123.2, 48.4], [-124.5, 48.35], 'place:pacific_area_lightering'],
  TD32: ['place:gothenburg', [11.6, 57.7], 'cp:skaw', 'corridor:BALTIC_ARA', 'place:rotterdam'],
  TD33: ['place:corpus_christi', 'corridor:USG_ATLANTIC', 'corridor:USEC_NWEUR',
         'cp:dover_strait', 'place:rotterdam'],
  TD34: ['place:mina_al_fahal', [59.0, 24.2], [60.3, 22.3], [61.5, 20.5], [66.0, 15.0], [73.0, 8.0],
         [82.0, 4.5], [90.0, 4.0], [94.0, 5.0], 'cp:malacca', 'cp:singapore_strait',
         'corridor:SCS_NORTH', 'cp:taiwan_strait', 'corridor:ECS_SOUTH', 'place:ningbo'],
  TD18: ['place:tallinn', [23, 59.5], [19.5, 58.5], [18.5, 56.5], [15.5, 55.3], 'cp:great_belt!',
         [10.8, 56.5], 'cp:skaw', 'corridor:BALTIC_ARA', 'place:amsterdam'],

  // ---- Clean tankers
  TC1: ['place:ras_tanura', 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:GULF_MALACCA', 'cp:malacca',
        'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:luzon_strait', [124, 23], [129, 27],
        [134, 31], [138.5, 34], 'place:yokohama'],
  TC2_37: ['place:rotterdam', 'cp:dover_strait!', 'corridor:USEC_NWEUR!', 'place:rotterdam_ny'],
  TC5: ['place:ras_tanura', 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:GULF_MALACCA', 'cp:malacca',
        'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:luzon_strait', [124, 23], [129, 27],
        [134, 31], [138.5, 34], 'place:yokohama'],
  TC6: ['place:skikda', [7.5, 38], [6, 41], 'place:lavera'],
  TC7: ['place:singapore', [105, 0.5], [108.5, -2.5], 'corridor:JAVA_ARAFURA', 'cp:torres_strait',
        'corridor:EAUS_COAST', 'place:sydney'],
  TC8: ['place:jubail', 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:OMAN_ADEN', 'cp:bab_el_mandeb!',
        'corridor:RED_SEA!', 'cp:suez_canal!', 'corridor:MED_EAST!', 'cp:gibraltar!', [-9.8, 37],
        [-10.5, 42], [-9.5, 45], [-7, 47.5], 'cp:dover_strait', 'place:rotterdam'],
  TC10: ['place:yeosu', 'corridor:JAPAN_SOUTH', 'corridor:NASIA_USWC', 'place:los_angeles'],
  TC11: ['place:yeosu', [127, 33], [124, 28], 'cp:taiwan_strait!', 'corridor:SCS_NORTH!',
         'place:singapore'],
  TC12: ['place:sikka', [69.0, 22.8], [68.3, 22.2], [67.9, 21.0], [70.0, 17.0], [72.5, 13.0], [77.0, 6.5], [82.0, 4.5], [90.0, 4.0], [94.0, 5.0],
         'cp:malacca', 'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:luzon_strait',
         [125, 23], [131, 28], [137, 33], 'place:chiba'],
  TC14: ['place:houston', 'corridor:USG_ATLANTIC', 'corridor:USEC_NWEUR', 'cp:dover_strait',
         [4.0, 52.3], 'place:amsterdam'],
  TC15: ['place:skikda', [9.5, 37.4], [14.0, 35.0], [22.0, 33.2], [27.0, 32.2], [31.6, 31.5],
         'cp:suez_canal', 'corridor:RED_SEA', 'cp:bab_el_mandeb', 'corridor:ADEN_MALACCA',
         'cp:malacca', 'cp:singapore_strait', 'corridor:SCS_NORTH', 'cp:luzon_strait',
         [125, 23], [131, 28], [137, 33], 'place:chiba'],
  TC16: ['place:amsterdam', [3.5, 52.2], 'cp:dover_strait!', [-2, 49.5], [-8, 47.5], [-11.5, 41],
         [-10.0, 36.0], [-11.0, 31.0], [-18.0, 24.0], [-19.5, 17.0], [-14.0, 7.0], [-10.0, 4.0],
         [-4.0, 2.0], [1.0, 4.5], 'place:lome_offshore'],
  TC17: ['place:jubail', 'corridor:GULF_INNER', 'cp:hormuz!', [58.5, 24.5], [60.0, 22.3],
         [59.5, 20.5], [56.0, 15.0], [52.0, 8.0], [47.0, 0.0], [42.5, -6.0],
         'place:dar_es_salaam'],
  TC18: ['place:houston', [-93, 26], [-86.0, 23.6], [-80.0, 23.8], [-75.0, 23.0], [-73.5, 20.6],
         [-72.5, 18.0], [-68.0, 15.0], [-63.0, 13.5], [-58.0, 10.0], [-51.0, 7.0], [-45.0, 1.5],
         [-40.0, -1.5], [-36.0, -3.5], [-34.2, -6.0], [-33.5, -12.0], [-38, -20], [-43, -24],
         'place:santos'],
  TC19: ['place:amsterdam', [3.5, 52.2], 'cp:dover_strait!', [-2, 49.5], [-8, 47.5], [-11.5, 41],
         [-10.0, 36.0], [-11.0, 31.0], [-18.0, 24.0], [-19.5, 17.0], [-14.0, 7.0], [-10.0, 4.0],
         [-3.0, 2.5], 'place:lagos'],
  TC20: ['place:jubail', 'corridor:GULF_INNER', 'cp:hormuz!', 'corridor:OMAN_ADEN', 'cp:bab_el_mandeb!',
         'corridor:RED_SEA!', 'cp:suez_canal!', 'corridor:MED_EAST!', 'cp:gibraltar!', [-9.8, 37],
         [-10.5, 42], [-9.5, 45], [-7, 47.5], 'cp:dover_strait', 'place:rotterdam'],
  TC21: ['place:houston', [-94, 27], [-89, 24], [-84, 20], [-79, 15], 'place:pozos_colorados'],
  TC22: ['place:yeosu', [129, 33], [130.5, 28], [131, 22], [130, 15], [128, 8], [126, 2],
         [126, -4], [128.0, -8.5], [133.0, -9.5], [138.0, -9.5], [141.5, -9.4],
         'cp:torres_strait', 'corridor:EAUS_COAST', 'place:botany_bay'],
  TC23: ['place:ara', [3.2, 52.2], [2, 51.8], 'place:uk_continent'],
  TC24: ['place:us_gulf', 'corridor:USG_PANAMA', 'cp:panama_canal', [-79.9, 8.0], [-81.5, 4.0],
         [-82.5, -2.0], [-82.0, -10.0], [-79.5, -16.0], [-75.5, -19.0]],
};

// ---------------------------------------------------------------------------
function expand(token) {
  if (Array.isArray(token)) return [token];
  const rev = token.endsWith('!');
  const key = rev ? token.slice(0, -1) : token;
  const [kind, name] = key.split(':');
  let pts;
  if (kind === 'place') {
    const p = wp.places[name];
    if (!p) throw new Error(`unknown place: ${name}`);
    pts = [p.lonlat];
  } else if (kind === 'cp') {
    const c = wp.chokepoints[name];
    if (!c) throw new Error(`unknown chokepoint: ${name}`);
    pts = c.chain.map((x) => x.slice());
  } else if (kind === 'corridor') {
    const c = CORRIDORS[name];
    if (!c) throw new Error(`unknown corridor: ${name}`);
    pts = c.map((x) => x.slice());
  } else {
    throw new Error(`unknown token kind: ${token}`);
  }
  return rev ? pts.slice().reverse() : pts;
}

function dedupe(coords) {
  const out = [];
  for (const p of coords) {
    const last = out[out.length - 1];
    if (last && Math.abs(last[0] - p[0]) < 1e-9 && Math.abs(last[1] - p[1]) < 1e-9) continue;
    out.push(p);
  }
  return out;
}

/** Split a chain into parts wherever it jumps the antimeridian, inserting the +/-180 crossing. */
function splitAntimeridian(coords) {
  const parts = [];
  let cur = [coords[0]];
  for (let i = 1; i < coords.length; i++) {
    const a = coords[i - 1], b = coords[i];
    if (crossesAntimeridian(a, b)) {
      const sign = a[0] > 0 ? 1 : -1;
      // latitude where the track meets the meridian, by longitude-proportional interpolation
      const da = sign * 180 - a[0];
      const db = b[0] - -sign * 180;
      const t = Math.abs(da) / (Math.abs(da) + Math.abs(db) || 1);
      const lat = a[1] + (b[1] - a[1]) * t;
      cur.push([sign * 180, lat]);
      parts.push(cur);
      cur = [[-sign * 180, lat], b];
    } else {
      cur.push(b);
    }
  }
  parts.push(cur);
  return parts.filter((p) => p.length > 1);
}

function main() {
  const routesFile = path.join(ROOT, 'data/routes.json');
  const doc = JSON.parse(fs.readFileSync(routesFile, 'utf8'));
  let built = 0, missing = [];

  for (const r of doc.routes) {
    const chain = CHAINS[r.code];
    if (!chain) { missing.push(r.code); continue; }
    const coords = dedupe(chain.flatMap(expand));
    const parts = splitAntimeridian(coords);

    r.geometry = parts.length === 1
      ? { type: 'LineString', coordinates: parts[0] }
      : { type: 'MultiLineString', coordinates: parts };
    r.distance_nm = Math.round(parts.reduce((t, p) => t + chainLengthNm(p), 0));
    r.distance_method =
      'Sum of great-circle distances along this project\'s ordered waypoint chain, from '
      + 'data/waypoints.json plus named ocean corridors. Computed here, not sourced: no public source '
      + 'publishes a distance per Baltic route. Checked against rough broker reference distances on '
      + 'eighteen routes it lands within about 11 per cent, most within 5, skewing slightly long '
      + 'because the corridors deviate around land. Approximate. Not for freight calculation.';
    r.waypoint_chain = chain.map((t) => (Array.isArray(t) ? `[${t[0]},${t[1]}]` : t));
    r.antimeridian_split = parts.length > 1;
    built++;
  }

  fs.writeFileSync(routesFile, JSON.stringify(doc, null, 2), 'utf8');
  console.log(`geometry built for ${built}/${doc.routes.length} routes`);
  if (missing.length) console.log(`no chain defined for: ${missing.join(', ')}`);
  const split = doc.routes.filter((r) => r.antimeridian_split).map((r) => r.code);
  console.log(`antimeridian-split routes: ${split.length ? split.join(', ') : 'none'}`);
}

main();
