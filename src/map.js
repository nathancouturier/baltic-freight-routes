// Base map: projection, zoom, sphere, graticule, land. Owns the SVG layer stack.
// D3 and topojson are loaded as classic scripts in index.html, so they are on globalThis.

const d3 = globalThis.d3;
const topojson = globalThis.topojson;

export const layers = {};
let svg, root, projection, path, zoom, width = 0, height = 0;

export function getProjection() { return projection; }
export function getPath() { return path; }

export async function init(el) {
  svg = d3.select(el);
  root = svg.append('g').attr('class', 'root');

  // layer order matters: land under routes, routes under interaction targets
  layers.sphere = root.append('g').attr('class', 'l-sphere');
  layers.grat   = root.append('g').attr('class', 'l-grat');
  layers.land   = root.append('g').attr('class', 'l-land');
  // Regions sit UNDER the routes: they are context, and a region box drawn over a route hides the
  // thing the reader came for. Route lines, then arrows, then nodes, then labels on top of everything.
  layers.rgn    = root.append('g').attr('class', 'l-rgn');
  layers.zones  = root.append('g').attr('class', 'l-zones');
  layers.routes = root.append('g').attr('class', 'l-routes');
  layers.arrows = root.append('g').attr('class', 'l-arrows');
  layers.nodes  = root.append('g').attr('class', 'l-nodes');
  layers.rlbl   = root.append('g').attr('class', 'l-rlbl');
  layers.hit    = root.append('g').attr('class', 'l-hit');

  projection = d3.geoNaturalEarth1();
  path = d3.geoPath(projection);

  const topo = await fetch('./vendor/world-atlas/land-110m.json').then((r) => r.json());
  const land = topojson.feature(topo, topo.objects.land);

  layers.sphere.append('path').attr('class', 'sphere').datum({ type: 'Sphere' });
  layers.grat.append('path').attr('class', 'grat').datum(d3.geoGraticule10());
  layers.land.append('path').attr('class', 'land').datum(land);
  buildLandMask(land);

  zoom = d3.zoom()
    .scaleExtent([1, 14])
    .on('zoom', (ev) => {
      root.attr('transform', ev.transform);
      // keep strokes visually constant; vector-effect handles most of it, this handles text
      // Divide by k, not sqrt(k): sqrt made region labels GROW on screen as you zoomed, so a
      // tightly framed region ended up with its name covering the map.
      root.selectAll('.rgn-lbl').attr('font-size', `${10.5 / ev.transform.k}px`);
      root.selectAll('.rt-lbl').attr('font-size', `${10 / ev.transform.k}px`);
      root.selectAll('.pt-lbl').attr('font-size', `${8.5 / ev.transform.k}px`);
      root.selectAll('.cp-lbl').attr('font-size', `${7.5 / ev.transform.k}px`);
      // Which labels fit depends on how far apart the lines are on screen, so the
      // de-cluttering has to be redone as the viewer zooms.
      curK = ev.transform.k;
      // Throttle on elapsed time rather than requestAnimationFrame: rAF does not fire on a hidden
      // page, and a hook that silently never runs is worse than one that runs a little too often.
      if (onZoom) {
        const now = performance.now();
        if (now - lastZoomHook > 60) { lastZoomHook = now; onZoom(curK); }
        else {
          clearTimeout(zoomTimer);
          zoomTimer = setTimeout(() => { lastZoomHook = performance.now(); onZoom(curK); }, 70);
        }
      }
    });
  svg.call(zoom).on('dblclick.zoom', null);

  resize(el);
  window.addEventListener('resize', () => resize(el));
  return { projection, path };
}

export function resize(el) {
  const r = el.getBoundingClientRect();
  width = Math.max(320, r.width);
  height = Math.max(240, r.height);
  svg.attr('viewBox', `0 0 ${width} ${height}`);
  projection.fitExtent([[14, 14], [width - 14, height - 14]], { type: 'Sphere' });
  redrawBase();
  if (onResize) onResize();
}

let onResize = null;
export function setResizeHook(fn) { onResize = fn; }

let onZoom = null, curK = 1, lastZoomHook = 0, zoomTimer = null;
export function setZoomHook(fn) { onZoom = fn; }
export function currentK() { return curK; }


// ---------------------------------------------------------------------------
// Land mask
//
// The lane offset that separates overlapping routes can push a line sideways onto a coastline —
// visibly so along West Africa, where several tanker routes hug the shore. Testing each candidate
// vertex with d3.geoContains against the land polygons would be correct but far too slow: tens of
// thousands of point-in-polygon tests per redraw.
//
// Instead the land is rasterised once into an offscreen canvas on an equirectangular grid, and the
// test becomes a single array lookup. At 1440x720 each cell is a quarter degree, about 28 km, which
// is finer than the offset being guarded against.
// ---------------------------------------------------------------------------
const MASK_W = 1440, MASK_H = 720;
let maskData = null;

function buildLandMask(land) {
  try {
    const c = document.createElement('canvas');
    c.width = MASK_W; c.height = MASK_H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const p = d3.geoPath(d3.geoEquirectangular()
      .fitSize([MASK_W, MASK_H], { type: 'Sphere' }), ctx);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, MASK_W, MASK_H);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); p(land); ctx.fill();
    maskData = ctx.getImageData(0, 0, MASK_W, MASK_H).data;
  } catch (e) {
    maskData = null;                       // no mask: callers fall back to offsetting unconditionally
  }
}

/** True when [lon,lat] falls on land. False when the mask could not be built. */
export function isLand(lon, lat) {
  if (!maskData) return false;
  const x = Math.floor(((lon + 180) / 360) * MASK_W);
  const y = Math.floor(((90 - lat) / 180) * MASK_H);
  if (x < 0 || y < 0 || x >= MASK_W || y >= MASK_H) return false;
  return maskData[(y * MASK_W + x) * 4] > 127;
}

