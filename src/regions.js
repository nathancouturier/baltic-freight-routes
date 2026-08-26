// The region layer: clickable trade-region areas and their labels.
// Regions are drawn as bounding areas, not points, because a trade region is an area.

import { layers, getPath, getProjection } from 'app/map.js';

// Build the region rectangle as a spherical polygon.
//
// TWO THINGS MATTER HERE, and both bit this project once.
//
// 1. WINDING. d3-geo interprets a polygon ring on the sphere, where "inside" is decided by winding
//    order and there is no unbounded exterior — reverse the ring and you get the whole globe MINUS
//    the rectangle. Wound the wrong way, all 23 region hit-areas rendered as full-globe shapes
//    stacked on each other, so the topmost one swallowed every hover and every click on the map.
//    The ring below runs W->E along the NORTH edge first, which is the orientation d3-geo reads as
//    "the small rectangle is the interior".
//
// 2. DENSIFICATION. A four-corner box draws with straight screen edges, which is wrong in any
//    curved projection. Sampling along each edge makes the box follow the projection.
const STEP = 2; // degrees between sampled vertices along each edge

function bboxFeature(b) {
  const [w, s, e, n] = b;
  const ring = [];
  const push = (lon, lat) => ring.push([lon, lat]);
  const span = (from, to) => {
    const steps = Math.max(1, Math.ceil(Math.abs(to - from) / STEP));
    return { steps, d: (to - from) / steps };
  };

  let { steps, d } = span(w, e);
  for (let i = 0; i < steps; i++) push(w + d * i, n);      // north edge, west -> east
  ({ steps, d } = span(n, s));
  for (let i = 0; i < steps; i++) push(e, n + d * i);      // east edge, north -> south
  ({ steps, d } = span(e, w));
  for (let i = 0; i < steps; i++) push(e + d * i, s);      // south edge, east -> west
  ({ steps, d } = span(s, n));
  for (let i = 0; i < steps; i++) push(w, s + d * i);      // west edge, south -> north
  push(w, n);                                             // close

  return { type: 'Polygon', coordinates: [ring] };
}

export function render(regions, { selected, onSelect, onHover } = {}) {
  const path = getPath();
  const proj = getProjection();

  const sel = layers.rgn.selectAll('g.rgn-g').data(regions, (d) => d.id);
  sel.exit().remove();

  const e = sel.enter().append('g').attr('class', 'rgn-g');
  e.append('path').attr('class', 'rgn-hit').attr('tabindex', 0).attr('role', 'button');
  e.append('text').attr('class', 'rgn-lbl');

  const m = e.merge(sel);

  m.select('path.rgn-hit')
    .attr('d', (d) => path(bboxFeature(d.bbox)))
    .classed('on', (d) => d.id === selected)
    .attr('aria-label', (d) => `${d.name}, ${d.route_count} benchmark route${d.route_count === 1 ? '' : 's'}`)
    .on('click', (ev, d) => { ev.stopPropagation(); onSelect && onSelect(d.id); })
    .on('keydown', (ev, d) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onSelect && onSelect(d.id); }
    })
    .on('mouseenter', (ev, d) => onHover && onHover(d, ev))
    .on('mousemove', (ev, d) => onHover && onHover(d, ev))
    .on('mouseleave', () => onHover && onHover(null));

  m.select('text.rgn-lbl')
    .attr('transform', (d) => {
      const p = proj(d.centroid);
      return p ? `translate(${p[0]},${p[1]})` : 'translate(-9999,-9999)';
    })
    .text((d) => d.name);
}

export function clear() {
  layers.rgn.selectAll('*').remove();
}
