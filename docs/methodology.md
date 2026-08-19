# Methodology

How this dataset was built, what its numbers mean, and where it stops being trustworthy.

---

## 1. Source hierarchy

Route definitions come from one place: the **Baltic Exchange, Guide to Market Benchmarks v8.6
(June 2026), Appendix 2 "Index Specifications"**. That document *is* the definition. It is not one
opinion among several.

Everything else is corroboration, ranked:

| Tier | What | Used for |
|---|---|---|
| 1 | The Guide, and Baltic Exchange circulars (the dated public change archive) | Definitions, weights, multipliers, effective dates |
| 2 | Public freight-derivative contract specifications (ICE, CME, EEX, SGX) | Independent restatement of a route's underlying terms |
| 3 | Broker and market-report route guides (BMTI, FIS, SSY, Clarksons, Braemar, Gibson) | Corroboration only, never a sole source |

Regional figures follow a different discipline, keyed to figure type: USGS for minerals and metals,
USDA FAS PSD and the IGC for agricultural, IEA / EIA / Energy Institute for energy, World Steel for
steel, and company filings for anything corporate.

**Not used, ever:** press aggregators, wikis, SEO content farms, AI-generated summaries, or a
search-result snippet standing in for a document. Where a document could not be opened, the claim is
marked unverified rather than taken from the snippet.

### A practical note on access
`www.balticexchange.com` serves a bot-challenge page to plain HTTP fetchers, so `curl` and simple
fetch tools fail on it. Two things do work, and both were used: PDFs served from the `/content/dam/`
CDN path fetch normally, and the HTML pages read fine in a real browser session. This matters for
anyone reproducing the work — "the Baltic site is blocked" is a tooling artefact, not a paywall.

---

## 2. Route definitions

Baltic route definitions are the intellectual property of Baltic Exchange Information Services Ltd.
Every description in `data/routes.json` is **paraphrased in this project's own words** and capped at
about 40 words. Nothing is reproduced verbatim beyond short factual identifiers that cannot be
paraphrased without becoming wrong — port names, tonnages, route codes, index formulae.

Three distinctions are carried explicitly because collapsing them is how these datasets go wrong:

- **`index_family` vs `basket`.** A route can be published *under* an index family without being a
  constituent of the headline composite. TD33 and TC24 are both in this position. `basket` says
  "constituent" only when the route actually carries a weight.
- **Voyage vs time charter.** Voyage routes name a port pair and a cargo size. Time-charter routes name
  a *delivery and redelivery zone* and no cargo at all. `stem_size_t` is therefore null for every T/C
  route, with `stem_basis` recording that this is deliberate rather than missing.
- **Definitional vs conventional routing.** Where the official definition names a canal, `routing_basis`
  is `definitional`. Where the map draws a canal or cape the definition does not mention — P7 through
  Panama, P8 around the Cape — it is `conventional`, and the UI says so. The distinction matters: a
  reader should not come away believing the Baltic mandates a routing it leaves open.

---

## 3. Geometry

### Waypoint chains, not great circles
Every route is an **ordered chain of named waypoints**, never a straight interpolation between two
ports. Chains are composed from three sources:

- **Places** — ports, terminals and offshore loading points, in `data/waypoints.json`.
- **Chokepoints** — canals, straits and capes, each with a navigable centreline chain rather than a
  single point, so a great circle cannot cut the corner.
- **Ocean corridors** — named tracks in `tools/build-geometry.mjs` (`CAPE_MALACCA`, `MED_EAST`,
  `PANAMA_NASIA` and so on). Corridors exist so that every Cape of Good Hope routing is drawn on the
  same track rather than each route inventing its own.

Chokepoints and corridors have a **canonical direction**, and reversing one is explicit (`cp:gibraltar!`).
This is not cosmetic: an early build had the Gibraltar chain oriented Mediterranean-first, which sent
four routes overland across Spain. Direction is now stated in a comment beside every asymmetric chain.

### Antimeridian
Chains that cross 180° are split into a `MultiLineString`, with the crossing latitude interpolated and
a vertex inserted at exactly ±180. Four routes are split: **P7, S1C_63, TD28, TC10**. The validator
fails any unsplit jump, so this cannot silently regress.

### Canals are land
Natural Earth models no canals. The Suez centreline sits about **62 km inside** the land polygon and
the Panama centreline about **24 km inside** it. A naive land test therefore fails every canal transit.

Rather than loosen the tolerance until real errors slip through, three **permitted transit corridors**
are declared explicitly in `tools/validate-routes.mjs` with tight bounding boxes: Suez, Panama, Kiel.
A sample is exempt only if it falls inside one. At the release settings, 36 samples take that exemption.

### The inland tolerance
A port is on the coast, so a route's approach necessarily grazes land at the sampling resolution. The
validator flags a sample only when it is on land **and** more than **15 km** from the nearest coastline
vertex. At release settings 211 samples fall on land; 36 are canal-exempt and the remaining 175 are
coastal approaches inside the tolerance. **Zero exceed it.**

