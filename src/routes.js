// The route layer: paths, direction arrows, endpoint marks, and selection emphasis.

import { layers, getPath, getProjection, currentK, isLand } from 'app/map.js';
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


// ---------------------------------------------------------------------------
// Lane separation for routes that share a corridor
//
// Routes are composed from shared ocean corridors, so a dozen of them run through Malacca or round
// the Cape on exactly the same coordinates and paint on top of each other — only the last one drawn
// is visible. Each route is therefore pushed sideways into its own lane.
//
// The offset is applied in degrees, to the coordinates, BEFORE projection. Offsetting the projected
// path instead would mean generating the path by hand and losing what d3.geoPath does properly:
// great-circle interpolation between vertices and the antimeridian split.
// ---------------------------------------------------------------------------

const LANE_DEG = 0.7;          // sideways step between neighbouring lanes, in degrees
const SHARED_VERTICES = 3;      // how many common points count as "these two run together"

const linesOf = (g) => (!g ? [] : g.type === 'LineString' ? [g.coordinates] : g.coordinates);
const vkey = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;

/** Lane 0 stays put; the rest alternate to either side so a group stays centred on its true track. */
const laneOffset = (lane) => (lane === 0 ? 0 : (lane % 2 ? Math.ceil(lane / 2) : -lane / 2)) * LANE_DEG;

/**
 * Greedy assignment: walk the routes in a stable order and give each the lowest lane not already
 * taken by a route it overlaps. Stable order matters — the same route must land in the same lane on
 * every redraw, or the lines would shuffle whenever the view changed.
 */
function assignLanes(routes) {
  const sigs = routes.map((r) => {
    const s = new Set();
    for (const line of linesOf(r.geometry)) for (const p of line) s.add(vkey(p));
    return s;
  });
  const lanes = new Array(routes.length).fill(0);
  for (let i = 0; i < routes.length; i++) {
    const taken = new Set();
    for (let j = 0; j < i; j++) {
      let shared = 0;
      for (const k of sigs[j]) {
        if (sigs[i].has(k) && ++shared >= SHARED_VERTICES) break;
      }
      if (shared >= SHARED_VERTICES) taken.add(lanes[j]);
    }
    let l = 0;
    while (taken.has(l)) l++;
    lanes[i] = l;
  }
  return lanes;
}

/**
 * Push every vertex sideways, perpendicular to the local direction of travel.
 *
 * The offset TAPERS TO ZERO at both ends. Two reasons, and the first is not cosmetic: the drawn line
 * is offset but the validated geometry is not, so a lateral shift near a coast could put the drawn
 * line on land where the real chain never goes. Ends are exactly where routes meet ports, so holding
 * the offset at zero there keeps every landfall honest. It also means the endpoint marks and the port
 * labels stay on the true position. Separation is only needed mid-ocean, which is the only place
 * routes actually share a corridor.
 */
