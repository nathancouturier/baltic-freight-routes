# Independent cross-check — dry bulk route definitions

**Status: IN PROGRESS (2nd pass)** — updated as sources accumulate
**Access date for all sources: 2026-08-18**
**Subject under test: table derived from Baltic Guide to Market Benchmarks v8.6 (June 2026), Appendix 2**

## Method and honesty rules applied

Each figure in the claim table is checked against a source I actually opened. Search-result
summaries are NOT accepted as sources. Where I could not open a page, the item is marked
**UNVERIFIED** and the failure is recorded below rather than papered over.

A recurring hazard in this subject: most public route tables on the open web are **stale
vintages**. The Baltic re-specified Capesize (180,000 → 182,000 dwt, effective 2 Jan 2026),
Panamax (74,000 → 82,500 dwt) and Supramax (58,328 → 63,500 dwt) at different times. A public
table that disagrees with the claim table is usually an older vintage, not a contradiction. I
have tried to date every source and say so.

### Sources that refused access (recorded so the gap is visible)
- `api2.sgx.com/.../SGX Freight Voyage Contract Spcifications.pdf` — HTTP 403
- `balticexchange.com/.../GMB.pdf` (public Guide, v8.4 May 2026) — HTTP 403
- `balticexchange.com/en/data-services/Circulars/.../circular-40-25-...` — bot challenge page
- `balticexchange.com/en/news-and-events/.../transfer-of-Panamax-FFAs1.html` — bot challenge page
- `balticexchange.com/en/data-services/market-information0/indices.html` — bot challenge page
- `balticexchange.com/.../Baltic Cape Index Consultation 2020 final.pdf` — HTTP 403
- `eex.com/.../EEX_Contract_Specifications_for_Trade_Registration_045a...pdf` — HTTP 404
- `grokipedia.com/page/Baltic_Dry_Index` — HTTP 403

Note: the Baltic Exchange's own website is consistently behind a bot challenge for this tool.
That is a material limitation — the primary public source could not be opened directly, so the
Baltic circulars cited below reach me only via third-party restatement and are flagged as such.

---

## A. CONFIRMED against independent sources

### A1. BDI weights 40 / 30 / 30 and multiplier 0.10 — CONFIRMED (two sources)
Wikipedia's BDI article, citing the Baltic Exchange's January 2018 consultation outcome, states
the index was "re-weighted to the following ratios of timecharter assessments: 40% Capesize,
30% Panamax and 30% Supramax", effective 1 March 2018, with a 0.1 multiplier applied.
Source: https://en.wikipedia.org/wiki/Baltic_Dry_Index

Independently, Shipfinex states "The three subindices are combined using fixed weightings
(40% Capesize, 30% Panamax, 30% Supramax) to produce BDI."
Source: https://www.shipfinex.com/blog/baltic-dry-index

**BHSI exclusion — CONFIRMED.** Wikipedia: from 1 March 2018 the index "will no longer include
the Handysize timecharter average". BMTI states "Since 2018 the Handysize class with its own
seven standard routes is no longer included in the calculation of the BDI but still reported
apart."
Source: https://www.bmti-report.com/how-the-bdi-works/

Important nuance the claim table gets right and the loose public sources get wrong: the weights
apply to the **timecharter averages** (C5TC, P5TC, S11TC), not to the published sub-indices
(BCI, BPI, BSI). See diff D1 below.

### A2. BPI route weights — CONFIRMED, including P3A_82 = 25%
An independent route guide gives the BPI as five weighted routes: P1A_82 25%, P2A_82 10%,
**P3A_82 25%**, P4_82 10%, P6_82 30%. This matches the claim table exactly on every weight,
and specifically confirms the queried figure P3A_82 = 25%.
Source: https://www.bmti-report.com/baltic-panamax-index-bpi/

### A3. BPI82 reference vessel — CONFIRMED exactly
Same source: "82,500mt dwt on 14.43m ssw draft", "LOA 229m, beam 32.25m", grain capacity
97,000 cbm, maximum 12 years old. Every figure in the claim table's BPI82 line matches
(82,500 dwt / 14.43m SSW / LOA 229m / beam 32.25m).
Source: https://www.bmti-report.com/baltic-panamax-index-bpi/

