# Discrepancies — reference map vs official Baltic definitions

Comparison of `baltic-routes-carte-unique-selection.png` (the project owner's reference map) against the
**Baltic Exchange Guide to Market Benchmarks, version 8.6, June 2026, Appendix 2 "Index Specifications"**.

Where the two disagree, **the official definition wins** and the map should be corrected.

- Source: Baltic Exchange, *Guide to Market Benchmarks* v8.6 (June 2026). Retrieved 2026-08-18 from
  <https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf>
  (`Last-Modified: 2026-07-01`, 1 434 012 bytes, 121 pages).
- Route definitions are Baltic Exchange intellectual property. Everything below is **paraphrased**;
  nothing is reproduced verbatim beyond short factual identifiers (port names, tonnages, codes).

**Severity key**

| Level | Meaning |
|---|---|
| **A — critical** | The map shows a route or basket that no longer exists, or draws the wrong geography. Would be spotted immediately by a professional. |
| **B — material** | A wrong number, wrong endpoint or wrong weighting. Changes the meaning. |
| **C — precision** | The map is directionally right but less precise than the official wording, or over-specifies something the definition leaves open. |

---

## A — Critical

### A1. TD18 no longer exists, and is not a BDTI constituent
The map draws **TD18** (Baltic → UK-Continent, 30 kt) and labels it *"constituant BDTI"*.

In v8.6, **TD18 does not appear anywhere in Appendix 2**. Its only occurrence in the whole 121-page
document is in the revision-history table: *v8.6, June 2026 — TD18 removed, TD32 added to BDTI
composition*. A route absent from the index specifications is no longer a published route.

**Correction:** remove TD18. Replace it with **TD32** — 30 000 mt fuel oil, cross NW Europe,
Gothenburg/Fredericia range to Rotterdam, Worldscale, max age 20 years. TD32 occupies the same market
niche (30 kt NW-Europe dirty) which is presumably why it replaced TD18.

### A2. TC16 no longer exists, and is not a BCTI constituent
The map draws **TC16** (ARA → Lomé offshore, 60 kt) and labels it *"constituant BCTI"*.

Same situation: **TC16 is absent from Appendix 2**, appearing only in the revision history —
*v8.3, April 2026 — TC16 variants removed*.

**Correction:** remove TC16 from the map and from the BCTI basket.

### A3. The BCTI basket has five constituents, not six, and the multiplier has changed
Map: BCTI = simple average of **TC1, TC2_37, TC5, TC6, TC16, TC23**, multiplier **4.540991088**.

Official v8.6:

```
BCTI = RoundedSum(TC1×0.2, TC2_37×0.2, TC5×0.2, TC6×0.2, TC23×0.2) × 4.32344602027436
```

Five routes at 20 % each. **TC16 is not in it**, and the multiplier is **4.32344602027436**, not
4.540991088. The change is dated by the revision history to v8.3 (April 2026), *"BCTI weighting changed"*.

**Correction:** five constituents, 20 % each, multiplier 4.32344602027436.

### A4. TC15 is drawn as a Mediterranean short-haul; it is a Mediterranean → Far East long-haul
Map: **TC15 — Skikda → Lavera, 80 kt naphtha, US$ lump sum**.

Official: **TC15 — 80 000 mt naphtha, Mediterranean to Far East, Skikda to _Chiba_**, reported on a US$
lump-sum basis.

Skikda → Lavera is **TC6** (30 kt CPP/UNL). The map has given TC15 TC6's geography. This is the single
largest geometric error on the map: the drawn line is a few hundred nautical miles inside the western
Mediterranean, whereas the actual route runs Skikda → Suez → Indian Ocean → Japan, roughly 8 500 nm.
The published TC15 TCE confirms the long-haul reading: it is defined as a round voyage **via the Suez
Canal**, delivery Chiba, loading Skikda, basis an LR2.

**Correction:** redraw TC15 from Skikda to Chiba via Suez, Bab el-Mandeb, Malacca/Singapore.

---

## B — Material

### B1. P5TC weights do not sum to 100 on the map — P3A_82 is missing
Map: *"P5TC / BPI : P1A 25 % · P2A 10 % · P4 10 % · P6 30 %"* — that totals **75 %**.

Official: `BPI = RoundedSum(P1A_82×0.25, P2A_82×0.1, P3A_82×0.25, P4_82×0.10, P6_82×0.30) × 0.111111`

The omitted constituent is **P3A_82 at 25 %**. The four weights the map does list are each correct.

### B2. P6_82 redelivery is Hong Kong–South Korea, not Singapore
Map: *"Livraison Singapour → voyage via Atlantique → restitution Singapour"* — drawn as a round trip
returning to Singapore.

Official: delivery Singapore, loading 30–35 days from index date, for a **90–105 day trip, redelivery
Hong Kong–South Korea including Taiwan**.

It is not a round voyage back to Singapore. The redelivery zone is North Asia. The map's closed loop is
wrong; the route should terminate in the Hong Kong–South Korea range.

### B3. S2_63 delivers in **North** China, not South China
Map: *"Chine du Sud (Shanghai–Dalian)"*.

Official: delivery **North China (Shanghai–Dalian range)**, Australian or transpacific round voyage,
redelivery North China (Shanghai–Dalian range).

Shanghai–Dalian *is* the North China range. The label contradicts its own parenthesis. Note the map uses
"Chine du Sud" correctly elsewhere (S8_63, S10_63, P5_82) where the official range is Fuzhou–Fangcheng.

### B4. C2 — wrong cargo size and wrong pricing unit
Map: **160 000 long tons**, priced **US$/long ton**.
Official: **170 000 mt** iron ore, priced **$/mt**.

The long-ton basis is genuine Baltic history — C2 was quoted that way for years — but v8.6 lists C2 in
`$/mt` at 170 000 mt. The map is showing a superseded basis. *(Flagged for independent corroboration of
the change date — see open-questions.md OQ-3.)*

### B5. C7 — wrong cargo size
Map: **150 000 / 160 000 t** coal. Official: **160 000 mt** coal. The 150 000 t figure is not in the
current definition.

### B6. TD21 loads at Mamonal, Colombia — not Aruba
Map: *"TD21 Caraïbes (Aruba) → US Gulf, 50 kt"*, with the Caribbean node placed at Aruba.

Official: **50 000 mt fuel oil, Caribbean to US Gulf, Mamonal to Houston**. Mamonal is the industrial
port zone of Cartagena, Colombia — roughly 400 nm south-west of Aruba, on the South American mainland.
The discharge end is specifically **Houston**, not the US Gulf generally.

Its TCE is defined on a **Panamax tanker (PANA75, 75 000 dwt)** basis, which is a useful vessel-class
signal the map does not carry.

### B7. TD26 loads at Dos Bocas or Cayo Arcas — not Tuxpan
Map: *"Côte est du Mexique (Tuxpan)"*.
Official: **East Coast Mexico to US Gulf, Dos Bocas or Cayo Arcas to Houston**.

Tuxpan is an import terminal on the Veracruz coast; Dos Bocas (Tabasco) and Cayo Arcas (an offshore
loading buoy complex in the Bay of Campeche) are the crude *export* points. Wrong node entirely.

### B8. TD23 loads at Basrah — not the Arabian Gulf generally
Map: *"Golfe Arabo-Persique → Méditerranée, 140 kt"*, drawn from the Ras Tanura area.
Official: **140 000 mt, Middle East Gulf to Mediterranean, Basrah to Lavera**.

Basrah (Iraq, at the head of the Gulf) is roughly 400 nm north-west of Ras Tanura. The TD23 TCE is
explicitly defined as a round voyage **via the Suez Canal**, which the map does not show.

### B9. TD22 is priced in US$ lump sum, not Worldscale
Map: *"TD22 US Gulf → Chine, 270 kt · Worldscale"*.
Official: the unit column for **TD22 is `$`** (a separate `TD22$` route carries the `$/mt` quotation).
Load point is the **Galveston offshore lightering area**, not "US Gulf" generically.

### B10. The BDTI constituent list is not what the map implies
The map correctly says the BDTI is 11 equally-weighted routes, but does not name them, and by drawing
TD22/TD23/TD25/TD26/TD27/TD33 as prominently as the rest it implies they are constituents. They are not.

Official BDTI (v8.6), each at 1/11 = 0.0909090909, multiplier **8.415737054**:

> TD2 · TD3C · TD6 · TD7 · TD8 · TD9 · TD14 · TD15 · TD19 · TD20 · **TD32**

Everything else in the TD series is published **outside** the index.

### B11. Index multipliers are absent from the map
The map says "panier pondéré puis multiplicateur" without giving values. For completeness:

| Index | Multiplier |
|---|---|
| BDI | 0.10 (on C5TC 40 % / P5TC 30 % / S11TC 30 %) |
| BCI | 0.11026 |
| BPI | 0.111111 |
| BSI | 0.079112625 |
| BHSI | 0.055556 |
| BDTI | 8.415737054 |
| BCTI | 4.32344602027436 |

Note the BDI is **Capesize + Panamax + Supramax only** — the Handysize index is *not* a BDI component.

---

## C — Precision and over-specification

### C1. Routings the map asserts but the official definition does not
The map draws several routes with a mandated canal or cape. In each case the official definition is
silent on routing — the routing is market convention and vessel physics, not part of the benchmark.

| Route | Map asserts | Official definition says |
|---|---|---|
| P7 | *via canal de Panama* | Mississippi river to Qingdao, min 13 m arrival draft. No routing named. |
| P8 | *Cap de Bonne-Espérance* | Santos to Qingdao, min 13 m arrival draft. No routing named. |
| S1C_63 | *via canal de Panama* | Delivery South West Pass, redelivery north China–South Japan. No routing named. |
| TD22 | *Cap de Bonne-Espérance* | Galveston offshore lightering area to Ningbo. No routing named. |
| C10_182 | *rotation Chine–Australie-Occidentale–Chine* | Delivery Qingdao, redelivery China–Japan range, 35–45 days. Australia is not named. |

This is not "the map is wrong" so much as "the map states as definition what is actually convention".
**The app will draw the conventional routing** — it is the physically correct one, and a blank line
between two ports would be useless — **but the route drawer will label it as inferred routing, not
definitional**, and give the physical reason (see `methodology.md`).

Conversely the map *omits* two routings the definition **does** name:
- **TD23-TCE** — round voyage *via Suez Canal*, loading Basrah.
- **TC15-TCE** — round voyage *via Suez Canal*, loading Skikda, delivery Chiba.

### C2. Delivery/redelivery ranges stated less precisely than the official wording

| Route | Map | Official |
|---|---|---|
| P2A_82 | redelivery Taiwan–Japan | redelivery Hong Kong–South Korea range **including Taiwan** † |
| P3A_82 | Hong Kong–South Korea | Hong Kong–South Korea **including Taiwan** |
| P4_82 | redelivery Skaw–Passero | redelivery **Skaw–Gibraltar** range † |
| P7 | US Gulf | **Mississippi river** |
| S3_63 | West Africa | West Africa (**Dakar–Douala** range) |
| S5_63, S9_63 | West Africa | West Africa (**Dakar–Douala** range) |
| S8_63, S10_63 | South China | South China (**Fuzhou–Fangcheng** range including Taiwan) |
| S1C_63 | China North–Japan South | north China–South Japan (**Shanghai–Tokyo bay** range) |
| S8_63 | East Coast India | East Coast India (**Chennai–Paradip** range) |
| TD25 | UK-Continent | **Amsterdam–Rotterdam–Antwerp** range (Houston to Rotterdam) † |
| TC14 | UK-Continent | Houston to **Amsterdam** |
| TD20 | Bonny Offshore | **offshore terminal** Bonny to Rotterdam |
| C16_182 | via Australie / Indonésie / Amériques | via Australia **or Indonesia or US west coast or South Africa or Brazil** |

† These three are cases where the official guide's own **short** description and **long** description
disagree with each other. The map has followed the short description. See `open-questions.md` OQ-1.

### C3. Cargo descriptions the map omits
- **P7 / P8** — the cargo is **HSS** (heavy grain, soya, sorghum), not "céréales" generically.
- **TD8** — crude and/or DPP, heat 135 °F.
- **S8_63 / S10_63** — cargo basis coal (the map does note "base charbon" for S10_63 but not S8_63).
- **S15_63** — the map is right to show no cargo: *"cargo coal"* was removed from the S15_63 definition
  in v6.8 (November 2024).
- **C3, C5, C7, C17, C2** — all specify *10 % more or less in owner's option*, free in and out.

### C4. Routes published by the Baltic that the map does not show
Not errors — the map is explicitly a selection — but listed so the omission is a decision rather than an
oversight.

**Dirty:** TD28 (Vancouver → Ningbo, 80 kt), TD29 (Vancouver → Pacific Area Lightering, 80 kt),
TD34 (Mina Al Fahal → Ningbo, 270 kt).

**Clean:** TC7 (Singapore → Sydney, 35 kt), TC8 (Jubail → Rotterdam, 65 kt), TC10 (Yeosu → Los Angeles,
40 kt), TC11 (Yeosu → Singapore, 40 kt), TC12 (Sikka → Chiba, 35 kt naphtha), TC17 (Jubail → Dar es
Salaam, 35 kt), TC18 (Houston → Santos, 38 kt), TC19 (Amsterdam → Lagos, 37 kt), TC21 (Houston → Pozos
Colorados, 38 kt), TC22 (Yeosu → Botany Bay, 35 kt), TC24 (US Gulf → West Coast South America, 38 kt).

TC11 and TC12 matter specifically: the map's own **MR Pacific Basket** footnote is built from
TC11-TCE and TC12-TCE, but the map never defines those two routes.

**Dry:** the entire **Baltic Handysize Index** — HS1_38 … HS7_38, reference vessel BHSI38 (38 200 dwt),
plus the HSATC (Atlantic) and HSPTC (Pacific) sub-averages added in v8.3, April 2026.

**Sub-index:** S3TC_63, the *Baltic Supramax Asia* index (BES Asia) = S2_63 × 0.42 + S8_63 × 0.29 +
S10_63 × 0.29.

### C5. Derived routes the map does not show
Several published values are arithmetic derivations rather than assessed routes, which is worth knowing
before treating them as independent data points:

| Code | Derivation |
|---|---|
| C5TC(180) | C5TC(182) − 3 503 |
| P4TC | P5TC − 1 336 |
| P1A_03 / P2A_03 / P3A_03 | P1A_82 − 1 284 / P2A_82 − 1 489 / P3A_82 − 1 302 |
| S10TC | S11TC − 2 034 |
| HS6TC | HS7TC − 1 966 |

---

## Things the map gets right

Worth recording, because it is most of the map:

- **C5TC weights** — C8 15 %, C9 12.5 %, C10 35 %, C14 25 %, C16 12.5 %. Exactly correct.
- **S11TC weights** — all eleven, exactly correct, and they sum to 100.
- **Reference vessels** — 182 000 DWT Capesize, 82 500 DWT Panamax, 63 500 DWT Supramax. All correct.
- **BDTI structure** — 11 routes, equal weight. Correct in structure (wrong in one constituent).
- **VLCC TCE** = TD3C, TD15, TD22. **Suezmax TCE** = TD6, TD20. **Aframax TCE** = TD7, TD8, TD14, TD19,
  TD25, TD26. All three exactly correct.
- **MR Atlantic Basket** = TC2_37 TCE + TC14 TCE. **MR Pacific Basket** = TC11 TCE + TC12 TCE. Correct.
- **C8_182, C9_182, C14_182** — delivery and redelivery ranges correct, including the "ARA range or
  passing Passero" subtlety on C9_182.
- **C17 published outside the BCI basket** — correct.
- **TC20 and TC15 published outside the BCTI basket, on a lump-sum basis** — correct.
- **P7 and P8 quoted in $/mt and outside the T/C basket** — correct.
- **TD15** — Serpentina FPSO *and* Bonny Offshore Terminal as a combined load area, 260 kt. Correct, and
  a genuinely obscure detail to have got right.
- The distinction the map draws between **voyage routes (port pairs)** and **T/C routes (delivery and
  redelivery zones, not ports)** is exactly the right conceptual frame, and is preserved in the app.