function redrawBase() {
  layers.sphere.select('.sphere').attr('d', path);
  layers.grat.select('.grat').attr('d', path);
  layers.land.select('.land').attr('d', path);
}


/**
 * How long a map transition should take.
 *
 * The brief caps transitions at 150 ms. Returns 0 — apply instantly — when the page is hidden or the
 * viewer asks for reduced motion. d3 transitions are driven by requestAnimationFrame, which does not
 * fire on a hidden page, so a transition started there would never complete and the view would simply
 * never move.
 */
function dur() {
  if (typeof document !== 'undefined' && document.hidden) return 0;
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
  return 150;
}

/** Apply a zoom transform, with or without a transition depending on dur(). */
function applyTransform(t) {
  const d = dur();
  if (d === 0) svg.call(zoom.transform, t);
  else svg.transition().duration(d).call(zoom.transform, t);
}

export function zoomBy(k) {
  const d = dur();
  if (d === 0) svg.call(zoom.scaleBy, k); else svg.transition().duration(d).call(zoom.scaleBy, k);
}
export function zoomReset() { applyTransform(d3.zoomIdentity); }

/**
 * A [w,s,e,n] box as a spherical polygon, wound so d3-geo reads the SMALL rectangle as the interior.
 *
 * On a sphere there is no unbounded exterior: winding order alone decides which side is inside, and
 * the wrong order silently yields "the whole globe minus this box". That produced two separate bugs
 * here — region hit-areas that covered the entire map and swallowed every click, and a zoom that
 * measured the globe instead of the region and so barely moved. Edges are sampled so the box follows
 * the projection's curvature rather than drawing straight screen edges.
 */
export function bboxPolygon(bbox, step = 2) {
  const [w, s, e, n] = bbox;
  const ring = [];
  const span = (from, to) => {
    const steps = Math.max(1, Math.ceil(Math.abs(to - from) / step));
    return { steps, d: (to - from) / steps };
  };
  let { steps, d } = span(w, e);
  for (let i = 0; i < steps; i++) ring.push([w + d * i, n]);   // north edge, west -> east
  ({ steps, d } = span(n, s));
  for (let i = 0; i < steps; i++) ring.push([e, n + d * i]);   // east edge, north -> south
  ({ steps, d } = span(e, w));
  for (let i = 0; i < steps; i++) ring.push([e + d * i, s]);   // south edge, east -> west
  ({ steps, d } = span(s, n));
  for (let i = 0; i < steps; i++) ring.push([w, s + d * i]);   // west edge, south -> north
  ring.push([w, n]);
  return { type: 'Polygon', coordinates: [ring] };
}

/** Fit the view to a [w,s,e,n] bounding box. */
export function zoomToBbox(bbox) {
  const b = path.bounds(bboxPolygon(bbox));
  if (!isFinite(b[0][0])) return;
  const dx = b[1][0] - b[0][0], dy = b[1][1] - b[0][1];
  const cx = (b[0][0] + b[1][0]) / 2, cy = (b[0][1] + b[1][1]) / 2;
  if (!(dx > 0 && dy > 0)) return;
  // Cap generously: the zoom behaviour allows up to 14, and a small region framed at only 8x
  // still reads as 'the map moved somewhere' rather than 'here is the region'.
  const k = Math.max(1, Math.min(11, 0.72 / Math.max(dx / width, dy / height)));
  applyTransform(d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-cx, -cy));
}

/**
 * Fit the view to several geometries at once.
 *
 * Used when a region is selected: framing the region's own box alone zooms hard into a small area
 * and throws its routes off screen, which is the opposite of what a reader wants. Framing the region
 * together with every route that loads or discharges there shows the whole picture the region anchors.
 */
export function zoomToExtent(geometries, pad = 0.82, maxK = 5) {
  const list = geometries.filter(Boolean);
  if (!list.length) return;
  const b = path.bounds({ type: 'GeometryCollection', geometries: list });
  if (!isFinite(b[0][0])) return;
  const dx = b[1][0] - b[0][0], dy = b[1][1] - b[0][1];
  const cx = (b[0][0] + b[1][0]) / 2, cy = (b[0][1] + b[1][1]) / 2;
  if (!(dx > 0 || dy > 0)) return;
  // Cap deliberately low. The arithmetic will happily fit a small extent at 9x, but a region shown
  // at 9x has lost every landmark around it — the reader sees a correct frame of nothing they can
  // place. Context beats tightness here.
  const k = Math.max(1, Math.min(maxK, pad / Math.max(dx / width, dy / height)));
  applyTransform(d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-cx, -cy));
}

/** Fit the view to a GeoJSON geometry (used when a single route is selected). */
export function zoomToGeometry(geom) {
  if (!geom) return;
  const b = path.bounds(geom);
  if (!isFinite(b[0][0])) return;
  const dx = b[1][0] - b[0][0], dy = b[1][1] - b[0][1];
  const cx = (b[0][0] + b[1][0]) / 2, cy = (b[0][1] + b[1][1]) / 2;
  if (!(dx > 0 || dy > 0)) return;
  // A short route (TC6 Skikda-Lavera, TD7 Hound Point-Wilhelmshaven) needs real magnification
  // to be legible; a long one (TD22) is limited by its own extent long before the cap bites.
  const k = Math.max(1, Math.min(12, 0.78 / Math.max(dx / width, dy / height)));
  applyTransform(d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-cx, -cy));
}

export const dims = () => ({ width, height });
