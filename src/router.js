// Hash routing. The URL is the state, so any view can be sent to someone as a single link.
//
//   #/                        landing, nothing drawn
//   #/dry/capesize            one family drawn
//   #/dry/capesize/C5         one route selected, drawer open
//   #/tankers/dirty/TD3C
//   #/region                  region picker
//   #/region/west-australia   one region, drawer open

import { state, set, FAMILIES, familyByKey } from 'app/state.js';

const pathOf = (key) => (familyByKey(key) || {}).path || '';

export function hashFor(s = state) {
  if (s.view === 'region' && s.region) return `#/region/${s.region}`;
  if (s.view === 'regions') return '#/region';
  if (s.view === 'route' && s.family && s.route) return `#/${pathOf(s.family)}/${s.route}`;
  if (s.view === 'family' && s.family) return `#/${pathOf(s.family)}`;
  return '#/';
}

/** Parse a hash into a state patch. Unknown hashes fall back to the landing view. */
export function parse(hash) {
  const parts = (hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!parts.length) return { view: 'landing', family: null, route: null, region: null };

  if (parts[0] === 'region') {
    return parts[1]
      ? { view: 'region', region: parts[1], family: null, route: null }
      : { view: 'regions', region: null, family: null, route: null };
  }

  const path2 = parts.slice(0, 2).join('/');
  const fam = FAMILIES.find((f) => f.path === path2);
  if (!fam) return { view: 'landing', family: null, route: null, region: null };

  return parts[2]
    ? { view: 'route', family: fam.key, route: parts[2], region: null }
    : { view: 'family', family: fam.key, route: null, region: null };
}

let applying = false;

/** Push state into the URL without re-entering the hashchange handler. */
export function syncHash() {
  const h = hashFor();
  if (location.hash === h) return;
  applying = true;
  history.pushState(null, '', h);
  applying = false;
}

export function start(onChange) {
  const apply = () => {
    if (applying) return;
    const patch = parse(location.hash);
    // A family change resets per-family UI so a deep link never inherits stale toggles.
    if (patch.family !== state.family) { patch.off = new Set(); patch.showAll = false; }
    set(patch);
    if (onChange) onChange();
  };
  window.addEventListener('hashchange', apply);
  window.addEventListener('popstate', apply);
  apply();
}

/** Navigate, updating both state and URL. */
export function go(patch) {
  if (patch.family !== undefined && patch.family !== state.family) {
    patch.off = new Set();
    patch.showAll = false;
  }
  set(patch);
  syncHash();
}

export function back() {
  if (state.view === 'route') return go({ view: 'family', route: null });
  if (state.view === 'region') return go({ view: 'regions', region: null });
  return go({ view: 'landing', family: null, route: null, region: null });
}