### A4. P2A_82 and P4_82 — the LONG description is operative
The claim table flags an internal conflict in the official guide between a short description
("trip to Taiwan-Japan" / "trip to Skaw-Passero") and a long description. The independent guide
sides with the **long** description:
- P2A_82: delivery Skaw-Gibraltar, 65–80 day trip, "redelivery Hong Kong-South Korea range
  including Taiwan."
- P4_82: "Delivery Hong Kong-South Korea range including Taiwan", 55–70 day trip, "redelivery
  Skaw-Gibraltar range."

So the operative redelivery ranges are Hong Kong–South Korea incl. Taiwan (P2A) and
Skaw–Gibraltar (P4). The short forms "Taiwan-Japan" and "Skaw-Passero" are legacy shorthand and
are **narrower than** the operative ranges — Skaw-Passero is a Mediterranean-inclusive range
while Skaw-Gibraltar is not, so these are not interchangeable labels. Use the long form.
Source: https://www.bmti-report.com/baltic-panamax-index-bpi/

### A5. P6_82 redelivery — CONFIRMED as Hong Kong–South Korea incl. Taiwan, NOT Singapore
Independent guide: P6_82 is a 90–105 day trip via the Atlantic, "Delivery Singapore" with
"redelivery Hong Kong-South Korea range including Taiwan."

This confirms the claim table and **refutes** any reading of P6 as "redelivery Singapore".
Singapore is the **delivery** point, not the redelivery point. This is a very easy error to
make and it is worth stating explicitly in any downstream product.
Source: https://www.bmti-report.com/baltic-panamax-index-bpi/

### A6. P7 and P8 are outside the index — CONFIRMED
The independent guide lists P7 and P8 as routes that do **not** contribute to the BPI.
Source: https://www.bmti-report.com/baltic-panamax-index-bpi/

Corroborating structural evidence: P7 and P8 are voyage routes quoted in $/mt of grain, whereas
P5TC is by construction an average of **timecharter** routes quoted in $/day. A $/mt voyage rate
cannot enter a $/day timecharter average, so P7 and P8 could not be in the P5TC basket. The
five P5TC constituents are exactly the five weighted BPI routes (P1A, P2A, P3A, P4, P6).
**P5_82 status: see U2 below — not yet independently verified.**

### A7. P5TC replaced P4TC — dates CONFIRMED
"SGX and EEX successfully completed the transfer of all open interest in the Baltic Panamax 4TC
(P4TC) index to the Panamax 5TC (P5TC) index on 16 January 2026", with final P4TC publication
30 January 2026. This is the change that made P6_82 a full index constituent and is why older
public material describes Panamax as a **four**-route average.
Source: https://www.indexbox.io/blog/baltic-exchange-completes-panamax-index-transition-begins-capesize-update/

### A8. BCI182 vessel adoption date — CONFIRMED
"the Baltic formally adopted the 182,000 dwt Capesize (BCI182) as the standard Baltic Capesize
vessel, replacing the legacy 180,000 dwt specification" on **2 January 2026**; the derived
C5TC(180) ceases publication 24 December 2026.
Source: https://www.indexbox.io/blog/baltic-exchange-completes-panamax-index-transition-begins-capesize-update/

This dates the whole BCI182 re-specification, and is the anchor for the C2 question (see U3).

### A9. C7 is still actively assessed and traded — CONFIRMED
SGX lists a cleared freight futures contract on Capesize route **C7** (alongside C3 and C5),
quoted over four calendar years, contract size 1,000 MT, cash settled against "average of all
Baltic's daily spot assessments in the expiring Contract Month". A listed multi-year futures
contract is hard evidence the underlying route is still published.
Source: https://www.kgieworld.sg/futures/sgx-freight-contractspecs

The same page confirms route contracts are sized in **metric tonnes** (1,000 MT lots), which is
consistent with the claim table's $/mt basis for the voyage routes — though note it does not
list a C2 contract, so it does not settle the C2 unit question directly.

