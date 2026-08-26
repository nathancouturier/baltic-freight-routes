// Entry point. Loads the data, builds the control rail and the drawer, and wires the router,
// the map and the two data layers together.
//
// Progressive disclosure is the whole design: the landing map draws nothing, choosing a family
// draws only that family, and choosing a route dims everything else. There is exactly one control
// rail and exactly one drawer, ever.

import { state, set, subscribe, FAMILIES, familyByKey, familyByIndex,
         familyRoutes, visibleRoutes, routeByCode, regionById } from 'app/state.js';
import * as router from 'app/router.js';
import * as map from 'app/map.js';
import * as routeLayer from 'app/routes.js';
import * as regionLayer from 'app/regions.js';

const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v) => (v == null ? '—' : v.toLocaleString('en-GB'));
const pct = (v) => (v == null ? '—' : `${(Math.round(v * 1e4) / 1e4).toString()} %`);

let els = {};

// ---------------------------------------------------------------- boot
async function boot() {
  els = {
    rail: $('#rail-body'), crumb: $('#crumb'), drawer: $('#drawer'),
    dtitle: $('#dtitle'), dsub: $('#dsub'), dbody: $('#dbody'),
    msg: $('#map-msg'), tip: $('#tip'), legend: $('#legend-body'), mapWrap: $('#map-wrap'),
  };

  const [routes, regions, waypoints] = await Promise.all([
    fetch('./data/routes.json').then((r) => r.json()),
    fetch('./data/regions.json').then((r) => r.json()),
    fetch('./data/waypoints.json').then((r) => r.json()),
  ]);
  set({ data: { routes, regions, waypoints }, ready: true }, { silent: true });

  await map.init($('#map'));
  map.setResizeHook(draw);
  // Zooming changes how far apart the lines are, so which route labels fit changes too.
  map.setZoomHook(() => routeLayer.renderLabels());

  $('#zin').onclick = () => map.zoomBy(1.5);
  $('#zout').onclick = () => map.zoomBy(1 / 1.5);
  $('#zreset').onclick = () => map.zoomReset();
  $('#dclose').onclick = () => router.back();
  $('#map').addEventListener('click', () => {
    if (state.view === 'route') router.go({ view: 'family', route: null });
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    if (state.view === 'landing') return;
    ev.preventDefault();
    router.back();
  });

  buildLegend();
  subscribe(render);
  router.start();
}

// ---------------------------------------------------------------- render
function render() {
  renderCrumb();
  renderRail();
  renderDrawer();
  draw();
}

function draw() {
  if (els.msg) els.msg.classList.toggle('hide', state.view !== 'landing');
  // Regions are drawn on the landing map too, so a reader can pick one straight off the map instead
  // of going through the Regions button first.
  const showRegions = state.view === 'landing' || state.view === 'regions' || state.view === 'region';
  if (showRegions) {
    regionLayer.render(state.data.regions.regions, {
      selected: state.region,
      onSelect: (id) => router.go({ view: 'region', region: id }),
      onHover: hoverRegion,
    });
  } else {
    regionLayer.clear();
  }

  const vis = visibleRoutes();
  if (!vis.length) routeLayer.clear();
  else {
    routeLayer.render(vis, {
      selected: state.view === 'route' ? state.route : null,
      onSelect: (code) => router.go({ view: 'route', family: familyByIndex(routeByCode(code).index_family).key, route: code }),
      onHover: hoverRoute,
      chokepoints: state.data.waypoints.chokepoints,
    });
  }

}

// ---------------------------------------------------------------- breadcrumb
function renderCrumb() {
  const crumb = [];
  crumb.push(`<button type="button" data-go="landing">Start</button>`);
  if (state.view === 'regions' || state.view === 'region') {
    crumb.push('<span class="sep">/</span>');
    crumb.push(state.view === 'regions'
      ? '<span class="cur">Regions</span>'
      : `<button type="button" data-go="regions">Regions</button>`);
    if (state.view === 'region') {
      const r = regionById(state.region);
      crumb.push('<span class="sep">/</span>');
      crumb.push(`<span class="cur">${esc(r ? r.name : state.region)}</span>`);
    }
  } else if (state.family) {
    const f = familyByKey(state.family);
    crumb.push('<span class="sep">/</span>');
    crumb.push(state.view === 'family'
      ? `<span class="cur">${esc(f.label)}</span>`
      : `<button type="button" data-go="family">${esc(f.label)}</button>`);
    if (state.view === 'route') {
      crumb.push('<span class="sep">/</span>');
      crumb.push(`<span class="cur">${esc(state.route)}</span>`);
    }
  }
  els.crumb.innerHTML = crumb.join('');
  els.crumb.querySelectorAll('[data-go]').forEach((b) => {
    b.onclick = () => {
      const t = b.dataset.go;
      if (t === 'landing') router.go({ view: 'landing', family: null, route: null, region: null });
      if (t === 'regions') router.go({ view: 'regions', region: null });
      if (t === 'family') router.go({ view: 'family', route: null });
    };
  });
}

