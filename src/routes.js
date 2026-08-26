// The route layer: paths, direction arrows, endpoint marks, and selection emphasis.

import { layers, getPath, getProjection, currentK } from 'app/map.js';
import { familyByIndex } from 'app/state.js';

const d3 = globalThis.d3;

const firstCoord = (g) => (g.type === 'LineString' ? g.coordinates[0] : g.coordinates[0][0]);
const lastCoord = (g) => {
  if (g.type === 'LineString') return g.coordinates[g.coordinates.length - 1];
  const l = g.coordinates[g.coordinates.length - 1];
  return l[l.length - 1];
};

/** A delivery or redelivery RANGE is an area, not a port. Drawn as a zone mark, never a pin. */
const isZone = (area) => /\brange\b|\(delivery\)|\(redelivery\)|^US Gulf$|^UK[–-]Continent$|^Western Australia$|^West Coast South America$/i.test(area || '');

export function render(routes, { selected, onSelect, onHover } = {}) {
  const path = getPath();
  const proj = getProjection();

  // ---- route lines
  const sel = layers.routes.selectAll('path.rt').data(routes, (d) => d.code);
  sel.exit().remove();
  sel.enter().append('path')
    .attr('class', 'rt')
    .merge(sel)
    .attr('d', (d) => path(d.geometry))
    .attr('stroke', (d) => (familyByIndex(d.index_family) || {}).colour || '#888')
    .attr('stroke-width', (d) => (d.code === selected ? 2.6 : d.basket_weight_pct != null ? 1.8 : 1.3))
    .classed('gone', (d) => d.status === 'discontinued')
    .classed('sel', (d) => d.code === selected)
    .classed('flow', (d) => d.code === selected)
    .classed('dim', (d) => selected && d.code !== selected);

  // ---- invisible fat hit targets, so thin lines are still clickable and touch-friendly
  const hit = layers.hit.selectAll('path.rt-hit').data(routes, (d) => d.code);
  hit.exit().remove();
  hit.enter().append('path')
    .attr('class', 'rt-hit')
    .attr('tabindex', 0)
    .attr('role', 'button')
    .merge(hit)
    .attr('d', (d) => path(d.geometry))
    .attr('aria-label', (d) => `${d.code}: ${d.load_area} to ${d.discharge_area}`)
    .on('click', (ev, d) => { ev.stopPropagation(); onSelect && onSelect(d.code); })
    .on('keydown', (ev, d) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onSelect && onSelect(d.code); }
    })
    .on('mouseenter', (ev, d) => onHover && onHover(d, ev))
    .on('mousemove', (ev, d) => onHover && onHover(d, ev))
    .on('mouseleave', () => onHover && onHover(null));

  // ---- endpoint marks: circles for ports, squares for delivery/redelivery zones
  const ends = [];
  for (const r of routes) {
    if (selected && r.code !== selected) continue;
    const colour = (familyByIndex(r.index_family) || {}).colour || '#888';
    ends.push({ k: `${r.code}-a`, c: firstCoord(r.geometry), zone: isZone(r.load_area), colour, label: r.load_area });
    ends.push({ k: `${r.code}-b`, c: lastCoord(r.geometry), zone: isZone(r.discharge_area), colour, label: r.discharge_area });
  }
  const nd = layers.nodes.selectAll('g.node-g').data(ends, (d) => d.k);
  nd.exit().remove();
  const ndE = nd.enter().append('g').attr('class', 'node-g');
  ndE.append('path').attr('class', 'node');
  ndE.append('title');
  const ndM = ndE.merge(nd);
  ndM.attr('transform', (d) => {
    const p = proj(d.c);
    return p ? `translate(${p[0]},${p[1]})` : 'translate(-9999,-9999)';
  });
  ndM.select('path.node')
    .attr('d', (d) => (d.zone
      ? 'M-3.4,-3.4 h6.8 v6.8 h-6.8 Z'          // zone: square, an area not a point
      : d3.symbol(d3.symbolCircle, 30)()))       // port: circle
    .attr('stroke', (d) => d.colour);
  ndM.select('title').text((d) => (d.zone ? `${d.label} — a charter range, not a port` : d.label));

  // ---- direction arrows along the laden path
  renderArrows(routes, selected);

  // ---- route code beside each line
  lastRoutes = routes;
  lastSelected = selected;
  renderLabels();
}

// Kept so the zoom handler can redo de-cluttering without a full re-render.
let lastRoutes = [], lastSelected = null;

/**
 * Put the route code beside its line, at the midpoint of the drawn path.
 *
 * getPointAtLength walks the path as rendered, so the projection and the antimeridian split are
 * handled for free. With every family drawn at once the map carries 70-odd lines, so labels are
 * de-cluttered greedily: a label is dropped if it would land within MIN_GAP screen pixels of one
 * already placed. The threshold is divided by the zoom scale because placement happens in
 * pre-transform coordinates - zoom in and the lines separate, so more labels earn their place.
 */

/**
 * A load or discharge area written short enough to sit on a map.
 *
 * The official wording is precise and long — "South China, Fuzhou–Fangcheng range including Taiwan
 * (delivery)" — which is right in the dossier and useless as a map label. Take the part before the
 * first comma, drop the delivery/redelivery qualifier and a trailing "range", and cap the length.
 * The full wording stays in the drawer and in the node's tooltip.
 */
function shortPlace(area) {
  if (!area) return '';
  let s = String(area)
    .replace(/\s*\((?:re)?delivery\)\s*/gi, '')
    .replace(/\s+or\s+passing.*$/i, '')
    .split(',')[0]
    .replace(/\s+range$/i, '')
    .replace(/\s+including\s+Taiwan$/i, '')
    .trim();
  if (s.length > 22) s = s.slice(0, 21).trimEnd() + '…';
  return s;
}