function offsetGeometry(geom, deg) {
  if (!geom || !deg) return geom;
  // Taper over a fixed GEOGRAPHIC distance from each end, not a fraction of the line. A fraction
  // makes the same patch of ocean sit at 50% along a long route and 20% along a short one, so two
  // routes sharing a corridor reach full offset at different places and separate by less than a lane.
  const TAPER_DEG = 7;

  const shift = (line) => {
    if (line.length < 3) return line;
    const cum = [0];
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1], b = line[i];
      const cos = Math.max(0.2, Math.cos((((a[1] + b[1]) / 2) * Math.PI) / 180));
      cum.push(cum[i - 1] + Math.hypot((b[0] - a[0]) * cos, b[1] - a[1]));
    }
    const total = cum[cum.length - 1];

    // normal direction and the maximum offset allowed at each vertex
    const dirs = line.map((p, i) => {
      const a = line[Math.max(0, i - 1)];
      const b = line[Math.min(line.length - 1, i + 1)];
      const cos = Math.max(0.2, Math.cos((p[1] * Math.PI) / 180));
      let dx = (b[0] - a[0]) * cos, dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      return { nx: -dy / len, ny: dx / len, cos };
    });
    const fromEnd = (i) => Math.min(cum[i], total - cum[i]);
    const ramp = (i) => {
      const r = Math.min(1, fromEnd(i) / Math.min(TAPER_DEG, total / 2 || 1));
      return r * r * (3 - 2 * r);                   // smoothstep, no visible kink
    };

    const at = (i, f) => {
      const p = line[i], d = dirs[i], amt = deg * ramp(i) * f;
      if (!amt) return p;
      return [
        Math.max(-179.99, Math.min(179.99, p[0] + (d.nx * amt) / d.cos)),
        Math.max(-85, Math.min(85, p[1] + d.ny * amt)),
      ];
    };

    // Start every vertex at full offset, then pull individual vertices back until neither the vertex
    // nor the segments either side of it fall on land.
    //
    // Guarding the vertices alone is not enough, and that was the first mistake here: d3.geoPath
    // interpolates BETWEEN vertices, so two perfectly wet vertices can still be joined by a line that
    // cuts a headland. Routes through the Gulf, Malacca and along Japan went ashore that way.
    const f = new Array(line.length).fill(1);
    const segmentWet = (i, j) => {
      const a = at(i, f[i]), b = at(j, f[j]);
      for (let s = 0; s <= 6; s++) {
        const t = s / 6;
        if (isLand(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false;
      }
      return true;
    };
    for (let pass = 0; pass < 4; pass++) {
      let changed = false;
      for (let i = 0; i < line.length; i++) {
        if (f[i] === 0) continue;
        const wet = (i === 0 || segmentWet(i - 1, i))
          && (i === line.length - 1 || segmentWet(i, i + 1));
        if (!wet) { f[i] = [0.6, 0.3, 0.15, 0][pass]; changed = true; }
      }
      if (!changed) break;
    }
    return line.map((p, i) => at(i, f[i]));
  };

  return geom.type === 'LineString'
    ? { type: 'LineString', coordinates: shift(geom.coordinates) }
    : { type: 'MultiLineString', coordinates: geom.coordinates.map(shift) };
}