// ---------------------------------------------------------------- rail
function renderRail() {
  if (state.view === 'landing') return renderLanding();
  if (state.view === 'regions' || state.view === 'region') return renderRegionList();
  return renderFamily();
}

function renderLanding() {
  // Just how many routes the family holds. The constituent-versus-published split still matters, but
  // it belongs in the family view where the chips carry their weights, not on the front door.
  const counts = Object.fromEntries(FAMILIES.map((f) => [f.key, familyRoutes(f.key).length]));
  els.rail.innerHTML = `
    <p class="ask">What do you want to see?</p>
    <div class="fam-list">
      ${FAMILIES.map((f) => `
        <button type="button" class="fam ${f.cls}" data-fam="${f.key}" aria-pressed="false">
          <span class="swatch"></span><span class="lbl">${esc(f.label)}</span>
          <span class="cnt n">${counts[f.key]}</span>
        </button>`).join('')}
      <button type="button" class="fam region" data-regions="1" aria-pressed="false">
        <span class="swatch"></span><span class="lbl">Regions</span>
        <span class="cnt n">${state.data.regions.regions.length}</span>
      </button>
    </div>
    <p style="margin-top:16px;font-size:11.5px;color:var(--ink-faint);line-height:1.5">
      Counts are the routes published under each family. Which of them actually make up the index is
      shown once you open one — C5 and P7, for instance, are published but sit outside their basket.
    </p>`;
  wireRail();
}

function renderFamily() {
  const f = familyByKey(state.family);
  const rs = familyRoutes(state.family);
  const constituents = rs.filter((r) => r.basket_weight_pct != null);
  const outside = rs.filter((r) => r.basket_weight_pct == null && r.status !== 'discontinued');
  const gone = rs.filter((r) => r.status === 'discontinued');
  const basket = state.data.routes.baskets[f.index];

  const chip = (r) => {
    const on = !state.off.has(r.code) && (state.showAll || r.basket_weight_pct != null);
    return `<button type="button" class="chip ${on ? '' : 'off'} ${r.status === 'discontinued' ? 'gone' : ''}"
      style="color:${f.colour}" data-code="${esc(r.code)}" aria-pressed="${on}"
      title="${esc(r.load_area)} → ${esc(r.discharge_area)}">
      <span class="dot"></span><span class="code">${esc(r.code)}</span>
      ${r.basket_weight_pct != null ? `<span class="n" style="color:var(--ink-faint)">${pct(r.basket_weight_pct)}</span>` : ''}
    </button>`;
  };

  els.rail.innerHTML = `
    <div class="grp" style="margin-top:0">
      <p class="grp-h"><span>Index basket</span><span class="rule"></span></p>
      <p style="margin:0 0 10px;font-size:12px;color:var(--ink-dim);line-height:1.5">
        ${esc(basket.name)} — ${constituents.length} constituent${constituents.length === 1 ? '' : 's'},
        multiplier <span class="n">${basket.multiplier}</span>.
      </p>
      <div class="tools">
        <button type="button" class="tool" data-all="1">Select all</button>
        <button type="button" class="tool" data-none="1">Select none</button>
        <button type="button" class="tool" data-showall="1">${state.showAll ? 'Basket only' : 'Show all published'}</button>
      </div>
      <div class="chips">${constituents.map(chip).join('')}</div>
    </div>
    ${state.showAll && outside.length ? `
      <div class="grp">
        <p class="grp-h"><span>Published outside the basket</span><span class="rule"></span></p>
        <div class="chips">${outside.map(chip).join('')}</div>
      </div>` : ''}
    ${state.showAll && gone.length ? `
      <div class="grp">
        <p class="grp-h"><span>Discontinued</span><span class="rule"></span></p>
        <div class="chips">${gone.map(chip).join('')}</div>
      </div>` : ''}
    ${!state.showAll && (outside.length || gone.length) ? `
      <p style="margin-top:14px;font-size:11.5px;color:var(--ink-faint);line-height:1.5">
        ${outside.length} more route${outside.length === 1 ? '' : 's'} published under ${esc(f.index)} outside the
        basket${gone.length ? `, and ${gone.length} discontinued` : ''}. Use “Show all published”.
      </p>` : ''}
    <p style="margin-top:16px;font-size:11.5px;color:var(--ink-faint);line-height:1.5">
      Click a line on the map, or a code above, for the full route dossier.
    </p>`;
  wireRail();
}

