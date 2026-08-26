# Self-audit

Run against the state of the repository on **2026-08-25**, on the twelve points the brief specifies.
Nothing here is softened. Point 12 is the one that matters most.

---

## 1. Verification depth per route

| | Routes |
|---|---|
| Verified against **two or more independent sources** | **31** / 71 |
| Verified against **one source** (the official guide) | **40** / 71 |
| Unverified | **0** |

The single source, where there is only one, is the Baltic Exchange *Guide to Market Benchmarks* v8.6
(June 2026), Appendix 2 — which **is** the definition, not a report of it. A second source can only
restate it. The 31 double-sourced routes are those where a Baltic circular, an exchange contract
specification (ICE, SGX) or a broker route guide independently states the same figures.

Where a second source was found, it materially changed confidence in three places:
- **BSI multiplier 0.079112625 and the eleven Supramax weights** — had *no* independent source at one
  point in this build. Now corroborated by Baltic **Circular 28/24** (31 Aug 2024, effective 2 Sep
  2024), and separately validated *arithmetically*: applying the eleven weights to a published broker
  route board reproduces the published S11TC of 11,839 exactly, and S11TC − 2,034 reproduces the
  published S10TC of 9,805 exactly.
- **BCI weights and multiplier 0.11026** — corroborated by **Circular 40/25** (24 Dec 2025).
- **BCTI multiplier 4.32344602027436** — corroborated by **Circular 25/26** (12 Apr 2026).

## 2. Routes flagged below high confidence

**0 low, 6 medium, 65 high.**

| Route | Level | Specific reason |
|---|---|---|
| TC24 | medium | The guide gives only "38,000 t US Gulf to West Coast South America". No cargo grade, no load port, no discharge port. Vessel class inferred from lot size. Its lump-sum unit **is** now confirmed, which is why it is no longer `low`. |
| C2 | medium | The `$/mt` at 170,000 t basis is certain; the **date** it replaced the 160,000 long-ton basis is not established. |
| C7 | medium | Load port given only as "Bolivar". Read as Puerto Bolívar, La Guajira, Colombia — plausible but not spelled out in the source. |
| TD25 | medium | The guide's own short and long descriptions disagree (UK-Continent vs ARA range). |
| TD29 | medium | Vessel class inferred from lot size; no Baltic TCE vessel basis published. Discharge is an offshore lightering zone, not a port. |
| TD34 | medium | Baltic circular titles describe this route inconsistently as 270k and as 300k; the guide specifies 270,000 t. |

**Raised to high on 2026-08-25:** TD21, TD28 and TC21, all of which had been held at `medium` purely by
the `$` unit ambiguity. That ambiguity is now resolved — see point 12.7 — so the only thing that had
been holding them down is gone. **No route is now below `medium`.**

## 3. Discrepancies against the reference PNG

**19 routes carry a `map_note`.** Graded in `docs/discrepancies.md`:

- **4 critical** — TD18 and TC16 no longer exist (both shown on the map as active BDTI/BCTI
  constituents); the BCTI basket is five routes not six, with a different multiplier; TC15 is drawn
  with TC6's geography (Skikda→Lavera instead of Skikda→Chiba, an error of roughly half a globe).
- **11 material** — P5TC weights summing to 75 % because P3A_82 (25 %) is missing; P6_82 drawn as a
  closed loop back to Singapore when redelivery is Hong Kong–South Korea; S2_63 labelled South China
  when Shanghai–Dalian is the North China range; C2 cargo size and unit; C7 cargo size; TD21 loading at
  Aruba instead of Mamonal; TD26 at Tuxpan instead of Dos Bocas/Cayo Arcas; TD23 at the Arabian Gulf
  generally instead of Basrah; TD22 priced Worldscale instead of lump sum; the unnamed BDTI constituent
  list; absent index multipliers.
- **The rest are precision** — ranges stated less precisely than the official wording, and routings the
  map asserts as definitional that the definition leaves open.

The map also gets a great deal right, recorded in the same document: the C5TC and S11TC weights are
exactly correct, as are all three tanker TCE baskets and both MR baskets.

## 4. Definitions revised in the last 24 months

**18 routes** carry an effective or revision date on or after 2024-08, and the build uses the current
version of each:

- All **eleven BSI routes** — the BSI63 basket and multiplier took effect 2 Sep 2024 (Circular 28/24).
- **TD32** — live 13 Apr 2026, into the BDTI headline 1 Jul 2026 (Circulars 21/26, 42/26).
- **TD18** — ceased, last reporting 30 Jun 2026 (Circular 31/26).
- **TC16** — ceased, last reporting 10 Apr 2026 (Circular 14/26).
- **TD33** — live 10 Feb 2026 (Circular 08/26). **TD28** — 13 Apr 2026. **TD34** — guide v8.4, May 2026.
- **TC24** — live 29 Sep 2025 (Circular 27/25).

