// Single source of truth for what the app is showing. Everything else derives from this.
// Deliberately tiny: no framework, no reactivity magic, one subscribe list.

export const FAMILIES = [
  { key: 'capesize', path: 'dry/capesize',    index: 'BCI',  label: 'Capesize',        cls: 'cape',  colour: 'var(--cape)' },
  { key: 'panamax',  path: 'dry/panamax',     index: 'BPI',  label: 'Panamax',         cls: 'pana',  colour: 'var(--pana)' },
  { key: 'supramax', path: 'dry/supramax',    index: 'BSI',  label: 'Supramax',        cls: 'supra', colour: 'var(--supra)' },
  { key: 'dirty',    path: 'tankers/dirty',   index: 'BDTI', label: 'Tankers — Dirty', cls: 'dirty', colour: 'var(--dirty)' },
  { key: 'clean',    path: 'tankers/clean',   index: 'BCTI', label: 'Tankers — Clean', cls: 'clean', colour: 'var(--clean)' },
];

export const familyByKey = (k) => FAMILIES.find((f) => f.key === k) || null;
export const familyByIndex = (i) => FAMILIES.find((f) => f.index === i) || null;

export const state = {
  data: null,          // { routes, regions, waypoints }
  view: 'landing',     // 'landing' | 'family' | 'route' | 'regions' | 'region'
  family: null,        // family key
  route: null,         // route code
  region: null,        // region id
  showAll: true,       // family view: show every published route, not just index constituents
  off: new Set(),      // route codes explicitly toggled off by the user
  ready: false,
};

const subs = [];
export function subscribe(fn) { subs.push(fn); return () => subs.splice(subs.indexOf(fn), 1); }
export function emit() { for (const fn of subs) fn(state); }

export function set(patch, { silent = false } = {}) {
  Object.assign(state, patch);
  if (!silent) emit();
}

/** Routes belonging to a family, in a stable display order. */
export function familyRoutes(key) {
  const fam = familyByKey(key);
  if (!fam || !state.data) return [];
  return state.data.routes.routes
    .filter((r) => r.index_family === fam.index)
    .sort((a, b) => {
      // constituents first, then published-outside, then discontinued; then by code
      const rank = (r) => (r.status === 'discontinued' ? 2 : r.basket_weight_pct != null ? 0 : 1);
      return rank(a) - rank(b) || a.code.localeCompare(b.code, 'en', { numeric: true });
    });
}

/** Routes actually drawn right now, given the family, the showAll flag and manual toggles. */
export function visibleRoutes() {
  if (state.view === 'regions') return [];
  // The landing map draws every route, all families at once, as an overview to pick from.
  if (state.view === 'landing') {
    return state.data ? state.data.routes.routes.filter((r) => r.status !== 'discontinued') : [];
  }
  if (state.view === 'region') {
    if (!state.region || !state.data) return [];
    const rgn = state.data.regions.regions.find((r) => r.id === state.region);
    if (!rgn) return [];
    const codes = new Set([...rgn.loads, ...rgn.discharges]);
    return state.data.routes.routes.filter((r) => codes.has(r.code));
  }
  return familyRoutes(state.family).filter((r) => {
    // A selected route is always drawn, whatever the basket filter or the manual toggles say.
    // Without this, deep-linking to a route published outside the basket (C5, P7, TC15 ...) opens
    // the dossier with no line on the map.
    if (state.view === 'route' && r.code === state.route) return true;
    if (state.off.has(r.code)) return false;
    if (state.showAll) return true;
    return r.basket_weight_pct != null;   // basket-only, when the user asks for it
  });
}

export function routeByCode(code) {
  return state.data ? state.data.routes.routes.find((r) => r.code === code) || null : null;
}
export function regionById(id) {
  return state.data ? state.data.regions.regions.find((r) => r.id === id) || null : null;
}