function renderRegionList() {
  const byCont = {};
  for (const r of state.data.regions.regions) (byCont[r.continent] ||= []).push(r);
  els.rail.innerHTML = `
    <p class="ask">Which region?</p>
    ${Object.entries(byCont).map(([cont, list]) => `
      <p class="cont-h">${esc(cont)}</p>
      <div class="region-list">
        ${list.map((r) => `
          <button type="button" class="rgn" data-rgn="${esc(r.id)}" aria-pressed="${r.id === state.region}">
            <span class="nm">${esc(r.name)}</span>
            <span class="ct n ${r.route_count ? '' : 'zero'}">${r.route_count}</span>
          </button>`).join('')}
      </div>`).join('')}
    <p style="margin-top:16px;font-size:11.5px;color:var(--ink-faint);line-height:1.5">
      The count is how many benchmark routes load or discharge in that region.
    </p>`;
  wireRail();
}

function wireRail() {
  els.rail.querySelectorAll('[data-fam]').forEach((b) => {
    b.onclick = () => router.go({ view: 'family', family: b.dataset.fam, route: null, region: null });
  });
  els.rail.querySelectorAll('[data-regions]').forEach((b) => {
    b.onclick = () => router.go({ view: 'regions', family: null, route: null, region: null });
  });
  els.rail.querySelectorAll('[data-rgn]').forEach((b) => {
    b.onclick = () => router.go({ view: 'region', region: b.dataset.rgn });
  });
  els.rail.querySelectorAll('[data-code]').forEach((b) => {
    b.onclick = (ev) => {
      const code = b.dataset.code;
      if (ev.shiftKey) {                       // shift-click toggles visibility instead of selecting
        const off = new Set(state.off);
        off.has(code) ? off.delete(code) : off.add(code);
        set({ off });
        return;
      }
      router.go({ view: 'route', route: code });
    };
  });
  const all = els.rail.querySelector('[data-all]');
  if (all) all.onclick = () => set({ off: new Set() });
  const none = els.rail.querySelector('[data-none]');
  if (none) none.onclick = () => set({ off: new Set(visibleRoutes().map((r) => r.code)) });
  const sa = els.rail.querySelector('[data-showall]');
  if (sa) sa.onclick = () => set({ showAll: !state.showAll });
}

// ---------------------------------------------------------------- drawer
function renderDrawer() {
  const open = state.view === 'route' || state.view === 'region';
  els.drawer.classList.toggle('open', open);
  els.drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (!open) { els.dbody.innerHTML = ''; return; }
  if (state.view === 'route') return drawRouteDossier();
  return drawRegionDossier();
}

function srcList(ids) {
  const src = state.data.routes.sources;
  return `<ul class="srcs">${ids.map((id) => {
    const s = src[id];
    if (!s) return `<li>${esc(id)} — missing source entry</li>`;
    return `<li>
      <a class="ttl" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>
      <span class="meta">tier ${s.tier}${s.date ? ` · ${esc(s.date)}` : ''} · accessed ${esc(s.accessed)}</span>
    </li>`;
  }).join('')}</ul>`;
}

