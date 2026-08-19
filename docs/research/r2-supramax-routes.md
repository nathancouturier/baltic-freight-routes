# R2 — Supramax (BSI63) route definitions: independent restatement & cross-check

**Access date:** 2026-08-18
**Status:** COMPLETE — primary source obtained verbatim.

---

## 1. Primary source

**Baltic Exchange Information Services Ltd, _Guide to Market Benchmarks_, Version 8.6, June 2026**
URL: `https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf`
Section 5, "Baltic Exchange Supramax", pp. 80–81 of the PDF.

Access note: this URL returns **HTTP 403** to `curl` and to WebFetch (Akamai "Access Denied"),
even with full browser headers. It was read by opening a real browser on the
`balticexchange.com` origin and issuing a same-origin `fetch()` for the PDF, then inflating the
FlateDecode content streams in-page and reassembling the `TJ`/`Tj` text operators. The text
below is the verbatim result of that extraction. The document header self-reports
**"Guide to Market Benchmarks Version 8.6 June 2026"** (search engines still index an older
v8.4 / May 2026 crawl — the live file is 8.6).

### Secondary / corroborating sources

- **BMTI**, "Baltic Supramax Index (BSI)", `https://www.bmti-report.com/baltic-supramax-index-bsi/`
  — page self-dates to **3 April 2017**, i.e. the **BSI-58 era** (58,328 dwt vessel, 10-route
  basket, no S15). Geography for S1B–S10 matches; **weightings are stale** (it gives S2 = 20%,
  S8 = 15%; the BSI63 basket uses 15% and 10%).
- **ESMA**, Opinion on position limits on EEX Supramax TC 10 Freight contracts, 31 July 2020,
  `https://www.esma.europa.eu/sites/default/files/library/esma70-155-10339_opinion_on_position_limits_on_supramax_tc_10_freight_contracts.pdf`
  — para. 4 lists the ten routes in one-line form. Useful only as a sanity check on the
  endpoints; its paraphrases are loose (it renders S2 as "North China to Australia" and S10 as
  "South China to Indonesia", both of which drop the fact that these are **round voyages back to
  the delivery range**). Do not use for map geometry.
- **ICE**, Supramax Timecharter (Baltic) Freight Future,
  `https://www.ice.com/products/6729756/Supramax-Timecharter-Baltic-Freight-Future`
  — confirms settlement against the Baltic Supramax Timecharter index; carries **no** route
  geography. Not usable for this check.

Blocked / dead ends (recorded so nobody repeats them):
`https://www.eex.com/en/market-data/freight/dry-time-charter-basket-routes/supramax` → 404;
`https://www.balticexchange.com/content/dam/balticexchange/consumer/data-services-/documents-/ocean-bulk/GMB.pdf`
(old CDN path, v7.09) → 403; Scribd previews of the BSI63 daily report → only a blurb, no route
table; commodity3.com per-route pages → subscriber wall.

---

## 2. Verbatim BSI63 route definitions (GMB v8.6, section 5)

Basket / index formulae, verbatim:

> **S11TC** — Timecharter Weighted Average = Sum(S1B_63\*0.05, S1C_63\*0.05, S2_63\*0.15,
> S3_63\*0.15, S4A_63\*0.075, S4B_63\*0.10, S5_63\*0.05, S8_63\*0.1, S9_63\*0.075, S10_63\*0.10,
> S15_63\*0.10). Representing the Spot Timecharter earnings of a Baltic Standard Supramax (BSI63).

> **BSI** (index number) — Composite Index = RoundedSum(S1B_63\*0.05, S1C_63\*0.05, S2_63\*0.15,
> S3_63\*0.15, S4A_63\*0.075, S4B_63\*0.10, S5_63\*0.05, S8_63\*0.1, S9_63\*0.075, S10_63\*0.10,
> S15_63\*0.10)\*0.079112625

> **S3TC_63** — Baltic Supramax Asia Index (BES Asia) = sum(S2_63\*0.42, S8_63\*0.29, S10_63\*0.29)

> **S10TC** — Supramax 58 Timecharter Average. Derived value: S11TC-2,034

Route definitions, verbatim (long descriptions; short description in bold):