Also within the window but not route-level: the BCI moved to the 182,000 dwt vessel and the C5TC(182)
on 2 Jan 2026, and the BDI's Capesize component changed with it.

## 5. Figures older than three years

**11 of 142** dated figures in the region data are 2023 or earlier. They are flagged **dated** in the
UI automatically, by year comparison, not by hand. No route definition is older than v8.6 (June 2026), re-checked against v8.7 (August 2026).

## 6. Land crossings

**Zero.** 71 routes, 1,566 segments, 30,905 sample points at 25 km intervals against Natural Earth
land-50m. 211 samples fell on land: all were either inside the 15 km coastal tolerance or inside a
declared canal corridor (36 samples). Release gate met.

## 7. Antimeridian defects

**Zero.** Four routes correctly split into MultiLineString at ±180°: **P7, S1C_63, TD28, TC10**.

## 8. Basket weights

**All six sum to exactly 100.** BDI, BCI, BPI, BSI, BDTI, BCTI. Checked arithmetically at data-build
time and again by `tools/validate-schema.mjs`.

## 9. Orphan routes and orphan UI states

- Routes defined in data but unreachable in the UI: **0**. Every route belongs to a family the UI
  exposes, and routes outside a basket are reachable via *Show all published*.
- Routes with no region covering either end: **0** — all 71 have at least one covered end.
- Regions reachable in the UI with no dossier: **0 of 23.** All twenty-three carry commodities,
  terminals and players. The "research in progress" notice the UI can render is now unreachable, which
  is the correct end state — it was a placeholder for an incomplete build, not a permanent feature.

## 10. Numbers without a source entry

**Zero** in `data/routes.json` — every route resolves at least one source ID, checked by the schema
validator. Region figures each carry their own source URL and year inline; a figure without a source is
stored as `null` and listed in that dossier's `unverified` array rather than displayed.

Two categories are **computed, not sourced**, and are labelled as such in the UI:
- `distance_nm` — this project's own great-circle sum along its waypoint chain.
- All coordinates in `waypoints.json`.

One category is **deliberately drawn away from the data**: routes sharing an ocean corridor are
separated into lanes up to about 0.85° (≈50 nm) so they do not hide one another. This is a rendering
offset only — the stored geometry, the distances and both validators use the true chain — and it
tapers to zero at both ends so landfalls and port marks stay exact. Verified: routes sharing a port
converge to the same pixel.

## 11. Accessibility

- **Contrast**: all five route colours pass the 3:1 graphical-object threshold against both the map
  background and the panel background (lowest: dirty tankers at 4.92 and 4.59). All three text inks
  pass 4.5:1 (lowest: faint ink at 4.89 and 4.56).
- **Colour-blindness**: pairwise ΔE (CIE76) between route colours — deuteranopia worst pair 21.4,
  protanopia 15.6, both above the 15 threshold. **Tritanopia worst pair is 6.1** (Capesize vs Panamax),
  below threshold. Mitigated because the interface draws exactly one family at a time, so two route
  colours are never on the map together; in the legend and family buttons, where all five do appear,
  each swatch carries a text label. This is a mitigation, not a fix, and is stated as such.
- **Keyboard**: route lines are `role="button"` with `tabindex="0"` and a full `aria-label`. The region
  dossier uses a proper ARIA tablist with roving tabindex and Arrow/Home/End handling. Focus is visible
  (2 px outline).
- **Not yet done**: a full screen-reader pass, and a check of reduced-motion preference.

## 12. Things I am quietly unsure about

The uncomfortable list. Nothing here is flagged elsewhere.

1. **P4_82: I followed the document against the reference map, and I am not certain the document is
   right.** The guide's long description says redelivery **Skaw–Gibraltar**; the map says
   **Skaw–Passero**. These are not synonyms — Skaw–Passero includes the whole Mediterranean as far as
   Sicily, Skaw–Gibraltar stops at the Strait. An independent broker guide sided with the long
   description, which is why it is now marked high confidence. But if a working Panamax broker tells
   you P4 redelivers Skaw–Passero, they are describing the market, and the guide's long description may
   simply be stale wording. Same structural doubt, smaller stakes, on P2A_82 and TD25.

2. **The multipliers were transcribed from PDF text extraction, not read off a rendered page.**
   8.415737054, 4.32344602027436, 0.079112625, 0.11026, 0.111111. Three of these are now independently
   confirmed by circulars, which removes most of the risk. **0.111111 (BPI) is not**, and neither is
   the BDI's 0.10. A digit-level error in an embedded-text extraction is unlikely but not impossible.