function drawRouteDossier() {
  const r = routeByCode(state.route);
  if (!r) { els.dbody.innerHTML = '<p>Unknown route.</p>'; return; }
  const f = familyByIndex(r.index_family);
  map.zoomToGeometry(r.geometry);

  els.dtitle.textContent = r.code;
  const famLbl = f ? f.label : r.index_family;
  const cls = r.vessel_class && r.vessel_class !== famLbl ? ` · ${esc(r.vessel_class)}` : '';
  els.dsub.innerHTML = `${esc(famLbl)}${cls}
    <span class="badge b-${r.confidence}" style="margin-left:6px">${r.confidence} confidence</span>
    ${r.status === 'discontinued' ? '<span class="badge b-gone" style="margin-left:4px">discontinued</span>' : ''}`;

  const isTC = r.contract_type === 'time_charter';
  els.dbody.innerHTML = `
    <div class="def">${esc(r.paraphrase)}</div>

    ${r.status === 'discontinued' ? `<div class="note warn">
      <strong>This route no longer exists.</strong> ${esc(r.notes || '')}
    </div>` : ''}

    ${r.map_note ? `<div class="note">
      <strong>Differs from the reference map.</strong> ${esc(r.map_note)}
    </div>` : ''}

    <dl class="kv">
      <dt>Basket</dt><dd>${r.basket_weight_pct != null
        ? `${esc(r.basket)} constituent · <span class="n">${pct(r.basket_weight_pct)}</span>`
        : `<span class="badge b-out">${esc(r.basket)}</span>`}</dd>
      <dt>Contract</dt><dd>${isTC ? 'Time charter' : 'Voyage'}</dd>
      <dt>Pricing</dt><dd>${esc(r.pricing_unit)}</dd>
      <dt>Cargo</dt><dd>${esc(r.commodity || '—')}</dd>
      <dt>Stem</dt><dd>${r.stem_size_t ? `<span class="n">${num(r.stem_size_t)}</span> t` :
        `<span style="color:var(--ink-faint)">${esc(r.stem_basis)}</span>`}</dd>
      <dt>Reference vessel</dt><dd>${r.tce_vessel_label
        ? `${esc(r.tce_vessel_label)} · <span class="n">${num(r.reference_dwt)}</span> DWT` : '—'}</dd>
      <dt>${isTC ? 'Delivery' : 'Load'}</dt><dd>${esc(r.load_area)}</dd>
      <dt>${isTC ? 'Redelivery' : 'Discharge'}</dt><dd>${esc(r.discharge_area)}</dd>
      <dt>Distance</dt><dd><span class="n">${num(r.distance_nm)}</span> nm <span style="color:var(--ink-faint)">approx.</span></dd>
      ${r.definition_effective_date ? `<dt>Effective</dt><dd class="n">${esc(r.definition_effective_date)}</dd>` : ''}
      ${r.last_revised ? `<dt>Last revised</dt><dd class="n">${esc(r.last_revised)}</dd>` : ''}
    </dl>

    ${isTC ? `<div class="note">
      <strong>Delivery and redelivery are zones, not ports.</strong> A time-charter benchmark hires a
      vessel for a period; the cargo is whatever the charterer loads. The track drawn here is an
      indicative rotation, and the square marks are ranges rather than berths.
    </div>` : ''}

    ${r.chokepoints && r.chokepoints.length ? `<div class="sec">
      <h3>Chokepoints</h3>
      <div class="chokes">${r.chokepoints.map((c) => `<span class="choke">${esc(c)}</span>`).join('')}</div>
    </div>` : ''}

    <div class="sec">
      <h3>Routing</h3>
      <p>${r.routing_basis === 'definitional'
        ? 'The official definition names this routing, so the drawn track follows it.'
        : 'The official definition names <strong>no</strong> routing. The track drawn here is the conventional commercial routing, not part of the benchmark.'}</p>
      ${r.canal_constraint ? renderCanalConstraint(r.canal_constraint) : ''}
    </div>

    ${r.notes && r.status !== 'discontinued' ? `<div class="sec"><h3>Notes</h3><p>${esc(r.notes)}</p></div>` : ''}

    <div class="sec">
      <h3>Distance method</h3>
      <p style="color:var(--ink-dim);font-size:12px">${esc(r.distance_method || '')}</p>
    </div>

    <div class="sec">
      <h3>Sources</h3>
      ${srcList(r.sources || [])}
    </div>

    ${regionLinksFor(r)}`;
  wireDrawer();
}

function regionLinksFor(r) {
  const bits = [];
  for (const [lbl, id] of [['Loads in', r.load_region], ['Discharges in', r.discharge_region]]) {
    if (!id) continue;
    const rg = regionById(id);
    if (rg) bits.push(`<button type="button" class="rlink" data-rgn="${esc(rg.id)}">${esc(lbl)} ${esc(rg.name)}</button>`);
  }
  const missing = [];
  if (!r.load_region) missing.push(r.load_area);
  if (!r.discharge_region) missing.push(r.discharge_area);
  if (!bits.length && !missing.length) return '';
  return `<div class="sec"><h3>Regions</h3>
    <div class="rlist">${bits.join('')}</div>
    ${missing.length ? `<p style="margin-top:8px;font-size:11.5px;color:var(--ink-faint)">
      No regional dossier covers ${missing.map(esc).join(' or ')}.</p>` : ''}
  </div>`;
}