### A10. BCI multiplier 0.11026 and C5TC_182 weights — PROVISIONAL confirmation only
Baltic Exchange Circular 40/25 is reported to state that following adoption of the 182,000 dwt
index vessel and transition to C5TC(182), the BCI uses C8*0.15, C9*0.125, C10*0.35, C14*0.25,
C16*0.125 with multiplier **0.11026** — matching the claim table exactly, including the 35%
weight on C10 and the 0.11026 multiplier.
Circular URL (could not be opened; bot challenge):
https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-40-25--market-announcement---fixed-differential-for-c5t.html

**I am not treating this as a completed second source.** The circular page itself would not load,
so the restatement is second-hand. Note also that the 0.35 weight on C10 is a genuine change from
the legacy BCI (which weighted C8 25%, C9 12.5%, C10 25%, C14 25%, C16 12.5% — see the 2014
route change record at https://en.portnews.ru/news/172472/). Anyone reconciling old and new BCI
numbers must not mix the two weight sets.

### A11. BSI63 reference vessel dimensions — PARTIAL
LOA 199.98m and beam 32.24m for the 63,500 dwt Supramax are corroborated (with grain 80,500 cbm,
bale 76,200 cbm, 4 x 30 MT cranes, 5 holds), matching the claim table's LOA and beam.
The 13.418m SSW draft figure is **not yet independently confirmed** — see U4.

---

## B. DIFFS — where an independent source disagrees with the claim table

### D1. BDI formula stated as a simple average of the three SUB-INDICES
- **My value:** `RoundedSum(C5TC*0.40, P5TC*0.30, S11TC*0.30)*0.10`
- **Reference value:** BMTI states the BDI formula is `((BCI + BPI + BSI)/3) * 0.1`
- **Source:** https://www.bmti-report.com/how-the-bdi-works/
- **Assessment: I believe the claim table, not BMTI.** Two independent reasons. (1) Wikipedia,
  citing the Baltic's own 2018 consultation, and Shipfinex both give explicit *unequal* weights
  40/30/30, which flatly contradicts an equal `/3`. (2) The two formulations are not
  algebraically reconcilable: BCI is a weighted sum of C-routes (15/12.5/35/25/12.5) while C5TC
  is the equal-weighted average of the same five routes, so BCI is not a constant multiple of
  C5TC and no choice of multiplier makes `(BCI+BPI+BSI)/3` equal `0.4·C5TC+0.3·P5TC+0.3·S11TC`.
  BMTI's page is a simplified/legacy explainer. **Confidence: high.**
  Residual caution: I could not open the Baltic's own page, so the *exact* rounding convention
  (`RoundedSum`, and at what stage rounding is applied) remains unverified independently — the
  weights are confirmed, the rounding mechanics are not.

### D2. C7 cargo size given as a dual size in older material
- **My value:** C7 = Bolivar–Rotterdam, 160,000mt coal
- **Reference value:** "Bolivar to Rotterdam. 150,000mt or 160,000mt coal"
- **Source:** https://www.bmti-report.com/baltic-capesize-index-bci/ (a pre-2026 vintage page:
  it still shows the 180,000 dwt vessel, LOA 290m, and legacy C8_14/C9_14/C10_14 route codes)
- **Assessment: probably NOT a real contradiction — probably a vintage difference.** The source
  is demonstrably describing the pre-BCI182 era. The BCI182 re-specification of 2 Jan 2026 is
  exactly the kind of event that would collapse a dual cargo size onto a single one. But I have
  **not** found a current source stating C7 = 160,000mt alone, so I cannot certify the claim
  table here. **Treat C7 cargo size as UNVERIFIED pending a post-Jan-2026 source.**

### D3. C2 cargo size and unit — older basis materially different (as anticipated)
- **My value:** C2 = Tubarao–Rotterdam, 170,000mt iron ore, priced $/mt
- **Reference value:** "Tubarao to Rotterdam. 160,000lt iron ore" — 160,000 **long tons**,
  priced per long ton
- **Source:** https://www.bmti-report.com/baltic-capesize-index-bci/ (pre-2026 vintage, as above)
- **Assessment:** the long-ton basis is real and historically correct — C2 was the last Baltic
  dry route still quoted in long tons, a survival from the original Baltic Freight Index. The
  claim table's 170,000mt / $/mt basis is a later revision. **The change date is the open
  question and I have not established it.** The BCI182 adoption of 2 Jan 2026 is the strong
  candidate, but I found no circular text naming C2 specifically. See U3. Until that is closed,
  do not publish a "changed on <date>" claim.

