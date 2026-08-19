# R2 — BSI63 multiplier, the eleven Supramax weights, S11TC / S10TC / S3TC_63

Access date: **2026-08-18**. Status: **VERDICT — CONFIRMED** on every checkable element,
by two independent primary Baltic Exchange sources plus an arithmetic reconstruction from
published route values.

---

## 1. Sources actually opened

| # | Source | URL | How opened | Date/version |
|---|---|---|---|---|
| A | Baltic Exchange, **Guide to Market Benchmarks (GMB)**, Version **8.6 – June 2026**, 121 pp. | `https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf` | curl with full browser headers (HTTP 200, 1,434,012 bytes, `application/pdf`), text extracted with pypdf | v8.6, June 2026 |
| B | Baltic Exchange, **Circular 28/24 Change: New Multiplier for BSI from 2 September 2024** | `https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2024/circular-28-24-change--new-multiplier-for-bsi-from-2-september-2.html` | real browser (`preview_start` + `navigate` + `javascript_tool`) | published **31 Aug 2024** |
| C | Baltic Exchange, **Circular 25/24 Announcement: BDI – new S11TC replacing S10TC** | `https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2024/circular-25-24-announcement--bdi---new-s11tc-replacing-s10tc.html` | real browser | published **05 Aug 2024** |
| D | Baltic Exchange, **Circular 27/26: Market Announcement – C5TC Timeline Update** | `https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-27-26--market-announcement---c5tc-timeline-reminder.html` | real browser | published **17 Apr 2026** (used only to date-check the 2026 circular numbering) |
| E | Marex, **Baltic Forward Assessments** bulletin (broker report reproducing the published Baltic Supramax route board) | `https://new.marexmedia.com/2025/04/17/baltic-forwardassessments/` | WebFetch | assessments of **15 Apr 2025** (Asia leg 16 Apr 2025) |

Access notes, for whoever repeats this:
- `www.balticexchange.com` HTML **does** yield to a real browser, but its circular pages are an SPA:
  the first `navigate` after opening a fresh pane rendered a *different* circular than the one
  requested. Always re-read `document.body.innerText` and check that the circular number and date in
  the body match the URL before trusting it. My first read of Circular 28/24 returned Circular 24/25's
  body; the re-navigation returned the correct one.
- The `/content/dam/` PDF path returned **403 to WebFetch and to curl with a bare UA**. It returned
  200 to curl once `Accept`, `Accept-Language`, `Sec-Fetch-*` and `sec-ch-ua` headers were supplied.
  Opening the same URL in the browser pane triggers a file download, not a render.

---

## 2. The BSI63 composite formula — CONFIRMED

**Source A (GMB v8.6, "Headline Indices" table), verbatim:**

> BSI · Index Number · Baltic Supramax Index
> Reflecting the Dry Supramax market, derived from a basket of routes:
> Composite Index=RoundedSum(S1B_63\*0.05, S1C_63\*0.05, S2_63\*0.15, S3_63\*0.15, S4A_63\*0.075,
> S4B_63\*0.10, S5_63\*0.05, S8_63\*0.1, S9_63\*0.075, S10_63\*0.10, S15_63\*0.10)\*0.079112625

This is **character-for-character identical** to the claim under test, including the mixed
`*0.1` / `*0.10` styling of the S8 and S10 weights.

**Source B (Circular 28/24), verbatim intro and weight table:**

> Following the adoption of the new 63,500dwt Index vessel and the transition to the S11TC
> (Circular 19/24), the BSI is now made up of the 11 component routes of the S11TC as follows:

| Route | Description (as printed in Circular 28/24) | S11TC Weighting |
|---|---|---|
| S1B | Canakkale trip via Med or Bl Sea to China-South Korea | 5.00 |
| S1C | US Gulf trip to China-south Japan | 5.00 |
| S2 | North China one Australian or Pacific round voyage | 15.00 |
| S3 | North China trip to West Africa | 15.00 |
| S4A | US Gulf trip to Skaw-Passero | 7.50 |
| S4B | Skaw-Passero trip to US Gulf | 10.00 |
| S5 | West Africa trip via east coast South America to north China | 5.00 |
| S8 | South China trip via Indonesia to east coast India | 10.00 |
| S9 | West Africa trip via east coast South America to Skaw-Passero | 7.50 |
| S10 | South China trip via Indonesia to south China | 10.00 |
| S15 | Indian Ocean trip via South Africa to Far East | 10.00 |