function drawRegionDossier() {
  const rg = regionById(state.region);
  if (!rg) { els.dbody.innerHTML = '<p>Unknown region.</p>'; return; }
  // Frame the region together with every route that touches it, so the whole set is visible at
  // once. Zooming to the region's own box alone throws its routes off screen — the Black Sea box is
  // small but S1B_63 runs from it to China.
  const geoms = [map.bboxPolygon(rg.bbox)];
  for (const code of new Set([...rg.loads, ...rg.discharges])) {
    const rt = routeByCode(code);
    if (rt && rt.geometry) geoms.push(rt.geometry);
  }
  // A region with no route of its own, or only a short local one, has nothing to fill a tight
  // frame with, so hold the zoom back further and let the surrounding coastline place it.
  // A region with no route of its own has only its own box to frame, and a tight frame of an empty
  // box tells the reader nothing — hold well back and let the coastline place it. A region that does
  // have routes earns a closer look: some, like the Baltic, are genuinely compact and look lost when
  // the zoom is held down.
  map.zoomToExtent(geoms, 0.82, rg.route_count === 0 ? 2.5 : 8);

  els.dtitle.textContent = rg.name;
  els.dsub.textContent = `${rg.continent} · ${rg.route_count} benchmark route${rg.route_count === 1 ? '' : 's'}`;

  const codes = [...new Set([...rg.loads, ...rg.discharges])].sort();
  const d = rg.dossier;

  const lead = rg.route_count === 0 ? `<div class="note">
      <strong>No benchmark route touches this region.</strong> It is a real trade region, but no Baltic
      route in this dataset names it as a load or discharge area.
    </div>` : '';

  const noDossier = `<div class="note">
      <strong>Dossier research in progress.</strong> Production tonnages, world production and seaborne
      trade shares, terminals and players are being sourced against USGS, USDA FAS, IEA, EIA, World
      Steel and company filings. Nothing is shown here until it carries a source and a reference year.
    </div>`;

  const routesPanel = codes.length ? `
      <div class="rlist">${codes.map((c) => {
        const ends = [];
        if (rg.loads.includes(c)) ends.push('loads');
        if (rg.discharges.includes(c)) ends.push('discharges');
        return `<button type="button" class="rlink" data-code="${esc(c)}"
          title="${esc(ends.join(' and '))}">${esc(c)}</button>`;
      }).join('')}</div>
      <p style="margin-top:8px;font-size:11.5px;color:var(--ink-faint)">
        ${rg.loads.length} load here, ${rg.discharges.length} discharge here.
      </p>` : '';

  const panels = [];
  if (d && (d.commodities || []).length) {
    panels.push({ key: 'prod', label: 'Production', html: renderProduction(d) });
    panels.push({ key: 'trade', label: 'Trade', html: renderTrade(d) });
  }
  if (d && (d.terminals || []).length) panels.push({ key: 'term', label: 'Terminals', html: renderTerminals(d) });
  if (d && (d.players || []).length) panels.push({ key: 'play', label: 'Players', html: renderPlayers(d) });
  if (routesPanel) panels.push({ key: 'rts', label: 'Routes', html: routesPanel });

  if (!panels.length) {
    els.dbody.innerHTML = lead + (d ? '' : noDossier);
    wireDrawer();
    return;
  }

  els.dbody.innerHTML = `
    ${lead}
    ${d && d.summary ? `<p class="sec" style="margin-top:0">${esc(d.summary)}</p>` : ''}
    ${d ? '' : noDossier}
    <div class="tabs" role="tablist" aria-label="${esc(rg.name)} dossier">
      ${panels.map((p, i) => `<button type="button" role="tab" id="tb-${p.key}"
        aria-controls="tp-${p.key}" aria-selected="${i === 0}"
        tabindex="${i === 0 ? 0 : -1}">${esc(p.label)}</button>`).join('')}
    </div>
    ${panels.map((p, i) => `<div class="tabp" role="tabpanel" id="tp-${p.key}"
      aria-labelledby="tb-${p.key}" tabindex="0" ${i === 0 ? '' : 'hidden'}>${p.html}</div>`).join('')}`;

  wireTabs();
  wireDrawer();
}