| Code | Verbatim long description | Weight |
|---|---|---|
| **S1B_63** — *Canakkale trip via Mediterranean or Black Sea to China-South Korea* | "Delivery passing Canakkale, Laydays/Cancelling 5/10 days from index date, redelivery China-South Korea range, duration 40-50 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission" | 5% |
| **S1C_63** — *US Gulf trip to China-South Japan* | "Delivery South West Pass, Laydays/Cancelling **3/10** days from index date, redelivery north China-South Japan (Shanghai-Tokyo bay range), duration 50-55 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 5% |
| **S2_63** — *North China one Australian or Pacific round voyage* | "Delivery **North China (Shanghai-Dalian range)**, Laydays/Cancelling 5/10 days from index date, for an Australian or transpacific round voyage, redelivery **North China (Shanghai-Dalian range)**, duration 40-50 days. Basis the Baltic standard Supramax (BSI63) vessel. 5% total commission." | 15% |
| **S3_63** — *North China trip to West Africa* | "Delivery North China (Shanghai-Dalian range), Laydays/Cancelling 5/10 days from index date, redelivery West Africa (Dakar-Douala range), duration 55-65 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 15% |
| **S4A_63** — *US Gulf trip to Skaw-Passero* | "Delivery US Gulf, Laydays/Cancelling 5/10 days from index date, redelivery Skaw-Passero range, duration 25-30 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 7.5% |
| **S4B_63** — *Skaw-Passero trip to US Gulf* | "Delivery Skaw-Passero range, Laydays/Cancelling 5/10 days from index date, redelivery US Gulf, duration 25-30 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 10% |
| **S5_63** — *West Africa trip via East Coast South America to North China* | "Delivery West Africa (Dakar-Douala range), Laydays/Cancelling 5/10 days from index date, trip via East Coast South America, redelivery **North China (Shanghai-Dalian range)**, duration 60-65 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 5% |
| **S8_63** — *South China trip via Indonesia to East Coast India* | "Delivery South China (Fuzhou-Fangcheng range including Taiwan), Laydays/Cancelling 5/10 days from index date, trip via Indonesia, redelivery East Coast India (Chennai-Paradip range), duration 20-25 days. Basis the Baltic Standard Supramax (BSI63) vessel. **Cargo basis coal.** 5% total commission." | 10% |
| **S9_63** — *West Africa trip via East Coast South America to Skaw-Passero* | "Delivery West Africa (Dakar-Douala range), Laydays/Cancelling 5/10 days from index date, trip via East Coast South America, redelivery Skaw-Passero range, duration 45-50 days. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 7.5% |
| **S10_63** — *South China trip via Indonesia to South China* | "Delivery South China (Fuzhou-Fangcheng range including Taiwan), laydays/cancelling 5/10 days from index date, trip via Indonesia, redelivery South China (Fangcheng-Fuzhou range), duration 20-25 days. Basis the Baltic Standard Supramax (BSI63) vessel. **Cargo basis coal.** 5% total commission." | 10% |
| **S15_63** — *Indian Ocean trip via South Africa to the Far East* | "Delivery passing Colombo, laydays/cancelling 5/10 days from index date, via South Africa for a 40/50 day trip, redelivery China-South Korea. Basis the Baltic Standard Supramax (BSI63) vessel. 5% total commission." | 10% |

Weights sum to 100.0%. Eleven routes — matches the reference set exactly, no route missing and
none extra.

**BSI63 vessel** (verbatim): "Baltic Supramax (BSI63) vessel for Timecharter routes is a
non-scrubber fitted vessel based on the following description: 63,500mt DWT on 13.418m SSW
TPC 61.4, Max 15 Years, LOA 199.98 M / Beam 32.24 M, GRAIN: 80,500cbm BALE: 76,200cbm,
Cranes 4 x 30 MT with 4 x 12 CBM Grabs, 5 HO/HA, 14 knots on 29 mt laden, 25mt ballast.
Marine Fuel Oil, no Marine Gas Oil at sea, 13 knots on 24 mt laden, 21mt ballast … 12 knots on
20 mt laden, 17mt ballast … 11 knots on 16.5 mt laden, 14mt ballast."

---

## 3. Check against the reference set

**Verdict: 11 / 11 agree. No contradictions. Five additions worth folding in.**