> With the adoption of the new vessel and inclusion of the S15 route a multiplier is to be applied
> to be [sic] BSI, this will take effect from 2 September 2024. The multiplier is 0.079112625

So the multiplier's **provenance, exact value and effective date (2 September 2024)** are stated in a
circular, and the formula is restated in the current guide. Weights sum to exactly 1.000000.

---

## 3. S11TC — CONFIRMED, same eleven weights

**Source A (GMB v8.6, Section 5 "Baltic Exchange Supramax"), verbatim:**

> S11TC · $/day · Supramax Timecharter Average
> Timecharter Weighted Average = Sum(S1B_63\*0.05, S1C_63\*0.05, S2_63\*0.15, S3_63\*0.15,
> S4A_63\*0.075, S4B_63\*0.10, S5_63\*0.05, S8_63\*0.1, S9_63\*0.075, S10_63\*0.10, S15_63\*0.10).
> Representing the Spot Timecharter earnings of a Baltic Standard Supramax (BSI63).

Note the structural point the dataset should encode: **S11TC uses `Sum(...)`, BSI uses
`RoundedSum(...)*0.079112625`.** BSI is the rounded S11TC scaled by the multiplier — the same eleven
weights, one extra rounding step and one scale factor.

### Arithmetic reconstruction (independent numeric proof)

Applying the claimed weights to the eleven published route values of **15 April 2025** (Source E):

| Route | Value ($/day) | Weight | Contribution |
|---|---|---|---|
| S1B_63 | 11,821 | 0.050 | 591.05 |
| S1C_63 | 15,204 | 0.050 | 760.20 |
| S2_63 | 11,144 | 0.150 | 1,671.60 |
| S3_63 | 11,375 | 0.150 | 1,706.25 |
| S4A_63 | 14,682 | 0.075 | 1,101.15 |
| S4B_63 | 9,386 | 0.100 | 938.60 |
| S5_63 | 13,536 | 0.050 | 676.80 |
| S8_63 | 13,993 | 0.100 | 1,399.30 |
| S9_63 | 10,454 | 0.075 | 784.05 |
| S10_63 | 10,975 | 0.100 | 1,097.50 |
| S15_63 | 11,129 | 0.100 | 1,112.90 |
| **Sum** | | **1.000** | **11,839.40** |

RoundedSum = **11,839**. The Baltic's published S11TC for that day, quoted verbatim in Source E, is:

> `S11TC   Weighted Timecharter Average                               11,839 +    3`

**Exact match.** An eleven-term weighted sum reproducing the published figure to the dollar is not a
coincidence; the weights are right.

---

## 4. S10TC = S11TC − 2,034 — CONFIRMED

**Source A (GMB v8.6, Section 5), verbatim:**

> S10TC · $/day · Supramax 58 Timecharter Average · **Derived value: S11TC-2,034**

Numeric check against the same 15 Apr 2025 board: 11,839 − 2,034 = **9,805**, and Source E prints:

> `S10TC   Supramax(58) Timecharter Average               9,805 +    3`