function renderCanalConstraint(cc) {
  const fit = (ok) => ok
    ? '<span class="badge b-high">fits</span>'
    : '<span class="badge b-low">cannot</span>';
  return `
    <p>${esc(cc.summary)}</p>
    <dl class="kv" style="margin-top:8px">
      <dt>Panama</dt><dd>${fit(cc.panama.laden)} laden &nbsp; ${fit(cc.panama.ballast)} in ballast
        ${cc.panama.binding ? `<span style="color:var(--ink-faint)">· limited by ${esc(cc.panama.binding)}</span>` : ''}</dd>
      <dt>Suez</dt><dd>${fit(cc.suez.laden)} laden &nbsp; ${fit(cc.suez.ballast)} in ballast
        ${cc.suez.binding ? `<span style="color:var(--ink-faint)">· limited by ${esc(cc.suez.binding)}</span>` : ''}</dd>
      <dt>Basis</dt><dd style="font-size:11.5px;color:var(--ink-faint)">
        beam ${esc(String(cc.beam_m))} m, laden draft ${esc(String(cc.laden_draft_m))} m.
        ${esc(cc.dimensions_basis)}. Assessed ${esc(cc.assessed_on)} against the canal authorities'
        published limits, including the Panama draft restriction in force on that date.</dd>
    </dl>`;
}

function wireTabs() {
  const tabs = [...els.dbody.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const select = (i) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      els.dbody.querySelector(`#${t.getAttribute('aria-controls')}`).hidden = !on;
    });
    tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.onclick = () => select(i);
    t.onkeydown = (e) => {
      const k = e.key;
      let n = null;
      if (k === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (k === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (k === 'Home') n = 0;
      else if (k === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); select(n); }
    };
  });
}

const datedBadge = (y) =>
  (y != null && Number(y) <= 2023 ? ' <span class="badge b-medium">dated</span>' : '');

const none = (s) => `<span style="color:var(--ink-faint)">${s}</span>`;

function renderProduction(d) {
  return `<div class="sec"><dl class="kv">${d.commodities.map((c) => `
      <dt>${esc(c.commodity)}</dt><dd>${c.production_value != null
        ? `<span class="n">${num(c.production_value)}</span> ${esc(c.production_unit || '')}
           <span style="color:var(--ink-faint)">(${c.production_year ?? '—'})</span>${datedBadge(c.production_year)}`
        : none('production not sourced')}</dd>`).join('')}</dl>
    <p style="font-size:11.5px;color:var(--ink-faint);line-height:1.5">
      Output produced in this region, not what it ships. Figures older than three years are flagged
      <span class="badge b-medium">dated</span>.
    </p></div>`;
}

function renderTrade(d) {
  return `<div class="sec">${d.commodities.map((c) => `
      <dl class="kv">
        <dt>${esc(c.commodity)}</dt><dd></dd>
        <dt style="padding-left:10px">World production</dt><dd>${c.share_world_production_pct != null
          ? `<span class="n">${pct(c.share_world_production_pct)}</span>
             <span style="color:var(--ink-faint)">(${c.share_world_production_year ?? '—'})</span>${datedBadge(c.share_world_production_year)}`
          : none('not sourced')}</dd>
        <dt style="padding-left:10px">World seaborne exports</dt><dd>${c.share_world_seaborne_exports_pct != null
          ? `<span class="n">${pct(c.share_world_seaborne_exports_pct)}</span>
             <span style="color:var(--ink-faint)">(${c.share_world_seaborne_exports_year ?? '—'})</span>${datedBadge(c.share_world_seaborne_exports_year)}`
          : none('not sourced')}</dd>
        ${c.note ? `<dt></dt><dd style="font-size:11.5px;color:var(--ink-faint)">${esc(c.note)}</dd>` : ''}
      </dl>`).join('')}
    <p style="font-size:11.5px;color:var(--ink-faint);line-height:1.5">
      Share of world production and share of world seaborne export trade are different figures, sourced
      separately. Neither is derived from the other. A region can produce a lot and export little.
    </p></div>`;
}