3. ~~I never confirmed that v8.6 is the newest edition.~~ **Checked 2026-08-25, and my inference was
   wrong.** I had assumed the Baltic overwrites one canonical `GMB.pdf`. It does not — it **versions the
   guide by filename**. The Documentation page now links to `GMB v8.7    .pdf` (1,431,129 bytes,
   verified HTTP 200), so **v8.7, August 2026, is current and the v8.6 I built from is superseded**.
   The v8.6 URL never became v8.7; it simply went stale in place, which is exactly the failure mode I
   had reasoned my way out of.

   **What v8.7 changes: nothing that touches this dataset.** Its version history carries a single line,
   "Addition of TD34-TCE in BDTI" — a Timecharter Equivalent index, not a composite constituent. The
   BDTI's eleven voyage routes and the BCTI's five are unchanged, and the BCTI formula was re-read in
   v8.7 as character-for-character identical. Every figure here survives into the current edition.
   `data/meta.json` records both the version built from and the version checked against.

   Two related traps found in the same check, worth carrying into any future update:
   - The `/content/dam/` CDN, which served `GMB.pdf` to plain `curl` on 18 August, now refuses it. The
     guide is reachable only by a same-origin request from a loaded page.
   - Baltic Circular 14/26 has a malformed slug (`circular----14-26--…`, from a stray colon in its own
     title) which keeps it out of the Baltic's Circulars index and out of search results. Anyone
     verifying the TC16 cessation by searching will wrongly conclude the circular does not exist. It is
     reachable only by walking the Previous/Next chain from Circular 12/26.

4. **The Baltic circular archive has gaps.** Numbers are missing from the public list because some
   circulars are members-only. So "no circular found" never proves "no change announced" — and I used
   that reasoning to conclude that nothing after v8.6 changes a basket. It is the best available
   evidence, not proof.

5. **The S6TC removal has no announcement.** The guide's v8.5 row says S6TC was removed from the BSI as
   discontinued. No circular corroborates it. I could not give it an effective date and did not invent
   one.

6. **Region dossiers are still the weakest part of this build, even now that all 23 are complete.**
   Several report *national* figures where regional data simply does not exist — Australian iron ore
   production is a national USGS figure, not a Western Australia figure, and the dossier says so. That
   honesty is correct, but it means some "regional" shares are really country shares wearing a regional
   label. The `note` field carries the numerator and denominator every time, so a reader can check; a
   careless reader could still misread it. **142 figures now carry a reference year and 11 are 2023 or
   earlier**, flagged `dated` in the UI. I have not re-verified the earliest dossiers (Caribbean and
   Guyana, written first) against the stricter prompt the later ones used, so they may be thinner.

7. ~~The `$` pricing unit on TD21, TD22, TD28, TC21 and TC24 is my reading, not the guide's words.~~
   **Tested 2026-08-25 and the reading holds.** `$` is a deliberate unit code meaning US$ lump sum,
   proved structurally — every clean route has a `$`-suffixed twin that occupies `$/mt`, so the bare
   `$` on the base code cannot mean per tonne — and empirically, since the Baltic's weekly round-ups
   quote these routes in millions of dollars for the stated cargo. TD21, TD28 and TC21 are raised to
   high confidence; TC24 to medium, held down by its missing cargo grade and ports rather than its unit.

   **But the same check caught an error in my own documentation.** `open-questions.md` had asserted
   that TC15 *and TC20* both carry explicit lump-sum wording. Re-read against the local v8.6 copy: only
   TC15 does. TC20 has no such sentence. The conclusion was right; the evidence I cited for it was not,
   and that is the more dangerous kind of mistake because it reads as better-sourced than it was.

8. **Distances have never been checked against a real distance table.** I state they run short of
   published tables; I have not measured by how much on more than a couple of routes. The claim of
   "roughly 2–5 % on ocean legs" in the methodology is an estimate, not a measurement.

9. **The screenshot in the README does not exist.** The browser pane could not composite frames in this
   environment, so no capture was possible. The README carries a visible placeholder rather than a
   broken image reference pretending otherwise.

10. ~~Nothing has been deployed or seen on a real GitHub Pages URL.~~ **Resolved 2026-08-20.**
    Deployed to <https://nathancouturier.github.io/baltic-freight-routes/> and verified there, not
    just reasoned about: index and all critical assets return 200 at the `/baltic-freight-routes/`
    subpath (`src/`, `data/`, `vendor/`, `.nojekyll`), the console is clean, and the full
    definition-of-done path was walked live — empty landing with zero routes drawn, Capesize drawing
    five constituents in blue, C5 selected with the others dimmed and an accurate dossier, then the
    Western Australia region with its five tabs. What remains unverified is behaviour on browsers
    other than the one used, and on a real mobile device rather than a resized viewport.
