// The region layer: clickable trade-region areas and their labels.
// Regions are drawn as bounding areas, not points, because a trade region is an area.

import { layers, getPath, getProjection, bboxPolygon } from 'app/map.js';

// The region rectangle is built by bboxPolygon in map.js, which gets the spherical winding
// right. See the note there: wound the wrong way, every region covered the whole globe.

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
    .attr('d', (d) => path(bboxPolygon(d.bbox)))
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