function renderTerminals(d) {
  return `<div class="sec"><dl class="kv">${d.terminals.map((t) => `
      <dt>${esc(t.name)}</dt><dd>${esc((t.commodities || []).join(', '))}
        <span style="color:var(--ink-faint)">· ${esc(t.role || '')}</span>
        ${t.throughput_value != null
          ? `<br><span class="n">${num(t.throughput_value)}</span> ${esc(t.throughput_unit || '')}
             <span style="color:var(--ink-faint)">(${t.throughput_year ?? '—'})</span>${datedBadge(t.throughput_year)}`
          : ''}</dd>`).join('')}</dl></div>`;
}

function renderPlayers(d) {
  return `<div class="sec"><dl class="kv">${d.players.map((p) => `
      <dt>${esc(p.name)}</dt><dd>${esc(p.what_they_do_here)}
        ${p.type ? `<br><span style="color:var(--ink-faint);font-size:11.5px">${esc(p.type)}</span>` : ''}</dd>`).join('')}</dl>
    <p style="font-size:11.5px;color:var(--ink-faint);line-height:1.5">
      What each company actually does in this region, from its own filings and reports.
    </p></div>`;
}

function wireDrawer() {
  els.dbody.querySelectorAll('[data-rgn]').forEach((b) => {
    b.onclick = () => router.go({ view: 'region', region: b.dataset.rgn, family: null, route: null });
  });
  els.dbody.querySelectorAll('[data-code]').forEach((b) => {
    b.onclick = () => {
      const rt = routeByCode(b.dataset.code);
      if (rt) router.go({ view: 'route', family: familyByIndex(rt.index_family).key, route: rt.code, region: null });
    };
  });
}

// ---------------------------------------------------------------- legend and tooltip
function buildLegend() {
  els.legend.innerHTML = `
    ${FAMILIES.map((f) => `
      <div class="lg-row"><svg width="26" height="8" aria-hidden="true">
        <line x1="1" y1="4" x2="25" y2="4" stroke="${f.colour}" stroke-width="2.4" stroke-linecap="round"/>
      </svg><span>${esc(f.label)}</span></div>`).join('')}
    <div class="lg-row" style="margin-top:6px">
      <svg width="26" height="8" aria-hidden="true"><polygon points="8,1 18,4 8,7" fill="var(--ink-dim)"/></svg>
      <span>Direction of the laden voyage</span></div>
    <div class="lg-row">
      <svg width="26" height="8" aria-hidden="true"><circle cx="13" cy="4" r="3" fill="var(--bg)" stroke="var(--ink-dim)" stroke-width="1.4"/></svg>
      <span>Port or terminal</span></div>
    <div class="lg-row">
      <svg width="26" height="8" aria-hidden="true"><rect x="10" y="1" width="6" height="6" fill="var(--bg)" stroke="var(--ink-dim)" stroke-width="1.4"/></svg>
      <span>Delivery or redelivery zone</span></div>
    <div class="lg-row">
      <svg width="26" height="8" aria-hidden="true">
        <line x1="1" y1="4" x2="25" y2="4" stroke="var(--ink-dim)" stroke-width="2" stroke-dasharray="1.5 3.5"/>
      </svg><span>Discontinued route</span></div>
    <p style="margin:9px 0 0;font-size:11px;color:var(--ink-faint);line-height:1.5">
      One family is drawn at a time, so the five colours never share the map.
      Time-charter tracks are indicative rotations; the benchmark defines zones, not a laden leg.
    </p>`;
}

function hoverRoute(d, ev) {
  if (!d) { els.tip.classList.remove('on'); return; }
  els.tip.innerHTML = `<strong>${esc(d.code)}</strong> ${esc(d.load_area)} → ${esc(d.discharge_area)}`;
  positionTip(ev);
}
function hoverRegion(d, ev) {
  if (!d) { els.tip.classList.remove('on'); return; }
  els.tip.innerHTML = `<strong>${esc(d.name)}</strong> · ${d.route_count} route${d.route_count === 1 ? '' : 's'}`;
  positionTip(ev);
}
function positionTip(ev) {
  const b = els.mapWrap.getBoundingClientRect();
  els.tip.style.left = `${Math.min(ev.clientX - b.left + 12, b.width - 220)}px`;
  els.tip.style.top = `${ev.clientY - b.top + 14}px`;
  els.tip.classList.add('on');
}

boot().catch((err) => {
  console.error(err);
  document.querySelector('#rail-body').innerHTML =
    `<div class="note warn"><strong>Could not load the data.</strong> ${esc(err.message)}<br><br>
     Serve the folder over HTTP rather than opening the file directly:
     <code>python3 -m http.server</code></div>`;
});