---

## C. UNVERIFIED — gaps I could not close

- **U1. BSI multiplier 0.079112625 and the eleven S-route weights.** The only Supramax route
  table I could open (https://www.bmti-report.com/baltic-supramax-index-bsi/) is dated
  **2 December 2020** and describes the superseded **BSI58** basket: 58,328 dwt vessel,
  12.80m ssw, LOA 189.99m, beam 32.26m, and only **ten** routes with different weights
  (S2 20%, S8 15%, S5 5%) and **no S15 at all**. It is a different index generation and cannot
  confirm or refute the claim table's BSI63 basket. The claim table's eleven-route structure
  (with S15_63 and S2 at 15%, S8 at 10%) is internally coherent — the weights sum to 1.000 —
  but that is an arithmetic check, not a source. **No independent confirmation of 0.079112625.**
- **U2. P5_82's status relative to the P5TC basket.** I confirmed P7 and P8 are outside the
  index, but found no source that names P5_82 and states whether it is published, and whether it
  is excluded from P5TC. Do not assert its status.
- **U3. The date C2 moved from 160,000 long tons to 170,000mt.** Not established. See D3.
- **U4. BSI63 draft 13.418m**, and **BCI182 LOA 292m / beam 45m / 18.2m SSW draft.** The 182,000
  dwt figure and its 2 Jan 2026 effective date are confirmed (A8); the *dimensions* are not.
  The only dimension source I opened gives the legacy 180,000 dwt vessel as LOA 290m / beam 45m /
  18.2m SSW, so beam 45m and draft 18.2m are plausible carry-overs and LOA 292m is a plausible
  2m increase — but plausible is not verified. **Do not publish 292m as sourced.**
- **U5. C3, C5 and C17 cargo sizes.** The pre-2026 source gives C3 "160,000mt or 170,000mt",
  C5 "160,000mt or 170,000mt" and C17 "Saldanha Bay to Qingdao. 170,000mt iron ore"
  (https://www.bmti-report.com/baltic-capesize-index-bci/). C5's dual size and C17's 170,000mt
  match the claim table; C3 in the claim table is stated as a single 170,000mt where the older
  source shows a dual size — same vintage caveat as C7. Not certified either way.
- **U6. The `RoundedSum` rounding convention** in all four formulas. No independent source
  describes it. This is a real gap for anyone reimplementing the index arithmetic.
- **U7. P7 / P8 canal-or-cape wording.** The claim table notes neither route names a canal or a
  cape. I found no independent source that quotes P7 or P8 verbatim, so I can neither confirm
  nor refute this. Note it matters commercially: a Mississippi–Qingdao or Santos–Qingdao grain
  voyage can route via Panama or via Cape of Good Hope with very different steaming days, and if
  the official definition is genuinely silent, that routing choice sits with the assessor panel.
  **Unresolved.**

---

## D. Net assessment for the claim table

The Panamax half of the table is in good shape: weights, reference vessel, and — importantly —
the P2A/P4/P6 redelivery ranges are independently confirmed, and the long descriptions win over
the short ones. The specific traps flagged in the brief (P3A = 25%, P6 redelivery not Singapore,
P7/P8 outside the basket) all resolve **in favour of the claim table**.

The BDI line is confirmed on weights and on BHSI exclusion, against one contradicting source
(BMTI) that I judge to be a stale simplification.

The Capesize and Supramax halves are **weakly sourced**. The BCI multiplier rests on a
second-hand restatement of a circular I could not open; the BSI multiplier and eleven-route
basket have **no** independent source at all; and the voyage-route cargo sizes (C2, C3, C7) are
only attested in a pre-2026 vintage that disagrees in ways consistent with — but not proof of —
the 2 Jan 2026 re-specification.

**Recommendation:** do not present the BCI multiplier, the BSI multiplier/weights, the BCI182
dimensions, or any C2 "change date" as double-sourced. They are single-sourced from the official
guide. The honest label is "official guide only; independent confirmation not obtained".