**Exact match.** Both legs (the guide's stated rule and the published pair of numbers) agree.

Interpretation worth carrying into the dataset: S10TC is **no longer an independently assessed
index**. Since the 63,500 dwt vessel was adopted it is a flat-offset derived series kept alive for
legacy FFA settlement, which is why it moves `+3` on exactly the same day S11TC moves `+3`. Source C
(Circular 25/24, 05 Aug 2024) records the handover for the BDI specifically:

> Following the adoption of the 63,500mt DWT vessel as the standard Baltic Supramax the Baltic is
> notifying the market that from 30th August, the BDI will use the new S11TC as the Supramax
> component, replacing the S10TC.

The BDI formula in GMB v8.6 confirms the end state:
`Composite Index = RoundedSum(C5TC*0.40, P5TC*0.30, S11TC*0.30)*0.10`.

---

## 5. S3TC_63 (Baltic Supramax Asia) — CONFIRMED

**Source A (GMB v8.6, Section 5), verbatim:**

> S3TC_63 · $/day · Baltic Supramax Asia Index (BES Asia)
> Timecharter Weighted Average: =sum(S2_63\*0.42, S8_63\*0.29, S10_63\*0.29)
> Also known as BES Asia

Matches the claim exactly (weights sum to 1.00).

**Caveat on the numeric cross-check — do not treat this as a discrepancy.** Applying these weights to
the 15 Apr 2025 main-board values gives 11,921.20, whereas Source E prints S3TC = 12,101. The gap is
*expected*: the Asia index is assessed in a **separate Asian-timezone session** — Source E dates the
Asia leg 16 April 2025 against a main board of 15 April 2025 — so the S2/S8/S10 inputs to S3TC_63 are
different assessments of the same routes, not the ones on the main board. Verifying S3TC_63
numerically requires the Asia-session route values, which I did not obtain. The **formula** is
confirmed verbatim; the **numeric** confirmation is outstanding.

---

## 6. BSI63 standard vessel — CONFIRMED (and fuller than the claim)

**Source A (GMB v8.6, Section 5), verbatim:**

> BSI63 · Vessel · Baltic Standard Supramax (BSI63)
> Baltic Supramax (BSI63) vessel for Timecharter routes is a non-scrubber fitted vessel based on the
> following description: 63,500mt DWT on 13.418m SSW – TPC 61.4, Max 15 Years, LOA 199.98 M / Beam
> 32.24 M, GRAIN: 80,500cbm BALE: 76,200cbm, Cranes 4 x 30 MT with 4 x 12 CBM Grabs, 5 HO/HA, 14
> knots on 29 mt laden, 25mt ballast. Marine Fuel Oil, no Marine Gas Oil at sea, 13 knots on 24 mt
> laden, 21mt ballast. Marine Fuel Oil, no Marine Gas Oil at sea, 12 knots on 20 mt laden, 17mt
> ballast. Marine Fuel Oil, no Marine Gas Oil at sea, 11 knots on 16.5 mt laden, 14mt ballast.
> Marine Fuel Oil, no Marine Gas Oil at sea

All four claimed attributes check out: **63,500 mt dwt / 13.418 m SSW / LOA 199.98 m / beam 32.24 m.**
Additional attributes now available to the dataset: TPC 61.4, max age 15 years, grain 80,500 cbm,
bale 76,200 cbm, 4 × 30 mt cranes with 4 × 12 cbm grabs, 5 holds / 5 hatches, non-scrubber-fitted,
MFO-only at sea, and the four-point speed/consumption ladder above. All eleven route long
descriptions in Section 5 close with "Basis the Baltic Standard Supramax (BSI63) vessel. 5% total
commission."

---

## 7. Provenance of the S11TC addition — CONFIRMED

The claim that GMB **v6.3, April 2024** records the S11TC addition is correct. Source A's version
history, verbatim:

> 6.3 · Amendment · Abi Aluko · April 2024 · … – Inclusion of S11TC to **BS163** (Supramax Index)
> and correction to the short codes

(The `BS163` is a typo for `BSI63` in the Baltic's own document — flagging it so a future
full-text search on "BSI63" does not miss this row.)

Adjacent rows in the same history, all from Source A, give the rest of the build-out:

| Ver. | Date | Entry (verbatim, trimmed) |
|---|---|---|
| 5.4 | Sept 2023 | "Correction to the new vessel BSI63" |
| 6.3 | April 2024 | "Inclusion of S11TC to BS163 (Supramax Index) and correction to the short codes" |
| 6.6 | July 2024 | "Added S3TC_63 to the BSI63" |
| 6.7 | Sept 2024 | "Changes to the Baltic Exchange Supramax Index" |
| 6.8 | Nov 2024 | "Removal of 'cargo coal' from S15_63 under BSI" |
| 8.5 | June 2026 | "Removal of S6TC from BSI as it is discontinued" |

---

## 8. Circular 36/26 and Circular 38/26 — **UNVERIFIED**

I could **not** locate, and therefore did not open, either:
- "Circular 36/26 — BSI restatement, 28 May 2026"
- "Circular 38/26 — S10TC Timeline Update, 16 June 2026"

What I can say honestly:

- **The numbering is plausible, not confirmed.** Circular 27/26 is dated 17 Apr 2026 (Source D,
  opened), and a "Circular 40/26: Publishing Time change – Baltic Indian Ocean Indices" surfaced in
  search listings (URL not opened). So circulars 36 and 38 of 2026 would fall in a late-May/mid-June
  window — internally consistent with the claimed dates. **This is a sequence sanity check, not
  evidence that those two circulars exist or say what is claimed.**
- **Whatever they say, they did not change the numbers in this document.** GMB **v8.6 is dated June
  2026** and therefore postdates both claimed circulars, and it still carries the multiplier
  0.079112625, the identical eleven weights, and `S10TC = S11TC-2,034`. The v8.0–v8.6 change log
  (Jan–June 2026, Source A) records **no** BSI restatement and **no** S10TC timeline change; the only
  2026 change touching the BSI is v8.5's removal of the discontinued S6TC.
- **Do not confuse the policy chapter with an event.** GMB Section 6 is titled "Ocean Bulk Benchmark
  Restatement" — it is the *standing procedure* for restating benchmarks (restatement circumstances,
  actions, record retention), not a record of a BSI restatement having occurred. A keyword hit on
  "restatement" in the guide is this chapter, and should not be read as corroborating Circular 36/26.

