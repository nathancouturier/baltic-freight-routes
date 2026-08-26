# Baltic Exchange benchmark freight routes

**Live: <https://nathancouturier.github.io/baltic-freight-routes/>**

An interactive map of the Baltic Exchange dry bulk and tanker benchmark routes, with a regional
commodity dossier layer. Static site, no build step, no backend, no API key.

**Every route definition is taken from the Baltic Exchange _Guide to Market Benchmarks_ v8.6 (June
2026), re-checked against v8.7 (August 2026), and cross-checked against the Baltic's public circular archive. Every quantitative claim in the
data files carries a source URL and a reference year.**

![Screenshot of the application](assets/screenshot.png)

> **Screenshot placeholder.** `assets/screenshot.png` is not yet committed — see
> [Known limitations](#known-limitations). To produce it: run the site locally, press **Capesize**,
> click **C5**, and capture the window at 1440×900.

---

## What it does

Progressive disclosure, by design. Nothing is drawn until you ask for it.

1. **Landing** — a clean world map with no routes drawn, one question, and six buttons: Capesize,
   Panamax, Supramax, Tankers Dirty, Tankers Clean, Regions.
2. **Family** — selecting a family draws only that family's index constituents, and reveals route
   chips with their basket weights, a select-all/none control, a *Show all published* toggle for
   routes published outside the basket, and a compact legend.
3. **Route** — clicking a line dims every other route and opens a right-hand drawer with the full
   dossier: paraphrased definition, cargo, stem size, pricing unit, reference vessel, computed
   distance, chokepoints, basket weight, canal-constraint note, confidence badge and source links.
4. **Regions** — swaps the view. Regions are grouped by continent and carry a count of the benchmark
   routes that load or discharge there. Clicking one opens a tabbed dossier: **Production**, **Trade**,
   **Terminals**, **Players**, **Routes** — and the route tab links straight back into the route view.

One control rail, one drawer, ever. Escape closes the top layer. Every view is a deep link:

```
#/                         landing, nothing drawn
#/dry/capesize             one family drawn
#/dry/capesize/C5          one route selected, drawer open
#/tankers/dirty/TD3C       likewise, tanker side
#/region                   region picker
#/region/west-australia    one region, drawer open
```

### Colour semantics, locked

| Family | Colour |
|---|---|
| Capesize | blue |
| Panamax | green |
| Supramax | orange |
| Tankers — Dirty | red |
| Tankers — Clean | violet |

Laden legs are solid, ballast and repositioning legs dashed, discontinued routes dotted and greyed.
Arrowheads show the direction of the laden voyage.

---

## Coverage

| | Count |
|---|---|
| Routes | **71** (69 active, 2 discontinued and retained so the app can explain the gap) |
| Index families | BCI, BPI, BSI, BDTI, BCTI |
| Baskets with verified arithmetic | 6 (BDI, BCI, BPI, BSI, BDTI, BCTI) |
| Regions | 23 |
| Chokepoints | 26 |
| Named places and terminals | 89 |

Out of scope for this build: the Baltic Handysize Index (BHSI), BLPG and BLNG. The Handysize index is
documented in `docs/discrepancies.md` so its absence is a decision rather than an oversight.

---

## Run it locally

No build step. Native ES modules, loaded directly by the browser.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static file server works. Opening `index.html` directly from
the filesystem will **not** work — ES modules and `fetch` require an HTTP origin.

### If an edit does not show up

Browsers cache ES modules hard, and a plain static server sends no cache headers to say otherwise. The
site uses an **import map** in `index.html` so that one version string invalidates every module at once.

**After editing anything in `/src`, bump the three digits in the import map** (`?v=004` → `?v=005`).
That is the whole procedure — there is no build step.

To force a stale page to refresh without bumping: **Ctrl + Shift + R** (Cmd + Shift + R on macOS).

### Validators

Both run on plain `node`, no dependencies.

```bash
node tools/validate-routes.mjs
```

Samples every route LineString at a fixed ground interval and tests each sample against Natural Earth
land polygons. Checks for land crossings, unsplit antimeridian jumps and malformed coordinates. Exits
non-zero on failure. Options: `--resolution 50m|110m`, `--step 25`, `--tolerance 15`, `--json`.

```bash
node tools/validate-schema.mjs
```

Checks the data schema, that every route resolves its sources, and that every basket's constituent
weights sum to 100.

Data-authoring helpers, not part of the site build:

```bash
node tools/build-waypoints.mjs    # writes data/waypoints.json, self-checks every coordinate is in water
node tools/build-geometry.mjs     # composes waypoint chains into route geometry
node tools/merge-dossiers.mjs     # merges docs/research/regions/*.json into data/regions.json
node tools/build-region-links.mjs # recomputes which routes load or discharge in each region
node tools/check-contrast.mjs     # WCAG contrast and deuteranopia separation for the route palette
```

---

## Deploy to GitHub Pages

The site uses **relative paths only** and includes `.nojekyll`, so it works from a project subpath
(`https://<user>.github.io/<repo>/`).

```bash
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Then in the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
branch `main`, folder `/ (root)`. The site is live at `https://<user>.github.io/<repo>/` in a minute
or two.

Verify after deploying that no request 404s — a leading-slash path anywhere would break the subpath
deployment.

---

## Updating the data

Baltic route definitions are revised regularly. A stale basket is worse than useless, so the update
procedure is deliberate:

1. **Re-download the guide.** `docs/sources/GMB-v8.6.pdf` is git-ignored on purpose (see
   [Attribution](#attribution)). Fetch the current edition from the Baltic's canonical URL, recorded in
   `docs/sources.md`, and check the version stamp on its first page.
2. **Walk the circular archive forward.** <https://www.balticexchange.com/en/data-services/Circulars.html>
   Start from the last circular number recorded in `data/meta.json` and read every circular since. The
   Baltic publishes cessations, new indices and multiplier changes there, each dated. Note that the
   public archive has gaps where circulars are members-only, so *"no circular found" is not proof that
   nothing changed*.
3. **Update `data/routes.json`** — definitions, basket constituents, weights, multipliers, and the
   `definition_effective_date` / `last_revised` fields. Add the circular as a new source entry.
4. **Rebuild geometry** if a load or discharge area changed: `node tools/build-geometry.mjs`.
5. **Run both validators.** Zero land crossings and zero antimeridian defects is a release gate.
6. **Update `docs/route-changelog.md`** and, if the reference map is affected,
   `docs/discrepancies.md`.

Region figures should be refreshed annually against the source of record for each figure type. Any
figure older than three years is flagged **dated** in the UI automatically.

---

## Data provenance

| File | Contents | Source of record |
|---|---|---|
| `data/routes.json` | 71 route definitions, basket constituents, weights, multipliers, reference vessels, geometry, distances | Baltic Exchange *Guide to Market Benchmarks* v8.6 (June 2026), Appendix 2; Baltic circulars 25/24, 28/24, 40/25, 41/25, 08/26, 14/26, 21/26, 25/26, 27/25, 31/26, 42/26; corroborated against ICE and SGX freight-futures contract specifications and broker route guides |
| `data/waypoints.json` | 26 chokepoint centrelines, 89 ports, terminals and zone reference points | Placed by this project in navigable water, self-checked against Natural Earth land polygons. **Not from a nautical chart.** Approximate |
| `data/regions.json` | 23 regional dossiers: production, world production share, world seaborne export share, terminals, players | USGS Mineral Commodity Summaries; USDA FAS PSD; IEA; EIA; Energy Institute Statistical Review; World Steel Association; port authority statistics; company annual reports and SEC filings |
| `data/meta.json` | Guide version and last circular checked | — |
| `vendor/d3/` | D3 v7.9.0 | ISC licence included |
| `vendor/topojson/` | topojson-client v3.1.0 | ISC licence included |
| `vendor/world-atlas/` | Natural Earth land 110m and 50m, countries 110m, via world-atlas 2.0.2 | Public domain; licence included |

Full source list with access dates: `docs/sources.md`.

---

## Documentation

| Document | What it is |
|---|---|
| `docs/methodology.md` | How geometry, distances, canal constraints and confidence levels are derived |
| `docs/sources.md` | Every source actually retrieved, with access date and what it was used for |
| `docs/discrepancies.md` | Where the author's reference map differs from the official definitions, graded by severity |
| `docs/open-questions.md` | Everything not verified to the project's own standard, and what would settle it |
| `docs/route-changelog.md` | Every Baltic route revision, addition and deletion found, with dates |
| `docs/research/` | Raw research notes and per-region dossier JSON, kept as an audit trail |

---

## Known limitations

Stated plainly, because a portfolio project that hides its gaps is worse than one that shows them.

- **The screenshot is not committed.** It could not be captured in the environment this project was
  built in. See the placeholder note at the top.
- **Lines drawn side by side are nudged off their true track.** Routes are composed from shared ocean
  corridors, so a dozen of them run through Malacca on identical coordinates and paint on top of each
  other. Each is pushed into its own lane, up to about 0.85° — roughly 50 nautical miles — perpendicular
  to its direction of travel. **The stored geometry is untouched**: the offset exists only in the
  drawing, and `data/routes.json` and both validators use the true chain. The offset tapers to zero at
  both ends, so every landfall, endpoint mark and port label sits on the real position, and selecting a
  route puts it back on its true track. It also backs off wherever it would put a line ashore, tested
  against a rasterised land mask — vertex **and** the segments either side of it, because d3.geoPath
  interpolates between vertices and two wet vertices can still be joined by a line across a headland.
  Measured: no route's drawn path touches more land than its true chain.
- **Distances are computed, not sourced.** Each `distance_nm` is the sum of great-circle legs along
  this project's own waypoint chain. A waypoint chain smooths coastal navigation, traffic separation
  schemes and weather routing, so these figures run **short** of a published distance table. They are
  approximate and must not be used for freight calculation.
- **Coordinates are this project's own.** They are validated to be in navigable water, not to be
  correct berths. Offshore loading points (Serpentina FPSO, Cayo Arcas, the Galveston lightering area,
  Pacific Area Lightering) are approximate, and some such facilities move.
- **Time-charter routes have no single voyage to draw.** A T/C benchmark hires a vessel for a period;
  the cargo is whatever the charterer loads. The track drawn is an indicative rotation and the
  delivery and redelivery ends are drawn as zones, not berths. The UI says so on every T/C route.
- **Routings are mostly conventional, not definitional.** The Baltic definition names a routing for
  only a few routes (TD23, TC8, TC15, TC20 via Suez). For P7, P8, S1C_63 and TD22 the definition is
  silent and the drawn routing is market convention plus vessel physics. Each route's drawer says
  which it is.
- **Canals are absent from Natural Earth.** The Suez centreline sits ~62 km inside the land polygon and
  Panama ~24 km. The validator declares explicit canal corridors rather than loosening its tolerance;
  the corridors are listed in `tools/validate-routes.mjs`.
- **Not every route is double-sourced.** The official guide is the definition, so a second source can
  only restate it. `docs/open-questions.md` and the self-audit record exactly which routes rest on one
  source.
- **The Baltic's public circular archive has gaps.** Some circulars are members-only, so an
  unannounced change cannot be ruled out.
- **Routes exist that this build does not show.** P10 and P12 appear in 2026 circulars but not in guide
  v8.6 — P12 is on public trial. They are not constituents of any published index, so the dataset is
  correct as a picture of the indices, but it is not a picture of everything the Baltic is working on.

---

## Attribution

Baltic route definitions, index compositions, weightings and multipliers are the intellectual property
of **Baltic Exchange Information Services Ltd**. Every definition in this project is **paraphrased** —
none is reproduced verbatim — and the guide PDF is deliberately git-ignored rather than redistributed.

This project is **not affiliated with, endorsed by, or a product of the Baltic Exchange**. It is not a
source of freight market data and must not be used for freight calculation, settlement or trading. For
authoritative definitions and for the assessments themselves, go to
<https://www.balticexchange.com/>.

Geometry from [Natural Earth](https://www.naturalearthdata.com/) (public domain).

## Licence

Code is MIT (see `LICENSE`). The data files describe third-party benchmarks and figures; each carries
its own source attribution and remains subject to the terms of its source.