export function renderLabels() {
  const k = currentK();
  const drawn = layers.routes.selectAll('path.rt').size();
  // Crowd tolerance scales with how much is on screen: with one family up there is room to name
  // every line, with all seventy the map would otherwise become a wall of text.
  const MIN_GAP = (drawn > 24 ? 32 : drawn > 12 ? 20 : 14) / k;
  const PORT_GAP = (drawn > 24 ? 30 : 18) / k;
  const placed = [];
  const marks = [];
  const ports = [];

  const free = (x, y, gap) => !placed.some((r) => Math.hypot(r.x - x, r.y - y) < gap);

  // Route codes first: they identify the line, so they get first claim on the space.
  layers.routes.selectAll('path.rt').each(function (d) {
    const isSel = lastSelected && d.code === lastSelected;
    if (lastSelected && !isSel) return;          // one route selected: label only that one
    const total = this.getTotalLength();
    if (!total || !isFinite(total)) return;

    const p = this.getPointAtLength(total * 0.5);
    const q = this.getPointAtLength(Math.min(total, total * 0.5 + 2));
    const ang = Math.atan2(q.y - p.y, q.x - p.x);
    const off = 9 / k;
    const x = p.x - Math.sin(ang) * off;
    const y = p.y + Math.cos(ang) * off;

    if (!isSel && !free(x, y, MIN_GAP)) return;
    placed.push({ x, y });
    marks.push({
      k: d.code, x, y, code: d.code, sel: !!isSel,
      colour: (familyByIndex(d.index_family) || {}).colour || '#888',
    });
  });

  // Then the port at each end of every drawn route. Deduplicated by position, because a dozen
  // routes discharge at Rotterdam and the name only needs writing once.
  const seen = new Set();
  layers.routes.selectAll('path.rt').each(function (d) {
    const isSel = lastSelected && d.code === lastSelected;
    if (lastSelected && !isSel) return;
    const total = this.getTotalLength();
    if (!total || !isFinite(total)) return;
    for (const [at, area] of [[0, d.load_area], [total, d.discharge_area]]) {
      const name = shortPlace(area);
      if (!name) continue;
      const p = this.getPointAtLength(at);
      const key = `${name}@${Math.round(p.x / 6)},${Math.round(p.y / 6)}`;
      if (seen.has(key)) continue;
      const y = p.y - 7 / k;
      if (!isSel && !free(p.x, y, PORT_GAP)) continue;
      seen.add(key);
      placed.push({ x: p.x, y });
      ports.push({ k: key, x: p.x, y, name, sel: !!isSel });
    }
  });

  const pl = layers.rlbl.selectAll('text.pt-lbl').data(ports, (d) => d.k);
  pl.exit().remove();
  pl.enter().append('text')
    .attr('class', 'pt-lbl')
    .attr('text-anchor', 'middle')
    .merge(pl)
    .attr('x', (d) => d.x)
    .attr('y', (d) => d.y)
    .attr('font-size', `${8.5 / k}px`)
    .classed('sel', (d) => d.sel)
    .text((d) => d.name);

  const lb = layers.rlbl.selectAll('text.rt-lbl').data(marks, (d) => d.k);
  lb.exit().remove();
  lb.enter().append('text')
    .attr('class', 'rt-lbl')
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .merge(lb)
    .attr('x', (d) => d.x)
    .attr('y', (d) => d.y)
    .attr('font-size', `${10 / k}px`)
    .attr('fill', (d) => d.colour)
    .classed('sel', (d) => d.sel)
    .text((d) => d.code);
}

/**
 * Arrowheads are placed by walking the rendered path with getPointAtLength, which handles the
 * projection and the antimeridian split for free. Density is capped so a long route does not
 * turn into a dotted line of triangles.
 */
function renderArrows(routes, selected) {
  const marks = [];
  layers.routes.selectAll('path.rt').each(function (d) {
    if (selected && d.code !== selected) return;
    const total = this.getTotalLength();
    if (!total || !isFinite(total)) return;
    const spacing = selected ? 110 : 190;
    const n = Math.max(1, Math.min(14, Math.floor(total / spacing)));
    const colour = (familyByIndex(d.index_family) || {}).colour || '#888';
    for (let i = 1; i <= n; i++) {
      const at = (total * i) / (n + 1);
      const p = this.getPointAtLength(at);
      const q = this.getPointAtLength(Math.min(total, at + 1.2));
      const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      marks.push({ k: `${d.code}-${i}`, x: p.x, y: p.y, ang, colour, size: selected ? 5 : 4 });
    }
  });

  const a = layers.arrows.selectAll('path.arrow').data(marks, (d) => d.k);
  a.exit().remove();
  a.enter().append('path')
    .attr('class', 'arrow')
    .merge(a)
    .attr('transform', (d) => `translate(${d.x},${d.y}) rotate(${d.ang})`)
    .attr('d', (d) => `M${-d.size * 0.7},${-d.size * 0.55} L${d.size * 0.8},0 L${-d.size * 0.7},${d.size * 0.55} Z`)
    .attr('fill', (d) => d.colour)
    .attr('opacity', 0.85);
}

export function clear() {
  lastRoutes = [];
  lastSelected = null;
  layers.rlbl.selectAll('*').remove();
  layers.routes.selectAll('*').remove();
  layers.hit.selectAll('path.rt-hit').remove();
  layers.arrows.selectAll('*').remove();
  layers.nodes.selectAll('*').remove();
  layers.zones.selectAll('*').remove();
}
