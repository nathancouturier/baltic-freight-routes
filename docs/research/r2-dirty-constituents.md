# R2 — BDTI constituent routes: independent restatement

Access date: **2026-08-18**. Status: **DRAFT v2 — still gathering; BDTI weighting/multiplier not yet confirmed.**

Goal: corroborate the eleven current BDTI constituent routes, the index weighting/multiplier, and a
set of specific port-level claims, using sources other than the Baltic route-definition sheet.

## Access notes (what worked / what did not)
- `www.balticexchange.com` returns **HTTP 403** to plain WebFetch on every path tried, **including
  `/content/dam/...` PDFs** (`BDTI Benchmark Statement.pdf`, `GMB.pdf`,
  `TD3C-TCE_Calculation_Process_0717.pdf`). The tip that dam PDFs fetch plainly did **not** hold today.
- Baltic **HTML** pages (circulars, weekly tanker reports) DO read through the browser tool
  (`preview_start` + `javascript_tool` → `document.body.innerText`). `get_page_text` returns only a
  stub; use innerText.
- Baltic **PDFs** in the browser trigger a download dialog, not a page — they cannot be read this way.
- `hellenicshippingnews.com` and `klse.i3investor.com` mirrors both returned 403 to WebFetch.
- `www.ice.com/products/...` and `help.veson.com` fetch cleanly.

---

## A. The eleven routes — independent restatement