export function render(routes, { selected, onSelect, onHover, chokepoints } = {}) {
  const path = getPath();
  const proj = getProjection();

  // A selected route is drawn alone, so it goes back on its true track rather than staying in a lane.
  const lanes = assignLanes(routes);
  const drawGeom = new Map();
  routes.forEach((r, i) => {
    const off = selected ? (r.code === selected ? 0 : laneOffset(lanes[i])) : laneOffset(lanes[i]);
    drawGeom.set(r.code, offsetGeometry(r.geometry, off));
  });
  const geomOf = (d) => drawGeom.get(d.code) || d.geometry;

  // ---- route lines
  const sel = layers.routes.selectAll('path.rt').data(routes, (d) => d.code);
  sel.exit().remove();
  sel.enter().append('path')
    .attr('class', 'rt')
    .merge(sel)
    .attr('d', (d) => path(geomOf(d)))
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
    .attr('d', (d) => path(geomOf(d)))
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
    const g = drawGeom.get(r.code) || r.geometry;
    ends.push({ k: `${r.code}-a`, c: firstCoord(g), zone: isZone(r.load_area), colour, label: r.load_area });
    ends.push({ k: `${r.code}-b`, c: lastCoord(g), zone: isZone(r.discharge_area), colour, label: r.discharge_area });
  }
  const nd = layers.nodes.selectAll('g.node-g').data(ends, (d) => d.k);
  nd.exit().remove();
  const ndE = nd.enter().append('g').attr('class', 'node-g');
  ndE.append('path').attr('class', 'node');
  ndE.append('title');
  const ndM = ndE.merge(nd);
  // Hold the mark at a constant size on screen. The stroke is non-scaling, but the shape's own
  // geometry is in map units and so grows with the zoom — at 8x a 7px port circle became a 50px
  // ring around the label. Counter-scale by the current zoom instead.
  ndM.attr('transform', (d) => {
    const p = proj(d.c);
    if (!p) return 'translate(-9999,-9999)';
    return `translate(${p[0]},${p[1]}) scale(${1 / currentK()})`;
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
  lastChokepoints = chokepoints || lastChokepoints;
  renderLabels();
}

// Kept so the zoom handler can redo de-cluttering without a full re-render.
let lastRoutes = [], lastSelected = null, lastChokepoints = null;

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

  // Nodes and arrowheads are counter-scaled here too, because this is what the zoom hook calls.
  // Their positions are in pre-transform coordinates and do not move with the zoom; only the glyph
  // size needs correcting.
  layers.nodes.selectAll('g.node-g').attr('transform', function () {
    const m = (this.getAttribute('transform') || '').match(/translate\(([^)]*)\)/);
    return m ? `translate(${m[1]}) scale(${1 / k})` : this.getAttribute('transform');
  });
  layers.arrows.selectAll('path.arrow').attr('transform', function () {
    const cur = this.getAttribute('transform') || '';
    const m = cur.match(/translate\(([^)]*)\)\s*rotate\(([^)]*)\)/);
    return m ? `translate(${m[1]}) rotate(${m[2]}) scale(${1 / k})` : cur;
  });

  const drawn = layers.routes.selectAll('path.rt').size();
  // Crowd tolerance scales with how much is on screen: with one family up there is room to name
  // every line, with all seventy the map would otherwise become a wall of text.
  const MIN_GAP = (drawn > 24 ? 23 : drawn > 12 ? 17 : 13) / k;
  const PORT_GAP = (drawn > 24 ? 21 : 15) / k;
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

  // Straits, canals and capes, placed last. They are context: a reader wants them when the map has
  // room, never at the cost of a route code or a port. Position is the middle of the chokepoint's
  // own navigable chain, so the name sits in the passage rather than beside it.
  const cps = [];
  if (lastChokepoints) {
    const proj = getProjection();
    // Chokepoints named by a drawn route come first, so when space is tight the map keeps the
    // passages that explain the lines on screen rather than an arbitrary alphabetical few.
    const used = new Set();
    for (const r of lastRoutes || []) for (const c of r.chokepoints || []) used.add(c.toLowerCase());
    const entries = Object.entries(lastChokepoints).sort((a, b) => {
      const score = (e) => {
        const n = (e[1].name || '').toLowerCase();
        for (const u of used) if (n.includes(u) || u.includes(n)) return 0;
        return 1;
      };
      return score(a) - score(b);
    });
    for (const [id, cp] of entries) {
      const chain = cp.chain || [];
      if (!chain.length) continue;
      const mid = chain[Math.floor(chain.length / 2)];
      const q = proj(mid);
      if (!q) continue;
      const y = q[1] + 11 / k;                      // below the passage, clear of the route line
      if (!free(q[0], y, PORT_GAP * 1.15)) continue;
      placed.push({ x: q[0], y });
      cps.push({ k: id, x: q[0], y, name: cp.name });
    }
  }
  const cl = layers.rlbl.selectAll('text.cp-lbl').data(cps, (d) => d.k);
  cl.exit().remove();
  cl.enter().append('text')
    .attr('class', 'cp-lbl')
    .attr('text-anchor', 'middle')
    .merge(cl)
    .attr('x', (d) => d.x)
    .attr('y', (d) => d.y)
    .attr('font-size', `${7.5 / k}px`)
    .text((d) => d.name);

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
    // Counter-scale like the endpoint marks: the arrowhead's geometry is in map units, so without
    // this a 5px chevron becomes a 40px wedge at 8x and swamps the line it belongs to.
    .attr('transform', (d) => `translate(${d.x},${d.y}) rotate(${d.ang}) scale(${1 / currentK()})`)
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