**Recommendation:** treat both circulars as an open item. They do not affect any value in this file.

---

## 9. Explicitly NOT verified

1. **BSI index-level check.** I confirmed `RoundedSum = 11,839` against published S11TC, but I did not
   obtain the Baltic's published **BSI** for 15 Apr 2025 to check the final multiplication.
   For the record, the arithmetic gives 11,839 × 0.079112625 = **936.614…**; I have **not** confirmed
   against a published BSI print, and I do not know whether the Baltic rounds or truncates the
   product. Do not hard-code a rounding rule for the last step on my authority.
2. **S3TC_63 numerically** — see the caveat in §5; needs Asia-session route values.
3. **Circulars 36/26 and 38/26** — see §8.
4. **Circular 19/24**, cited *inside* Circular 28/24 as the S11TC transition circular, was not opened.

---

## 10. Traps and gotchas for downstream code

- **Route short-code renderings differ across publishers.** The Baltic's own guide uses
  `S1B_63, S1C_63, S2_63, S3_63, S4A_63, S4B_63, S5_63, S8_63, S9_63, S10_63, S15_63`. Circular 28/24
  drops the `_63` suffix entirely (`S1B, S1C, S2 …`). Broker boards such as Source E print a leading
  `B` on some of them (`BS2_63, BS3_63, BS5_63, BS8_63, BS9_63`) while leaving others un-prefixed
  (`S1B_63, S1C_63, S4A_63, S4B_63, S10_63, S15_63`). **Normalise on the GMB form**; do not treat
  `BS2_63` as a distinct route from `S2_63`.
- **The stale-vintage trap named in the brief is real and was avoided.** The superseded index used the
  58,328 dwt vessel, ten routes, no S15, different weights, and headline `S10TC`. Any source
  describing ten Supramax routes is pre-2 Sept 2024 and is not a contradiction of this file.
  The `_63` suffix is the reliable tell that a source is on the current vintage.
- **`S10_63` (a route) and `S10TC` (the legacy 58k timecharter average) are different objects** and
  are one character apart. `S10_63` carries a 0.10 weight inside S11TC; `S10TC` is the derived
  `S11TC − 2,034` series. Do not let a fuzzy match collapse them.
- **`S3_63` (route: North China to West Africa) vs `S3TC_63` (the BES Asia timecharter average)** is
  the same hazard.
- **BSI ≠ S11TC even after scaling**, strictly speaking: BSI rounds the weighted sum *before*
  multiplying. Reproduce the order of operations exactly — `round()` then `× 0.079112625`.
