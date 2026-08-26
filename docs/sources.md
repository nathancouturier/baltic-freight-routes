# Sources

Every source used, with access date and what it was used for. A source is listed here **only if it was
actually retrieved** in this project — not if it merely appeared in a search result.

Access dates are ISO. All retrievals to date: **2026-08-17** and **2026-08-18**.

---

## Tier 1 — Baltic Exchange primary

### S1. Guide to Market Benchmarks, version 8.6, June 2026
- **URL:** <https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf>
- **Accessed:** 2026-08-18
- **Server metadata at retrieval:** `HTTP 200`, `Content-Type: application/pdf`,
  `Content-Length: 1434012`, `Last-Modified: Wed, 01 Jul 2026 16:54:38 GMT`
- **Local copy:** `docs/sources/GMB-v8.6.pdf` — **git-ignored**. The guide is Baltic Exchange
  copyright; it is kept locally for verification and deliberately not redistributed through this
  repository.
- **Pages used:**
  - p. 5–9 — document revision history (source for `route-changelog.md`)
  - p. 76 — Baltic Exchange Headline Index: the composite formula and multiplier for BDI, BCI, BPI,
    BSI, BHSI, BDTI, BCTI, BLPG, BLNG
  - p. 77–79 — Capesize routes and the BCI 182 index family
  - p. 79–80 — Panamax routes, P5TC, derived Panamax 74 values
  - p. 81–82 — Supramax routes, S11TC, S3TC_63 (BES Asia)
  - p. 82–84 — Handysize routes, HS7TC, HSATC, HSPTC
  - p. 84–89 — Dirty tanker routes, TCE routes, Baltic standard tanker vessels
  - p. 89–94 — Clean tanker routes, TCE routes, Baltic standard clean vessels
  - p. 95–96 — LPG and LNG (out of scope, recorded for completeness)
  - p. 97+ — Appendix 3, TCE calculation methodology
- **Used for:** essentially every route definition, cargo size, pricing unit, delivery and redelivery
  range, reference vessel specification, basket constituent list, basket weight and index multiplier in
  `data/routes.json`.
- **Note on retrieval method:** the PDF's own server returns it directly to `curl`. An initial attempt
  to read it through a URL-to-text proxy truncated at roughly page 40, well short of Appendix 2 — the
  route specifications begin at page 75. Anything sourced from a truncated read of this document should
  be treated with suspicion; all route data here comes from the complete local PDF, parsed with `pypdf`.

### S2. Baltic Exchange route and index web pages
- **URL:** <https://www.balticexchange.com/en/data-services/routes.html>
- **Accessed:** 2026-08-18
- **Result: NOT RETRIEVED.** The endpoint returned a bot-challenge interstitial ("Challenge
  Validation") with no content. **No data in this project comes from this page.** Recorded so that its
  absence is visible rather than implied.

---

## Tier 2 — Independent corroboration

Required by the brief: every route cross-checked against at least two independent sources where
possible. **This tier is in progress at the time of writing.** Research is running against public
freight-derivative contract specifications, which restate Baltic underlyings precisely and are public:

- ICE — Baltic freight futures contract specifications
- EEX — dry and tanker freight futures
- SGX — forward freight agreements
- CME — freight futures
- Broker route material: FIS, SSY, Clarksons, Braemar, Gibson, Fearnleys

Until it completes, routes carry **one** verified source (S1) and their `confidence` reflects that.
`self-audit.md` reports the exact split of two-source / one-source / unverified. Sources found will be
appended here with their access dates before Gate 1 closes.

---

## Documents supplied by the project owner, and what each is actually worth

Assessed 2026-08-26. Recorded here including the ones that turned out **not** to help, because a source
list that only shows the useful ones is a misleading source list.

### S18. Baltic Exchange — Benchmark Statement, Dirty Tanker Index Family
- **Tier 1** (Baltic Exchange Information Services Ltd), 6 pages.
- **Does NOT corroborate any route.** It is a UK Benchmark Regulation compliance document: governance,
  administrator role, review cadence, ESG disclosure under Delegated Regulations 2018/1643 and
  2020/1816. It names **no TD route, no weighting and no multiplier**, and states it "should be read in
  conjunction with the Guide to Market Benchmarks".
- **What it does support:** the attribution language used throughout this project — that BEISL is the
  benchmark administrator and the BDTI is a regulated benchmark family. Nothing numeric.

### S19. S&P Global Platts — Specifications Guide: Global Freight, July 2026
- **Tier 3**, 92 pages.
- **Does NOT restate Baltic route definitions.** It contains **no TD or TC route codes at all**; Platts
  assesses its own freight routes under its own naming. It mentions "Baltic" 40 times, in the sense of
  the Baltic Sea trading region and of Baltic-referenced settlement, not as a route dictionary.
- **What it does support:** independent confirmation that Ras Tanura (27 mentions), Jubail (19),
  Basrah (15), Skikda (7), Dos Bocas (7) and Bonny are genuine trading locations for the trades this
  project attributes to them. That corroborates *geography*, not *route definitions*, and it is **not**
  counted toward any route's source total. Counting it would be source-padding.

### S20. USGS Mineral Commodity Summaries 2026 — Potash
- **Tier 1** for minerals, 2 pages.
- **Not currently used.** Potash does not appear in any of the 23 regional dossiers. It would be the
  right source if a fertiliser trade were added — the Baltic, Black Sea and NW Europe dossiers would be
  the natural homes for it.

### S21. Port facts sheets (2025 Facts & Figures; December 2025 monthly throughput)
- **Tier 2** (port authority's own statistics), 2 and 3 pages.
- **Not used.** Both are container-focused throughput sheets. This project's terminal figures are dry
  bulk and liquid bulk, so TEU counts do not bear on any figure carried here.

---

## Tier 3 — Geospatial

### S3. Natural Earth
- **URL:** <https://www.naturalearthdata.com/>
- **Licence:** public domain
- **Planned use:** 110m land polygons for the world view and the land-crossing validator; 50m for the
  insets; ports and populated places as the coordinate source for named load and discharge points.
- **Status:** not yet vendored. Will be pinned by release and recorded here with version and file
  checksums.

Coordinates for canal and strait centrelines are placed by this project in navigable water and
validated by `tools/validate-routes.mjs`. They are not sourced from a nautical chart and are approximate
— see `open-questions.md` OQ-12.

---

## What is deliberately not a source

- **No figure in this project comes from a press aggregator, a wiki, an SEO content farm, or an
  AI-generated summary.**
- Search-result snippets were used to *find* documents, never to source a claim. Where a document could
  not be opened, the claim is marked unverified rather than taken from the snippet.
- Secondary shipbroking education material is used only to corroborate a Tier 1 or Tier 2 claim, never
  as a sole source.

---

## Attribution

Baltic route definitions, index compositions, weightings and multipliers are the intellectual property
of the Baltic Exchange Information Services Ltd. Everything in this project is **paraphrased** — no
definition is reproduced verbatim — and every route links back to the Baltic Exchange.

This project is not affiliated with, endorsed by, or a product of the Baltic Exchange. It is not a
source of freight market data and must not be used for freight calculation, settlement or trading. For
authoritative definitions and for the assessments themselves, go to
<https://www.balticexchange.com/>.
