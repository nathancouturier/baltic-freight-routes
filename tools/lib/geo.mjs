// Shared geographic helpers for the route validators.
// Pure Node, no build step, no network. Loads the vendored Natural Earth atlas.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..', '..');

export const d3 = require(path.join(ROOT, 'vendor/d3/d3.v7.9.0.min.js'));
export const topojson = require(path.join(ROOT, 'vendor/topojson/topojson-client.v3.1.0.min.js'));

export const EARTH_RADIUS_KM = 6371.0088;
export const KM_PER_NM = 1.852;

/** Load the vendored land polygons. resolution: '110m' | '50m'. */
export function loadLand(resolution = '50m') {
  const file = path.join(ROOT, `vendor/world-atlas/land-${resolution}.json`);
  const topo = JSON.parse(fs.readFileSync(file, 'utf8'));
  return topojson.feature(topo, topo.objects.land);
}

/** Every coastline vertex, flattened. Used as a proxy for distance-to-coast. */
export function coastVertices(land) {
  const out = [];
  const walk = (coords, depth) => {
    if (depth === 0) { out.push(coords); return; }
    for (const c of coords) walk(c, depth - 1);
  };
  for (const f of land.features ?? [land]) {
    const g = f.geometry ?? f;
    if (g.type === 'Polygon') walk(g.coordinates, 2);
    else if (g.type === 'MultiPolygon') walk(g.coordinates, 3);
  }
  return out;
}

/**
 * Bucketed nearest-vertex lookup. Distance to the nearest coastline vertex is a
 * proxy for how far inland a point is. With the 50m atlas, vertices sit roughly
 * 10-20 km apart, so the proxy carries an error of that order. Documented in
 * docs/methodology.md; it is why the inland tolerance is not set tighter than that.
 */
export function makeCoastIndex(vertices, cell = 2) {
  const grid = new Map();
  const key = (lon, lat) => `${Math.floor(lon / cell)}:${Math.floor(lat / cell)}`;
  for (const v of vertices) {
    const k = key(v[0], v[1]);
    let b = grid.get(k);
    if (!b) grid.set(k, (b = []));
    b.push(v);
  }
  return function nearestKm(p) {
    const [lon, lat] = p;
    let best = Infinity;
    for (let ring = 0; ring <= 6; ring++) {
      const cx = Math.floor(lon / cell), cy = Math.floor(lat / cell);
      for (let dx = -ring; dx <= ring; dx++) {
        for (let dy = -ring; dy <= ring; dy++) {
          if (ring > 0 && Math.abs(dx) !== ring && Math.abs(dy) !== ring) continue;
          const b = grid.get(`${cx + dx}:${cy + dy}`);
          if (!b) continue;
          for (const v of b) {
            const d = d3.geoDistance(p, v) * EARTH_RADIUS_KM;
            if (d < best) best = d;
          }
        }
      }
      // A full ring at this radius cannot contain anything closer than (ring-1)*cell degrees.
      if (best < (ring * cell * 111) / 2) break;
    }
    return best;
  };
}

/** Great-circle distance in nautical miles. */
export function distanceNm(a, b) {
  return (d3.geoDistance(a, b) * EARTH_RADIUS_KM) / KM_PER_NM;
}

/** Total great-circle length of an ordered coordinate chain, in nautical miles. */
export function chainLengthNm(coords) {
  let t = 0;
  for (let i = 1; i < coords.length; i++) t += distanceNm(coords[i - 1], coords[i]);
  return t;
}

/** Spherical interpolation between two [lon,lat] points. */
export function interpolate(a, b, t) {
  return d3.geoInterpolate(a, b)(t);
}

/**
 * Sample a segment at a fixed ground interval. Returns interior sample points,
 * excluding both endpoints (endpoints are ports and are expected to touch land).
 */
export function sampleSegment(a, b, stepKm) {
  const km = d3.geoDistance(a, b) * EARTH_RADIUS_KM;
  const n = Math.floor(km / stepKm);
  const out = [];
  for (let i = 1; i <= n; i++) out.push(interpolate(a, b, i / n === 1 ? 0.999 : i / (n + 1)));
  return out;
}

/** True when a segment jumps the antimeridian without being split. */
export function crossesAntimeridian(a, b) {
  return Math.abs(a[0] - b[0]) > 180;
}

/** Coordinate sanity. */
export function badCoordinate(p) {
  if (!Array.isArray(p) || p.length < 2) return 'not a [lon,lat] pair';
  const [lon, lat] = p;
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return 'non-finite';
  if (lon < -180 || lon > 180) return `longitude ${lon} out of range`;
  if (lat < -90 || lat > 90) return `latitude ${lat} out of range`;
  return null;
}

export function fmt(p) {
  return `[${p[0].toFixed(3)}, ${p[1].toFixed(3)}]`;
}