Primary independent source for port-level detail: **Veson Nautical / VesselsValue help centre,
"Baltic Timeseries Definitions"** — https://help.veson.com/vesselsvalue/baltic-timeseries-definitions
(a third-party data vendor restating the Baltic route descriptions; not the Baltic's own sheet).

Second independent layer: **ICE freight-futures product pages** (route identity + settlement basis)
and **Commodity3** instrument pages (port pair + Worldscale basis).

| Route | Brief says | Independent restatement | Verdict |
|---|---|---|---|
| TD2 | 270,000 t MEG–Singapore (Ras Tanura → Singapore), WS | Veson: "TD2 – VLCC Middle East Gulf to Singapore, 270,000mt, Ras Tanura to Singapore, laydays/cancelling 20/30 days, age max 15 years, 3.75% commission" | **CONFIRMED** |
| TD3C | 270,000 t MEG–China (Ras Tanura → Ningbo), WS | Veson: "270,000mt, Ras Tanura to Ningbo, laydays/cancelling 15/30, age max 15, 3.75%". Commodity3 "TD Ras Tanura/Ningbo 270k" (code WSRTN270): 270,000 mt, load Ras Tanura, discharge Ningbo, **Worldscale %**, VLCC. Baltic weekly report: "the TD3C route (270,000 mt Middle East Gulf to China) … assessed … at WS424.33". ICE lists the future as *TD3C FFA Middle East Gulf to China (Baltic) Future*, symbol TDL, cash-settled on the Baltic assessment | **CONFIRMED** |
| TD6 | 135,000 t Black Sea–Med (CPC → Augusta), WS | Veson: "TD6 – Suezmax Black Sea to Mediterranean, 135,000mt, CPC to Augusta, laydays 10/15, age max 15". Baltic weekly report: "The TD6 route of 135,000 mt CPC/Augusta … WS440" | **CONFIRMED** |
| TD7 | 80,000 t North Sea–Continent (Hound Point → Wilhelmshaven), WS | Veson: "TD7 – Aframax North Sea to Continent, 80,000mt, Hound Point to Wilhelmshaven, laydays 7/14, age max 15". Baltic weekly report: "80,000 mt Cross-UK Continent route (TD7) … basis Hound Point to Wilhelmshaven" | **CONFIRMED** (note the Baltic's own weekly prose calls it "Cross-UK Continent"; the definition is the same port pair) |
| TD8 | 80,000 t crude/DPP Kuwait–Singapore (Mena al Ahmadi → Singapore), WS | Veson: "TD8 – Aframax Kuwait to Singapore, 80,000mt crude/DPP, Mena al Ahmadi to Singapore, laydays 20/25, double hull, age max 15". ICE lists *Daily TD8 FFA Kuwait to Singapore (Baltic) Mini Future* | **CONFIRMED** |
| TD9 | 70,000 t Caribbean–US Gulf (Covenas → Corpus Christi), WS | Veson: "TD9 – Aframax Caribbean to US Gulf, 70,000mt, Covenas to Corpus Christi, laydays 7/14, age max 15". Baltic weekly report: "The 70,000 mt Covenas/US Gulf route (TD9) … WS396.39" | **CONFIRMED** |
| TD14 | 80,000 t SE Asia–EC Australia (Seria → Brisbane), WS | Veson: "TD14 – Aframax South East Asia to East Coast Australia, 80,000mt, Seria to Brisbane, laydays 21/25, double hull, age max 15" | **CONFIRMED** |
| TD15 | 260,000 t West Africa–China (Serpentina FPSO & Bonny Offshore → Ningbo), WS | Veson: "TD15 – VLCC West Africa to China, 260,000mt, Serpentina FPSO/Bonny Offshore to Ningbo, laydays 20/30, double hull, age max 15". Baltic weekly report: "the 260,000 mt West Africa to China route (TD15) … WS150" | **CONFIRMED** |
| TD19 | 80,000 t Cross Med (Ceyhan → Lavera), WS | Veson: "TD19 – Aframax Cross Mediterranean, 80,000mt, Ceyhan to Lavera, laydays 10/15, age max 15". Baltic weekly report: "80,000mt Cross-Mediterranean (TD19) … Basis Ceyhan to Lavera" | **CONFIRMED** |
| TD20 | 130,000 t West Africa–UK Cont (offshore Bonny → Rotterdam), WS | Veson: "TD20 – Suezmax West Africa to UK-Continent, 130,000mt, offshore terminal Bony to Rotterdam, laydays 15–20, age max 15" (Veson spells it "Bony"). Baltic weekly report: "the 130,000 mt Nigeria/UK Continent voyage (TD20) … WS222.5". ICE: *TD20 FFA West Africa to UK Continent (Baltic) Future* | **CONFIRMED** |
| TD32 | 30,000 t fuel oil Cross NW Europe (Gothenburg/Fredericia → Rotterdam), WS, age max 20 | Baltic **Circular 21/26** (read via browser), verbatim: "TD32 | Worldscale | 30K Cross NW Europe | **30,000mt Fuel Oil. Cross NW Europe (Gothenburg / Fredericia range to Rotterdam), Laydays/Cancelling 5/10 days from index date. Age Max 20 years. Total commission 3.75%**" — live as of **13 April 2026** | **CONFIRMED** (single source so far — Veson's page predates TD32 and does not list it) |

Sources for the table:
- https://help.veson.com/vesselsvalue/baltic-timeseries-definitions
- https://www.commodity3.com/instrument/WSRTN270/td-ras-tanura-ningbo-270k
- https://www.balticexchange.com/en/data-services/WeeklyRoundup/tanker/news/2026/tanker-report-week-31.html (browser-read, 31 Jul 2026)
- https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-21-26--new-index---td32--30k-dirty-cross-nw-europe--go-.html (browser-read)
- https://www.ice.com/products/57250507/TD3C-FFA-Middle-East-Gulf-to-China-Baltic-Future
- https://www.ice.com/products/37042689/td20-west-africa-to-uk-continent-baltic-future

---

## B. BDTI composition, weighting, multiplier — **UNVERIFIED / DISPUTED**

- I could not open the Baltic **BDTI Benchmark Statement** PDF or **Guide to Market Benchmarks (GMB
  v8.4, May 2026)** PDF — both 403 to fetch and download-only in the browser.
- A search-engine snippet of the BDTI Benchmark Statement states eleven constituents at
  0.0909090909090909 each with multiplier 8.415737054, but the constituent list in that snippet reads
  **TD2, TD3C, TD6, TD7, TD8, TD9, TD14, TD15, TD18, TD19, TD20** — i.e. **TD18, not TD32**.
- TD18 (30,000mt fuel oil Tallinn → Amsterdam, per Veson) is the plausible predecessor that TD32
  (30,000mt fuel oil Gothenburg/Fredericia → Rotterdam) replaced when it went live 13 Apr 2026.
- **Status: the count of eleven and the equal 1/11 weighting are consistent across sources, but the
  multiplier 8.415737054 rests on an un-opened document, and whether the eleventh slot is now TD32 or
  still TD18 is not yet established from a document I have opened. Treat both as UNVERIFIED.**

---

## C. Specific claims to confirm

| Claim | Evidence | Verdict |
|---|---|---|
| TD21 is **Mamonal → Houston** (not Aruba), 50,000 t fuel oil, TCE basis a **Panamax** tanker | Veson: "**TD21 – Panamax Tanker Caribbean to US Gulf**, 50,000mt fuel oil, **Mamonal to Houston**, laydays 7/14, double hull, age max 15, 3.75%" | **CONFIRMED** (port pair, size, cargo, Panamax basis). No mention of Aruba anywhere. |
| TD26 loads at **Dos Bocas or Cayo Arcas** (not Tuxpan) | Veson: "TD26 – Aframax East Coast Mexico to US Gulf, 70,000mt, **Dos Bocas/Cayo Arcas to Houston**, laydays 5–10, Oil Pollution Act premium basis, age max 15". Baltic weekly report: "The 70,000 mt East Coast Mexico/US Gulf route (TD26)" | **CONFIRMED** — Tuxpan does not appear |
| TD23 loads at **Basrah** (not Ras Tanura) | Veson: "TD23 – Suezmax Middle East Gulf to Mediterranean, 140,000mt, **Basrah to Lavera**, laydays 20/30, 3.75%" | **CONFIRMED** |
| VLCC TCE = TD3C, TD15, TD22 | Veson, VLCC TCE (**V2TCE**): "Timecharter Equivalent Weighted Average: Average (TD3C-TCE, TD15-TCE & TD22-TCE)" | **CONFIRMED** |
| Suezmax TCE = TD6, TD20 | Veson, Suezmax TCE (**S2TCE**): "Timecharter Equivalent Weighted Average: Average(TD6-TCE, TD20-TCE)" | **CONFIRMED** |
| Aframax TCE = TD7, TD8, TD14, TD19, TD25, TD26 | Veson, Aframax TCE (**A6TCE**): "Timecharter Equivalent Weighted Average: RoundedAverage (TD7-TCE, TD8-TCE, TD14-TCE, TD19-TCE, TD25-TCE & TD26-TCE)" | **CONFIRMED** (the "6" in A6TCE matches six legs) |
| TD22 / TD28 / TD21 genuinely lump-sum rather than Worldscale | **TD22 lump sum: CONFIRMED.** Veson: "TD22 … 270,000mt, Galveston O/S lightering to Ningbo … **assessed in US$/lumpsum**"; Baltic weekly report quotes TD22 in dollars ("the US Gulf to China route (TD22) regained over $2,860,000 to just shy of the $20,000,000 mark"). **TD28 lump sum: CONFIRMED** by the same weekly report — "TD28 (80,000 mt crude oil Vancouver to China) softened by $125,000 to $3,150,000" — dollars, not WS; contrast the sister route quoted in WS in the same sentence ("TD29 … gained 2.5 points to WS253"). **TD21: NOT lump sum on the evidence I have** — Commodity3's dirty-tanker board lists TD21 (CARIBS > USG 50k) among instruments "listed as indices with World Scale (WS) percentage quotes", and Veson does not mark it US$/lumpsum the way it does TD22. | TD22 ✅ lumpsum, TD28 ✅ lumpsum, **TD21 appears to be Worldscale — flagging the brief's premise as likely wrong, pending a direct route-definition read** |

Note on TD22 load point: Veson says **"Galveston O/S lightering"**. If another source in this project
says Corpus Christi or Houston for TD22, that is a live discrepancy worth resolving.

---

## D. Open gaps (honest list)
1. **BDTI multiplier 8.415737054** — no document opened. UNVERIFIED.
2. **BDTI eleventh constituent (TD32 vs TD18)** — unresolved; the only list I have seen says TD18 and
   may predate the 13 Apr 2026 TD32 go-live.
3. **Equal weighting 0.0909090909** — arithmetically implied by "eleven equally weighted" but not read
   from an opened document. UNVERIFIED.
4. TD32 has only one corroborating document (the Baltic circular itself) — no independent restatement
   found; no exchange has listed a TD32 future yet as far as I can see.
5. Veson's page is undated; its TD3 entry is labelled "TD3" rather than "TD3C" and it still carries
   TD18/TD17, so it may lag the current route set. Its port detail nevertheless matches the current
   descriptions everywhere it overlaps with the 2026 Baltic weekly report.