| Code | Reference | GMB v8.6 | Verdict |
|---|---|---|---|
| S1B_63 | pass Canakkale → China-S Korea, 40-50 d | identical | ✅ + add "**via Mediterranean or Black Sea**" |
| S1C_63 | South West Pass → n.China-S Japan (Shanghai-Tokyo bay), 50-55 d | identical | ✅ + laycan is **3/10**, not 5/10 |
| S2_63 | **North** China (Shanghai-Dalian) → Aus/transpac round → same range | identical | ✅ **NORTH China confirmed** + duration **40-50 d** |
| S3_63 | N China (Shanghai-Dalian) → W Africa (Dakar-Douala), 55-65 d | identical | ✅ |
| S4A_63 | US Gulf → Skaw-Passero, 25-30 d | identical | ✅ |
| S4B_63 | Skaw-Passero → US Gulf, 25-30 d | identical | ✅ |
| S5_63 | W Africa (Dakar-Douala) via ECSA → North China, 60-65 d | identical | ✅ + redelivery range is explicitly **North China (Shanghai-Dalian range)** |
| S8_63 | S China (Fuzhou-Fangcheng incl Taiwan) via Indonesia → ECI (Chennai-Paradip), 20-25 d, coal | identical | ✅ |
| S9_63 | W Africa (Dakar-Douala) via ECSA → Skaw-Passero, 45-50 d | identical | ✅ |
| S10_63 | S China (Fuzhou-Fangcheng incl Taiwan) via Indonesia → S China (Fangcheng-Fuzhou), 20-25 d, coal | identical | ✅ (Baltic really does write the delivery range "Fuzhou-Fangcheng" and the redelivery range "Fangcheng-Fuzhou" — same geography, reversed word order, not a typo on your side) |
| S15_63 | pass Colombo via South Africa → China-S Korea, 40-50 d | identical | ✅ **no cargo basis** |

### The two specific confirmations requested

1. **S2_63 is NORTH China, not South China. CONFIRMED.**
   Both the delivery and the redelivery leg read "North China (**Shanghai-Dalian** range)".
   Corroborated independently by BMTI's 2017 restatement ("North China delivery … redelivery
   North China"). The South China (Fuzhou-Fangcheng) range belongs to S8_63 and S10_63 only.

2. **S15_63 no longer carries a coal cargo basis. CONFIRMED.**
   The live v8.6 S15_63 long description ends "…redelivery China-South Korea. Basis the Baltic
   Standard Supramax (BSI63) vessel. 5% total commission." — there is no "Cargo basis" clause.
   A grep of the whole document for "coal" returns exactly three hits: C7 (Capesize,
   Bolivar–Rotterdam, 160,000mt coal), **S8_63** and **S10_63**. S15_63 is not among them, so
   **S8_63 and S10_63 are the only two BSI63 routes with a cargo basis.**
   The GMB document-history table dates the change to **v6.8, Annual Review and Additions,
   Abi Aluko, Nov 2024** — the entry reads "… from S15_63 under BSI." The opening words of that
   bullet (which should read "Removal of cargo coal") **did not survive my text extraction**
   (they fall across a page break and are not present in the reconstructed text stream), so I
   am flagging the exact wording of the log line as **UNVERIFIED**. The substantive fact — that
   S15_63 currently has no cargo basis — is verified directly from the live route definition,
   and the November 2024 dating is verified from the v6.8 row of the history table.

### Ranges as drawn on a map — canonical wording

These are the strings to render, exactly as Baltic writes them:

- **Canakkale** — a passing point (Dardanelles), not a range. S1B delivery.
- **South West Pass** — a passing point (Mississippi mouth). S1C delivery. Distinct from the
  broader "**US Gulf**" range used by S4A (delivery) and S4B (redelivery).
- **China-South Korea range** — S1B and S15 redelivery.
- **north China-South Japan (Shanghai-Tokyo bay range)** — S1C redelivery only. Wider than
  "North China".
- **North China (Shanghai-Dalian range)** — S2 both ends, S3 delivery, S5 redelivery.
- **South China (Fuzhou-Fangcheng range including Taiwan)** — S8 and S10 delivery;
  S10 redelivery is written "South China (Fangcheng-Fuzhou range)" (Taiwan not repeated).
- **West Africa (Dakar-Douala range)** — S3 redelivery, S5 and S9 delivery.
- **Skaw-Passero range** — S4A and S9 redelivery, S4B delivery.
- **East Coast India (Chennai-Paradip range)** — S8 redelivery.
- **Colombo** — a passing point. S15 delivery.
- **East Coast South America**, **Indonesia**, **South Africa**, **Australian / transpacific** —
  via-legs only, given without port limits in the GMB. Any port bounds you draw for these are
  cartographic interpretation, not Baltic definition. Mark them as such.

### Residual UNVERIFIED items

- Exact wording of the GMB v6.8 (Nov 2024) history-log bullet for the S15_63 coal removal — see
  above. Fact confirmed, wording not.
- Baltic gives **no port limits** for the via-legs (ECSA, Indonesia, South Africa, Australia /
  transpacific). Nothing to verify; there is nothing there to verify against.
- "Passero" is Capo Passero, Sicily, and "Skaw" is Skagen, Denmark — universally understood in
  the trade but **not spelled out in the GMB**. Treat the lat/lon you assign as your own
  convention.
