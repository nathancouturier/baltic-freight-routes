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
  layers.zones  = root.append('g').attr('class', 'l-zones');
  layers.routes = root.append('g').attr('class', 'l-routes');
  layers.arrows = root.append('g').attr('class', 'l-arrows');
  layers.nodes  = root.append('g').attr('class', 'l-nodes');
  layers.rgn    = root.append('g').attr('class', 'l-rgn');
  layers.hit    = root.append('g').attr('class', 'l-hit');

  projection = d3.geoNaturalEarth1();
  path = d3.geoPath(projection);

  const topo = await fetch('./vendor/world-atlas/land-110m.json').then((r) => r.json());
  const land = topojson.feature(topo, topo.objects.land);

  layers.sphere.append('path').attr('class', 'sphere').datum({ type: 'Sphere' });
  layers.grat.append('path').attr('class', 'grat').datum(d3.geoGraticule10());
  layers.land.append('path').attr('class', 'land').datum(land);

  zoom = d3.zoom()
    .scaleExtent([1, 14])
    .on('zoom', (ev) => {
      root.attr('transform', ev.transform);
      // keep strokes visually constant; vector-effect handles most of it, this handles text
      root.selectAll('.rgn-lbl').attr('font-size', `${10.5 / Math.sqrt(ev.transform.k)}px`);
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

function redrawBase() {
  layers.sphere.select('.sphere').attr('d', path);
  layers.grat.select('.grat').attr('d', path);
  layers.land.select('.land').attr('d', path);
}

export function zoomBy(k) { svg.transition().duration(140).call(zoom.scaleBy, k); }
export function zoomReset() { svg.transition().duration(140).call(zoom.transform, d3.zoomIdentity); }

/** Fit the view to a [w,s,e,n] bounding box. */
export function zoomToBbox(bbox) {
  const [w, s, e, n] = bbox;
  const feature = {
    type: 'Polygon',
    coordinates: [[[w, s], [e, s], [e, n], [w, n], [w, s]]],
  };
  const b = path.bounds(feature);
  const dx = b[1][0] - b[0][0], dy = b[1][1] - b[0][1];
  const cx = (b[0][0] + b[1][0]) / 2, cy = (b[0][1] + b[1][1]) / 2;
  const k = Math.max(1, Math.min(8, 0.72 / Math.max(dx / width, dy / height)));
  svg.transition().duration(260).call(
    zoom.transform,
    d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-cx, -cy),
  );
}

/** Fit the view to a GeoJSON geometry (used when a single route is selected). */
export function zoomToGeometry(geom) {
  if (!geom) return;
  const b = path.bounds(geom);
  if (!isFinite(b[0][0])) return;
  const dx = b[1][0] - b[0][0], dy = b[1][1] - b[0][1];
  const cx = (b[0][0] + b[1][0]) / 2, cy = (b[0][1] + b[1][1]) / 2;
  const k = Math.max(1, Math.min(6, 0.78 / Math.max(dx / width, dy / height)));
  svg.transition().duration(260).call(
    zoom.transform,
    d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-cx, -cy),
  );
}

export const dims = () => ({ width, height });