The tolerance is a command-line parameter, not a hidden constant, and the report always separates
"fell on land" from "crossed land". Distance-to-coast is approximated as distance to the nearest
coastline *vertex*; with the 50 m atlas those sit roughly 10–20 km apart, which is why the tolerance is
not set tighter than that.

### Distances
`distance_nm` is the sum of great-circle distances along this project's own waypoint chain. It is
**computed here, not sourced** — no public source publishes a distance per Baltic route, and the Baltic
does not.

Checked against rough broker reference distances on eighteen routes, the figures land within **±11 %,
most within 5 %**, skewing slightly long because the corridors deviate around land. They are
approximate, they are not used to derive anything else, and they must not be used for freight
calculation. See `open-questions.md` OQ-10 for the measured comparison.

---

## 4. Regions

Twenty-three trade regions: the eighteen originally scoped, plus five added after the linkage tool
showed that eighteen left three routes unreachable from any region and fifteen with an orphaned end.

Route-to-region linkage is **computed**, not hand-listed: `tools/build-region-links.mjs` matches each
route's load and discharge area against ordered patterns. Ordering matters and has bitten once already
— a bare `/lom/` pattern intended for Lomé also matched "Co**lom**bia" and silently routed four
Colombian tanker routes into West Africa. Patterns are now anchored and the tool reports any area that
no region claims.

Three areas still have no dossier: East Africa (TC17's discharge), the Colombo passing point (S15_63's
delivery) and the west coast of South America (TC24's discharge). Each is the far end of a route that
remains reachable from its other end, so none creates an unreachable route.

### Production share vs seaborne trade share
These are **different numbers** and are stored in different fields with their own years and sources.
Australia produces roughly a third of world iron ore but supplies a far larger share of *seaborne* iron
ore trade, because China's domestic production never goes to sea. Where only one of the two could be
sourced, the other is null — it is never derived from the first.

Every figure carries a reference year. Anything with a reference year of 2023 or earlier is flagged
`dated` and shown as such in the UI.

---

## 5. Validation

Two validators, both plain `node`, no build step, no network:

```bash
node tools/validate-routes.mjs     # geometry: land crossings, antimeridian, coordinates
node tools/validate-schema.mjs     # schema, enums, basket arithmetic, source integrity
```

`validate-routes.mjs` accepts `--resolution 110m|50m`, `--step <km>`, `--tolerance <km>` and `--json`.
Release settings are `--resolution 50m --step 25 --tolerance 15`. **Zero land crossings is a release
gate**; the script exits non-zero on any failure.

`validate-schema.mjs` checks required fields and enum values, that every basket's weights sum to exactly
100, that every constituent resolves to an active route and vice versa, that every source id referenced
exists and every source entry has a URL and an access date, and that waypoint references resolve.

The validator was written **before** the geometry, deliberately, so that errors were found rather than
rationalised. It worked: the land-crossing count went 2 285 → 324 → 62 → 0 over three correction passes,
and it caught fourteen waypoints placed on land, including a charter range placed 379 km inside France.

---

## 6. Updating the data

The dataset is a snapshot. To bring it forward:

1. Re-download the Guide from the CDN URL in `docs/sources.md` and check the version stamp on page 1.
2. Read the revision-history table at the front for anything after v8.6 (June 2026).
3. Walk the **circular archive** forward from the last checked number. The archive is the authoritative
   change channel — there is no separate "index change" page, and consultations are circulars too. This
   build was checked against **Circular 51/26, dated 13 August 2026**.
4. Re-run the builders in order, then both validators:

```bash
node tools/build-waypoints.mjs && node tools/build-geometry.mjs && node tools/build-region-links.mjs
```

**Order matters.** The attribute build writes `routes.json` from scratch, so geometry and region links
must be rebuilt after it or they will be lost.

### Known staleness risk
The public circular archive has gaps in its numbering because some circulars are members-only. So
"no circular found" is **not** proof that no change was announced. Two entries in the guide's own
revision history are too vague to act on ("Baltic Exchange Supramax Index changes", v6.7); those remain
open questions rather than being guessed at.

At the time of this build, routes **P9, P10, P11 and P12 do not appear anywhere in v8.6** but do appear
in circulars — P12 is on public trial. The dataset is correct as a picture of the *published indices*
and will not show trial routes.

---

## 7. What this is not

- **Not a source of freight market data.** No rates, no assessments, no index values. Definitions and
  geography only.
- **Not affiliated with, endorsed by, or a product of the Baltic Exchange.**
- **Not usable for freight calculation, settlement or trading.** The distances are approximate and the
  definitions are paraphrases. For authoritative definitions and for the assessments themselves, go to
  the Baltic Exchange.
- **Not a navigational product.** The geometry is schematic. It is validated to not cross land at a
  25 km sampling interval against a 50 m-resolution coastline; that is a cartographic sanity check, not
  a passage plan.
