# Region dossier 2 — Caribbean Basin

Compiled 2026-08-18. Age flag reference date **2026-08-18**: any reference year <= 2023 is `dated`.

Regions: `caribbean-colombia`, `guyana-suriname`, `mexico-east-coast`.

**Discipline note.** Throughout this file, *share of world production* and *share of world seaborne
export trade* are kept as separate fields. Where only one could be sourced from a primary document,
the other is left null and named in the `unverified` list at the end. Nothing here is derived from
one to fill the other.

Primary documents used (all opened directly):
- Pemex (Petróleos Mexicanos) Form 20-F for FY2025, filed with the SEC — retrieved in full and parsed.
  https://www.sec.gov/Archives/edgar/data/0000932782/000093278226000006/ck0000932782-20251231.htm
- Ecopetrol S.A. Form 20-F for FY2025, filed 2026-04-30 — retrieved in full and parsed.
  https://www.sec.gov/Archives/edgar/data/1444406/000110465926053172/ec-20251231x20f.htm
- ExxonMobil corporate news releases (Guyana), Chevron newsroom, TotalEnergies press releases
- IEA *Coal 2025* and *Coal Mid-Year Update 2025*
- Cerrejón and Drummond Ltd. own corporate statements
- EIA petroleum import series (annual, US imports by source country), and EIA *Today in Energy*
  (Guyana/Brazil/Argentina crude growth, id=66884)
- **Bank of Guyana, *Annual Report 2025*** — 4.2 MB PDF retrieved and text-extracted in full; the
  only primary source for Guyanese export volumes, values and realised prices by commodity.
  https://bankofguyana.org.gy/bog/images/research/Reports/BOG_Annual_Report_2025.pdf
- API Campeche (federal port administration), Cayo Arcas terminal specification page — opened directly
  and confirmed: two monobuoys of 250,000 and 150,000 TPM, one fixed tower of 140,000 TPM, 2,353 ha
  water area, ~140 km west of the Campeche coast. https://apicampeche.com.mx/puertos/cayo-arcas/

---

# 1. caribbean-colombia

Colombian Caribbean coast: Coveñas (crude export), Cartagena/Mamonal (Reficar + products),
Pozos Colorados near Santa Marta (product imports), Puerto Bolívar in La Guajira (Cerrejón coal),
and Puerto Drummond at Ciénaga (Drummond coal).

## 1.1 What actually moves

### Thermal (steam) coal — the story of the region right now

Colombia's seaborne thermal coal trade is in a structural retreat, and the two Caribbean coal
terminals are where it shows.

| Figure | Value | Year | Source |
|---|---|---|---|
| Colombia thermal coal exports | 59 Mt | 2024 | IEA *Coal Mid-Year Update 2025*, Trade |
| Colombia thermal coal exports, expected change | −11 Mt (≈ −20%) | 2025e | IEA *Coal Mid-Year Update 2025*, Trade |
| World thermal coal trade | **1,180 Mt** | 2024 | IEA *Coal Mid-Year Update 2025*, Trade (re-opened and confirmed 2026-08-19) |
| World thermal coal trade | 1,053 Mt (forecast) | 2026 | IEA *Coal Mid-Year Update 2025*, Trade |
| World thermal coal trade | 1,176 Mt | 2024 | IEA *Coal 2025*, Trade |
| World thermal coal trade | 1,111 Mt (est.) | 2025e | IEA *Coal 2025*, Trade |
| World total coal trade | 1,544 Mt | 2024 | IEA *Coal 2025*, Trade |
| World total coal trade | 1,468 Mt (est., −5%) | 2025e | IEA *Coal 2025*, Trade |

Sources: https://www.iea.org/reports/coal-mid-year-update-2025/trade and
https://www.iea.org/reports/coal-2025/trade

**Colombia's share of world thermal coal trade, 2024: ≈ 5.0%** — computed as 59 Mt / 1,176 Mt, both
from IEA. This is *trade*, which for Colombia is effectively all seaborne, but IEA's denominator
includes overland trade (notably into China and within Europe), so this is an upper-bound estimate of
the seaborne share, not a measured seaborne-share statistic. Colombia's share of **world coal
production** is NOT reported here — IEA's *Coal 2025* Supply chapter gives world production
(9,111 Mt in 2024, expected flat in 2025) but does not break out Colombia. Left null.

**Cerrejón (Glencore 100%)**
- Production **16.8 Mt in 2025**, down from 19.2 Mt in 2024 (−12.5%). Cerrejón's own year-end
  statement: https://www.cerrejon.com/es/grupos-de-interes/medios/ultimas-noticias/Cerrej-n--Balance-2025
- Cause given by the company: "unsustainable prices for seaborne thermal coal". Glencore announced the
  voluntary cut of 5–10 Mt in March 2025.
- Glencore group energy coal 98.0 Mt in 2025 vs 99.6 Mt in 2024 (−1.6 Mt, −2%), and Glencore
  attributes the decline "mainly [to] the voluntary Cerrejón production cuts announced in March 2025,
  partially offset by a stronger performance from the Australian business".
  https://www.glencore.com/media-and-insights/news/full-year-2025-production-report
- Rail/port disruption is now a first-order freight variable: **201 blockades and nine attacks in
  2025, preventing coal movement to Puerto Bolívar for 95 days**; a further 28 blockades and 18 lost
  days in early 2026 (Cerrejón Balance 2025). Force majeure was declared 1 June 2025.
- Contributions in 2025: COP 673bn royalties, COP 78bn departmental/municipal taxes, COP 350bn local
  purchases; >12,400 employees and contractors (Cerrejón Balance 2025).
- Concession runs to 2034; the Petro government has pressed Glencore to open early mine-closure
  planning. Treated here as directional context, not a sourced number.

**Drummond Ltd. (private, Drummond Company Inc., Alabama)**
- 2025: produced **26.36 Mt**, exported **25.15 Mt**, exports −16.7% y/y; largest Colombian producer
  and exporter for the tenth consecutive year.
- 2025 export destinations by share: Netherlands 13.7%, South Korea 12.9%, Taiwan 11.5%,
  Türkiye 10.9%, Chile 7.8%, 20+ countries in total.
- Mines: Pribbenow / La Loma, El Descanso, El Corozo (Cesar). Port: Puerto Drummond, Ciénaga (Magdalena).
  https://drummondltd.com/en/2025-was-a-challenging-year-for-drummond-ltd-and-the-coal-sector-in-colombia-despite-record-consumption-worldwide/

That is the shape of the decline: the two Caribbean coal shippers together moved roughly 42 Mt of
production in 2025 against roughly 47 Mt in 2024, and Cerrejón is the one shrinking hardest.

### Crude oil

Ecopetrol Group (Ecopetrol S.A. FY2025 Form 20-F, filed 2026-04-30):

| Figure | 2025 | 2024 | 2023 |
|---|---|---|---|
| Oil and gas production (mboed) | 745.3 | 745.8 | 736.6 |
| Refinery throughput (bpd) | 420,460 | 416,879 | 422,623 |
| Crude oil export sales (mboed) | 429.1 | 445.9 (implied, −16.8) | — |
| Pipeline volumes, crude (mbd) | 804.1 | 815.2 | 807.0 |
| Pipeline volumes, refined products (mbd) | 298.3 | 303.5 | 305.9 |

Export destinations of Ecopetrol crude, 2025: **Asia 50%, United States 45%** (Ecopetrol 20-F).
Export basket: Castilla blend 237 mboed (55%), Apiay blend 74.9 mboed (17%), Mares blend 29.6 mboed
(7%), Ecopetrol Permian LLC domestic US crudes 41.7 mboed (10%).

US imports of Colombian crude, EIA annual series (thousand b/d): 2020 248 · 2021 180 · 2022 223 ·
2023 202 · 2024 214 · **2025 194**.
https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=MCRIMUSCO2&f=A

Refineries (Ecopetrol 20-F, Table 39, installed capacity vs actual throughput bpd, 2025):
- Barrancabermeja (inland, feeds the coast by pipeline): 250,000 capacity / 224,545 throughput / 90%
- **Cartagena (Reficar, Mamonal): 210,000 capacity / 192,556 throughput / 92%**
- Apiay 2,500 / 1,717; Orito 2,200 / 1,643
- Cartagena processed 70.3 million barrels of crude in 2025 (70.0 in 2024); gross refining margin
  USD 11.9/bbl in 2025 vs USD 9.4/bbl in 2024; exports were 16% of Cartagena's total sales (USD 876m).
- Cartagena fuel oil output 16,870 bpd (2025), diesel 83,775 bpd, gasoline+naphtha 54,190 bpd,
  petcoke 1,047,077 metric tons (2025). Petcoke and fuel oil are the seaborne-relevant streams.

Note the Ecopetrol 20-F capacity of **210,000 bpd** for Cartagena. The older EIA background page still
carries 165,000 b/d post-2016; use the 20-F figure — it is the operator's own 2025 disclosure.

## 1.2 Terminals

Ecopetrol/Cenit hold Colombian government concessions for **four export/import docks: Coveñas,
Tumaco, Pozos Colorados and Cartagena.** Aggregate crude export capacity 2.4 million b/d; refined
product import capacity 0.3 million b/d and crude import capacity 0.3 million b/d. **Crude loading
facilities can load tankers of up to 350,000 DWT**, with 9.9 million barrels of adjacent storage.
Product docks load tankers of 80,000 DWT with up to 1.8 million barrels of storage. (Ecopetrol 20-F,
§3.6.1.2 Export and Import Facilities, as of 31 Dec 2025.)

| Terminal | Country | Role | Commodities | Key figures |
|---|---|---|---|---|
| **Coveñas** (Sucre) | Colombia | Colombia's principal crude export terminal; sea terminus of Ocensa, ODC and Caño Limón–Coveñas | Crude oil (Castilla, Vasconia, Cusiana) | Ocensa segment 3 Vasconia–Coveñas 550 mbd; ODC Vasconia–Coveñas 231 mbd; Caño Limón–Coveñas Ayacucho–Coveñas leg 100 mbd. Loads up to 350,000 DWT via offshore moorings. (Ecopetrol 20-F) |
| **Cartagena / Mamonal** | Colombia | Reficar refinery + its own export/import dock | Crude in; diesel, gasoline, fuel oil, petcoke, propylene out | 210,000 bpd installed, 192,556 bpd throughput 2025; petcoke 1.047 Mt 2025 (Ecopetrol 20-F) |
| **Pozos Colorados** (Santa Marta) | Colombia | Colombia's main clean-products import terminal; head of the 511 km Pozos–Galán products pipeline | Gasoline, naphtha, diesel, jet | Handles ~82% of Colombia's imported refined products. 2025 monobuoy upgrade (US$26m) lifted the maximum cargo from 330,000 bbl / 50,000 DWT to **550,000 bbl / 80,000 DWT**; first LR1, *Cielo di Rotterdam*, discharged 530,000 bbl of gasoline from the US Gulf Coast. New Valeria SPM commissioned Q3 2024. Tank K707 added 323,000 bbl in 2025, terminal now >1.5 million bbl storage. (Ecopetrol news release 3 Jun 2025; Ecopetrol 20-F) |
| **Puerto Bolívar** (La Guajira) | Colombia | Cerrejón's private coal export terminal, end of a company-owned railway from the mine | Thermal coal | 610,000 t coal storage; 15–20 ships/month; direct ship-loading since 1985. Rail to the port blocked for 95 days in 2025. (Cerrejón) |
| **Puerto Drummond** (Ciénaga, Magdalena) | Colombia | Drummond's private coal export terminal serving the Cesar mines | Thermal coal | 25.15 Mt exported 2025 (−16.7% y/y) (Drummond Ltd.) |
| **Tumaco** | Colombia | Pacific-side crude export dock (outside the Caribbean, listed for completeness of the concession set) | Crude oil | One of Ecopetrol's four concession docks (Ecopetrol 20-F) |

## 1.3 Players

| Player | Type | What they do here |
|---|---|---|
| **Ecopetrol S.A.** | NOC (majority Colombian state) | Owns the Cartagena (Reficar) refinery at Mamonal — 210,000 bpd installed, 192,556 bpd run in 2025 — and holds, through Cenit, the concessions for the Coveñas, Cartagena, Pozos Colorados and Tumaco docks. Sold 429.1 mboed of crude for export in 2025, 50% into Asia and 45% to the United States, with Castilla blend at 237 mboed the dominant grade. |
| **Cenit Transporte y Logística de Hidrocarburos** (Ecopetrol subsidiary) | Midstream | Owns 37% of Colombian crude pipeline shipping capacity directly and 84% including interests; 9,064 km of network; operates the Coveñas and Pozos Colorados marine terminals and the 16.5 million bbl of crude storage behind them. Moved 804.1 mbd of crude and 298.3 mbd of products in 2025. |
| **Oleoducto Central S.A. (Ocensa)** | Pipeline JV, Ecopetrol 72.65% indirect | Runs the 848 km Cupiagua–Coveñas trunk that fills the Coveñas loading berths; Vasconia–Coveñas segment 3 rated 550 mbd. This is the pipeline that sets how much crude can be presented for export at Coveñas. |
| **Glencore plc** | Producer / marketer | Sole owner of Cerrejón since 2022 and therefore of Puerto Bolívar. Cut Cerrejón to 16.8 Mt in 2025 from 19.2 Mt, an explicit response to seaborne thermal coal prices; Glencore's own FY2025 report attributes the group's 1.6 Mt energy coal decline mainly to that cut. |
| **Drummond Ltd.** (Drummond Company Inc.) | Producer / terminal owner | Operates Pribbenow/La Loma, El Descanso and El Corozo in Cesar and its own Puerto Drummond at Ciénaga; produced 26.36 Mt and exported 25.15 Mt in 2025, Colombia's largest coal exporter for the tenth straight year. Netherlands, South Korea and Taiwan were its three largest 2025 destinations. |
| **Esenttia S.A.** (Ecopetrol group) | Petrochemicals | Polypropylene producer inside the Mamonal/Cartagena complex; 373,291 t produced in 2025 against 570,000 t capacity (65% utilisation) — the containerised/bagged polymer flow out of Cartagena. |

---

# 2. guyana-suriname

## 2.1 The ramp-up

The Stabroek block, offshore Guyana, is the fastest large upstream ramp in the world today: from
first oil in December 2019 to **900,000 bopd gross on 12 November 2025**.
Source (operator's own release):
https://corporate.exxonmobil.com/locations/guyana/news-releases/11122025-daily-oil-production-hits-900000-barrels-in-guyanas-stabroek-block

**Consortium (Stabroek block):**
- ExxonMobil Guyana Limited — operator — 45%
- Hess Guyana Exploration Ltd. — 30% — now a **Chevron** subsidiary. Chevron completed the Hess
  acquisition on 18 July 2025 after prevailing in the ExxonMobil/CNOOC right-of-first-refusal
  arbitration. https://www.chevron.com/newsroom/2025/q3/chevron-completes-acquisition-of-hess-corporation
- CNOOC Petroleum Guyana Limited — 25%

**FPSOs on station (as of Nov 2025):**

| FPSO | Project | Nameplate | First oil |
|---|---|---|---|
| Liza Destiny | Liza Phase 1 | — (not separately sourced) | Dec 2019 |
| Liza Unity | Liza Phase 2 | — | Feb 2022 |
| Prosperity | Payara | — | Nov 2023 |
| **ONE GUYANA** | Yellowtail | 250,000 bopd | **8 Aug 2025** |

Yellowtail startup: https://corporate.exxonmobil.com/news/news-releases/2025/0808_exxonmobil-guyana-begins-production-at-fourth-offshore-guyana-project

**Sanctioned and pending:**
- Uaru — ~250,000 bopd — 2026
- Whiptail — ~250,000 bopd — 2027
- **Hammerhead — ~150,000 bopd — 2029 — US$6.8bn, sanctioned 22 Sep 2025**; takes installed block
  capacity to ~1.5 million bopd. Committed investment across seven sanctioned projects >US$60bn.
  https://corporate.exxonmobil.com/news/news-releases/2025/0922_exxonmobil-guyana-expands-capacity-with-seventh-offshore-development
- Longtail — under regulatory review; would take the block to ~1.7 million bopd on eight developments.

## 2.2 Guyana's actual export book — primary source

**Bank of Guyana, *Annual Report 2025*** (published 2026), Table VII "Exports of Major Commodities"
and the Balance of Payments chapter. PDF retrieved and text-extracted in full:
https://bankofguyana.org.gy/bog/images/research/Reports/BOG_Annual_Report_2025.pdf

| Commodity | Unit | 2023 | 2024 | **2025** | 2025 value US$m | 2025 avg export price |
|---|---|---|---|---|---|---|
| **Crude oil** | '000 barrels | 141,657 | 224,708 | **260,283** | **17,797.2** | **US$68.38/bbl** (2024: 80.06) |
| **Bauxite** | tonnes | 459,915 | 836,952 | **2,751,759** | 144.1 | US$52.38/t (2024: 113.31) |
| **Rice** | tonnes | 375,219 | 426,479 | **468,730** | 237.5 | US$506.62/t (2024: 597.43) |
| Gold | ounces | 437,060 | 433,156 | 483,765 | 1,617.9 | US$3,344.32/oz |
| Sugar | tonnes | 35,227 | 25,848 | 34,237 | 18.1 | US$529.37/t (2024: 749.41) |
| Timber | cubic metres | 40,137 | 36,859 | 23,352 | 16.1 | US$688.01/m³ |

**Crude oil.** Export volume **260.3 million barrels in 2025**, up **15.8% (+35.6 million bbl)** on
224.7 million in 2024. Earnings **US$17,797.2m**, actually *down* US$193.9m y/y because the average
realised price fell 14.6% to **US$68.38/bbl**. The Bank attributes the volume rise "primarily [to]
the commencement of production from the One Guyana Floating Production Storage and Offloading (FPSO)
vessel, Guyana's fourth FPSO, which began operations in August 2025." Crude oil is >85% of Guyana's
export receipts. Crude **production** was 261.1 million barrels in 2025 vs 225.4 million in 2024
(+15.8%) — i.e. essentially everything produced is exported; Guyana has no refinery.

**Bauxite — the sleeper dry-bulk story.** Export volume more than **tripled**, from 836,952 t (2024)
to **2,751,759 t (2025)**, +1,914,807 t. Production rose from 1.71 Mt to **3.91 Mt**, of which
metal-grade (MAZ) 3,322,695 t (+194.6%), chemical-grade (CGB) 334,282 t and RASC 197,734 t (BoG
Annual Report 2025, Table III / Selected Production Indicators). Realised price halved to
US$52.38/t. In freight terms this is a new **Handysize/Supramax** river-load bulk trade out of the
Demerara, added on top of the crude ramp — and it grew faster in percentage terms than the oil did.

**Rice.** 468,730 t exported in 2025 (+9.9%). Destinations, 2025 vs 2024 (BoG): **Latin America 52.3%**
(from 42.9%), **CARICOM 22.5%** (from 25.1%), **European Union 18.0%** (from 30.9%). The EU share
halving and Latin America taking its place is a genuine change in the voyage pattern for Guyanese rice.

**Sugar.** 34,237 t exported. Destinations 2025: **United States (USA Bulk) 37.7%**, **CARICOM 36.0%**
(from 28.7%).

## 2.3 Where the crude goes — and why it matters to tankers

Guyanese grades are Liza, Unity Gold and Payara Gold — medium-sweet crudes that European refiners
take readily. The freight signature of the trade is now formalised: **S&P Global Platts launched
Suezmax 130,000-mt Guyana–UK Continent and Guyana–Mediterranean dirty tanker assessments effective
1 December 2025**, explicitly reflecting the growing Suezmax crude flow from Guyana to Europe. That
is the single most useful fact for a freight map: this is a **Suezmax, Atlantic-basin, westbound-load
/ eastbound-discharge** trade, not a VLCC trade.
Source note (page returns 403 to automated fetch; identified from S&P Global's own subscriber-note
URL and title):
https://www.spglobal.com/energy/en/pricing-benchmarks/our-methodology/subscriber-notes/120125-platts-launches-suezmax-guyana-uk-continent-mediterranean-dirty-tanker-assessments-dec-1
— **flagged as not fully verified** (see `unverified`).

Destination split for **crude** is **not** given in the Bank of Guyana Annual Report 2025 (it reports
value and volume but no country table for oil), and is therefore left null in the structured output.
The qualitative pattern reported by trade press (Europe the dominant destination, Netherlands and
Panama appearing large as transhipment points, Asian cargoes appearing for the first time in 2025) is
recorded as context only. Note the contrast: BoG *does* give destination shares for rice and sugar
(see 2.2), so the absence for crude is a genuine gap in the source, not an oversight here.

Cross-check on the production side: **EIA** estimates Guyana averaged **750,000 b/d in 2025**, with
"more than 900,000 b/d on average in November", forecasts a **+140,000 b/d** average increase in 2026
on the Uaru startup, and expects Guyana to **surpass 1.0 million b/d in 2027**.
https://www.eia.gov/todayinenergy/detail.php?id=66884

## 2.4 Suriname — the next FPSO

**GranMorgu, Block 58**, operated by TotalEnergies:
- FPSO capacity **220,000 bopd**, investment **≈ US$10.5bn**, **first oil 2028**
- Develops the Sapakara and Krabdagu discoveries, ~150 km offshore, recoverable >750 million barrels
- TotalEnergies 50% (operator), APA Corporation 50%; Staatsolie has stated its intent to take up to 20%
- FID announced 1 October 2024
https://totalenergies.com/news/press-releases/suriname-totalenergies-announces-final-investment-decision-granmorgu

Until 2028 Suriname contributes essentially nothing to seaborne crude volume; it matters to this
region as forward capacity, and as project cargo / offshore support traffic through Paramaribo.

## 2.5 Terminals

Guyana has **no crude export terminal on land**. All Stabroek crude leaves by offloading from the
FPSOs to shuttle tankers offshore. This is a genuinely unusual region for a port-based freight model
and should be represented as offshore loading points, not berths. The *dry* trades — bauxite, rice,
sugar — do use river berths, on the Demerara and Berbice, with the shallow-draft limits that implies.

| "Terminal" | Country | Role | Commodities |
|---|---|---|---|
| ONE GUYANA FPSO (Yellowtail) | Guyana | Offshore production + storage + tandem offloading to shuttle tankers; 250,000 bopd nameplate, first oil 8 Aug 2025 | Crude (Yellowtail stream) |
| Prosperity FPSO (Payara) | Guyana | Offshore loading point, first oil Nov 2023 | Crude — Payara Gold |
| Liza Unity FPSO (Liza Ph 2) | Guyana | Offshore loading point, first oil Feb 2022 | Crude — Unity Gold |
| Liza Destiny FPSO (Liza Ph 1) | Guyana | Offshore loading point, first oil Dec 2019 | Crude — Liza |
| **Linden / Demerara River bauxite loading (Bosai)** | Guyana | River loading point for the Linden bauxite mine — origin of the 2.75 Mt exported in 2025 | Bauxite (metal-grade MAZ, chemical-grade CGB, RASC) |
| **Port of Vreed-en-Hoop (VEHSI)** | Guyana | SURF (subsea umbilicals, flowlines, risers) shore base on the West Bank Demerara, commissioned Jan 2025, built for ExxonMobil Guyana; >50 acres, JV of NRG Holdings Inc. and Jan De Nul. Project/offshore-support cargo, not commodity export. | Project cargo, offshore supply, subsea equipment |
| Port Georgetown | Guyana | General cargo, containers, rice and sugar loading, project/offshore supply traffic serving the Stabroek campaign | Containers, rice, sugar, project cargo, fuel |
| GranMorgu FPSO (from 2028) | Suriname | Future offshore loading point, 220,000 bopd | Crude |

## 2.6 Players

| Player | Type | What they do here |
|---|---|---|
| **ExxonMobil Guyana Limited** | Operator, 45% Stabroek | Operates all four producing FPSOs — Liza Destiny, Liza Unity, Prosperity and ONE GUYANA — and sanctioned Hammerhead (US$6.8bn, 150,000 bopd, 2029) in September 2025. Announced the 900,000 bopd gross block milestone on 12 Nov 2025. |
| **Chevron Corporation** (via Hess Guyana Exploration Ltd.) | 30% Stabroek partner | Acquired the Stabroek 30% by completing the Hess takeover on 18 July 2025, after the ExxonMobil/CNOOC ROFR arbitration went against ExxonMobil. Chevron now lifts and markets 30% of Stabroek equity crude. |
| **CNOOC Petroleum Guyana Limited** | 25% Stabroek partner | Holds 25% of Stabroek; was a party to the right-of-first-refusal arbitration over the Hess stake. Its equity barrels are the main structural channel by which Guyanese crude could move to Asia. |
| **SBM Offshore** | FPSO contractor | Built and operates the Stabroek FPSO fleet including ONE GUYANA for Yellowtail; also building the GranMorgu FPSO for TotalEnergies in Suriname. (Contractor role widely documented; specific contract terms not sourced to a primary filing here — see `unverified`.) |
| **TotalEnergies SE** | Operator, Block 58 Suriname, 50% | Took FID on GranMorgu on 1 Oct 2024: a 220,000 bopd FPSO, ≈US$10.5bn, first oil 2028, developing Sapakara and Krabdagu 150 km offshore. |
| **APA Corporation** | 50% Block 58 partner | Non-operating half of Block 58 alongside TotalEnergies in the GranMorgu development. |
| **Staatsolie Maatschappij Suriname N.V.** | Suriname NOC | Announced its intent to exercise the option to take up to 20% of the GranMorgu development. |
| **Government of Guyana / Guyana Revenue Authority** | Host state | Takes profit oil and royalty in kind from Stabroek; the state's lifted cargoes are marketed separately and are a distinct seaborne flow from the consortium's. (Marketing arrangements not sourced to a primary document here — see `unverified`.) |
| **Bosai Minerals Group Guyana Inc.** | Bauxite producer | Operates the Linden bauxite mine on the Demerara River and its river loading terminal — the source of the step-change in Guyana's bauxite trade: national exports went from 836,952 t (2024) to 2,751,759 t (2025) and metal-grade (MAZ) production alone from 1.13 Mt to 3.32 Mt (Bank of Guyana Annual Report 2025). Bosai's specific tonnage share is **not** separately disclosed in the BoG report — see `unverified`. |
| **Vreed-en-Hoop Shorebase Inc. (VEHSI)** — NRG Holdings Inc. / Jan De Nul JV | Port operator / offshore logistics | Built and operates the Port of Vreed-en-Hoop on the West Bank Demerara, commissioned January 2025 under a 2022 contract with ExxonMobil Guyana, as the SURF shore base — subsea equipment storage, inspection, repair and fabrication — for the Stabroek campaign. This is where the offshore-support and project-cargo traffic of the region lands. |
| **Bank of Guyana** | Host-state statistical authority | Publishes the only primary series for Guyanese export volumes and prices by commodity (Annual Report 2025, Table VII), including the crude figure of 260,283 thousand barrels at US$68.38/bbl for 2025. Every Guyana volume in this dossier traces to it. |

---

# 3. mexico-east-coast

## 3.1 The central fact: Mexico is exporting far less crude

Pemex's own FY2025 Form 20-F is unambiguous. **Crude oil exports fell 28.0%, from 806.1 thousand
b/d in 2024 to 580.6 thousand b/d in 2025**, and Pemex states the reason directly: "lower
availability of crude oil by Pemex and from increased crude oil processing and consumption by the
National Refining System."

### Crude exports by grade (thousand b/d, Pemex 20-F FY2025, PMI operating statistics)

| Grade | API | 2025 | 2024 | 2023 | 2022 | 2021 |
|---|---|---|---|---|---|---|
| Maya | 21.0–22.0 | **366.0** (63.0%) | 462.8 | 571.9 | 639.5 | 796.8 |
| Isthmus | 32.0–33.0 | 114.8 (19.8%) | 231.4 | 420.5 | 289.5 | 181.4 |
| Olmeca | 38.0–39.0 | 74.3 (12.8%) | 42.6 | 15.4 | — | — |
| Zapoteco | 29.0–29.9 | 14.2 (2.5%) | 55.1 | 8.1 | — | — |
| Altamira | 16.0–17.5 | 11.3 (1.9%) | 14.2 | 16.9 | 17.5 | 18.5 |
| **Total** | | **580.6** | **806.1** | **1,032.8** | **953.2** | **1,018.3** |

### Crude exports by destination (thousand b/d, Pemex 20-F FY2025)

| Destination | 2025 | share | 2024 | share |
|---|---|---|---|---|
| United States & Canada | 343.8 | 59.2% | 458.6 | 56.9% |
| Europe | 157.1 | 27.1% | 176.7 | 21.9% |
| Asia | 79.7 | 13.7% | 169.7 | 21.0% |
| Central & South America | — | — | 1.1 | 0.2% |

PMI had **14 customers in six countries** as of 31 Dec 2025.
Realised prices 2025: Maya US$59.85/bbl, Isthmus US$64.03, Olmeca US$62.61, Altamira US$57.63;
weighted average US$61.11/bbl (2024: US$70.57).
Total crude export value fell from US$20,819.8m (2024) to US$12,951.1m (2025), −37.8%.

Cross-check from the buying side: **EIA annual US crude imports from Mexico** (thousand b/d):
2020 656 · 2021 583 · 2022 637 · 2023 733 · 2024 464 · **2025 383**.
https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=MCRIMUSMX2&f=A

### Other seaborne-relevant flows (thousand b/d, Pemex 20-F FY2025)

| Flow | 2025 | 2024 | change |
|---|---|---|---|
| Fuel oil **exports** | 132.9 | 203.9 | −34.8% |
| Petroleum coke exports | 17.1 | 2.8 | +510.7% |
| Diesel exports | 13.0 | 2.8 | +364.3% |
| Diluent exports | 13.2 | 13.5 | −2.2% |
| **Gasoline imports** | 337.3 | 397.5 | −15.1% |
| Diesel imports | 81.2 | 137.5 | −40.9% |
| Jet fuel imports | 52.1 | 59.2 | −12.0% |
| LPG imports | 83.7 | 82.1 | +1.9% |
| Natural gas imports (mmcfd) | 843.1 | 737.7 | +14.3% |

The clean-products import leg is the counter-flow that keeps Gulf–Mexico MR/LR tanker demand alive
even as the crude export leg shrinks — and it too is shrinking now as Olmeca ramps.

## 3.2 Production and the Olmeca effect

- **Crude oil production 1,618.5 thousand b/d in 2025**, down 7.0% from 1,741.1 thousand b/d in 2024
  (Pemex 20-F). Declines at Zaap, Quesqui, Xanab, Tupilco Profundo and Pokche; weather disrupting
  offshore continuity and delays completing high-complexity wells.
- **Ku-Maloob-Zaap remains the single largest producer: 530.5 thousand b/d in 2025, 32.8% of Pemex
  crude.** KMZ is heavy sour and is the physical origin of most Maya barrels loaded at Cayo Arcas.
- Litoral de Tabasco second at 277.4 thousand b/d (17.1%).
- Integral Yaxché, 14 km from the Dos Bocas Maritime Terminal, produced 64.5 thousand b/d in 2025.

**Olmeca refinery, Dos Bocas, Paraíso, Tabasco** (Pemex 20-F FY2025):
- First processing train started February 2025; second train May 2025; both ran continuously with
  gradual increases through the year. Pemex states construction and start-up projects have concluded
  and the refinery "has been fully operational since February 2025".
- Pemex now owns and operates **seven refineries: Cadereyta, Madero, Minatitlán, Olmeca, Salamanca,
  Salina Cruz and Tula.**
- **National Refining System crude runs rose to 1,013.8 thousand b/d in 2025 from 905.6 thousand b/d
  in 2024 (+11.9%)**; refined product output 1,022.1 thousand b/d (+11.9%).
- System-wide **atmospheric distillation capacity jumped from 1,640.0 to 1,730.0 thousand b/d** at
  31 Dec 2025, coking from 155.8 to 285.8, hydrotreatment from 1,230.0 to 1,580.0, vacuum distillation
  from 772.2 to 948.2 — Pemex notes the 2025 column "includes the capacity of the Olmeca refinery in
  Dos Bocas, as well as an update to the nominal distillation capacity of each refinery".

Pemex does **not** disclose Olmeca's own crude runs as a separate line in the 20-F. The widely quoted
340,000 b/d design capacity and the ~320,000 b/d late-Dec-2025/early-Jan-2026 peak are trade-press
figures and are **not** carried as sourced values here.

That is the causal chain the region turns on: +108.2 thousand b/d of extra domestic crude runs and
−122.6 thousand b/d of crude production together explain the −225.5 thousand b/d fall in exports.

## 3.3 Terminals

Pemex reports **five maritime terminals**, 73 storage and distribution terminals, 11 LPG terminals and
11 dock operation and maintenance facilities as of 31 Dec 2025. In 2025, **198.7 thousand b/d of crude
was delivered to the export terminals**, while 1,091.7 thousand b/d of crude went to the National
Refining System through Nuevo Teapa and TASP Pajaritos. Pemex also owns 16 refined-product tankers.

| Terminal | Country | Role | Commodities | Key figures |
|---|---|---|---|---|
| **Cayo Arcas** (offshore Campeche) | Mexico | Mexico's principal crude export loading terminal — offshore monobuoys, no land berth | Crude (Maya primarily) | Two monobuoys rated 250,000 and 150,000 DWT plus one fixed loading tower rated 140,000 DWT; 2,353 ha water area; ~140–150 km offshore from Campeche. (API Campeche, the federal port administration: https://apicampeche.com.mx/puertos/cayo-arcas/) |
| **Dos Bocas Maritime Terminal** (Paraíso, Tabasco) | Mexico | Crude receiving/loading terminal adjacent to the Olmeca refinery; also the products-out gate for Olmeca | Crude, refined products | Pemex is investing in the "Marine Terminal Dos Bocas – CCC Palomas Corridor" (Ps.668m in 2025, Ps.756m budgeted 2026). (Pemex 20-F) |
| **Pajaritos / TASP Pajaritos** (Coatzacoalcos, Veracruz) | Mexico | Crude and petrochemical marine terminal; one of the two systems feeding the refining system | Crude, petrochemicals | With Nuevo Teapa, moved 1,091.7 thousand b/d of crude to refineries in 2025. (Pemex 20-F) |
| **Nuevo Teapa** (Veracruz) | Mexico | Crude receiving/distribution hub linking Campeche production to the inland refineries | Crude | As above (Pemex 20-F) |
| **Salina Cruz** (Oaxaca — Pacific) | Mexico | Pacific-side refinery and terminal; listed because Isthmus/Zapoteco export barrels have moved through it | Crude, products | 20-F lists Salina Cruz among the seven refineries; MXB SC ("Zapoteco") crude named for it |
| **Deer Park Refining LP** (Texas, US) | United States | Pemex-owned US refinery — a captive destination for Maya, and the reason a share of "exports to the United States" is intra-group | Crude in, products out | Wholly owned by Pemex; core activity is sale of refined products to third parties (Pemex 20-F) |

## 3.4 Players

| Player | Type | What they do here |
|---|---|---|
| **Petróleos Mexicanos (Pemex)** | NOC | Produced 1,618.5 thousand b/d of crude in 2025 and cut exports 28% to 580.6 thousand b/d as the National Refining System took an extra 108.2 thousand b/d. Owns and operates the Cayo Arcas, Dos Bocas, Pajaritos and Nuevo Teapa marine terminals and the seven-refinery system including Olmeca. |
| **PMI Comercio Internacional (PMI)** | Pemex trading arm | Sole marketer of Pemex crude exports. Had 14 customers in six countries at 31 Dec 2025; sold 343.8 thousand b/d to the US and Canada, 157.1 to Europe and 79.7 to Asia in 2025; realised a weighted average US$61.11/bbl. All the tables above are PMI operating statistics. |
| **Pemex Exploration and Extraction (Ku-Maloob-Zaap business unit)** | Upstream asset | Produced 530.5 thousand b/d in 2025, 32.8% of Pemex crude, plus 839.1 mmcfd of gas. The heavy sour barrels that make up 63% of the export slate and load at Cayo Arcas come predominantly from here. |
| **Olmeca refinery (Pemex Industrial Processes)** | Refinery | 2 x crude trains started February and May 2025 at Dos Bocas; the direct cause of the +11.9% jump in national crude runs and, with declining production, of the collapse in Maya export availability. Its startup also drove Pemex's 14.3% increase in natural gas imports through higher self-consumption. |
| **Deer Park Refining Limited Partnership** | Pemex-owned US refinery | Wholly Pemex-owned refinery on the Houston Ship Channel; it converts part of the "US and Canada" export column into an intra-group flow rather than an arm's-length sale, and is a structural anchor for the Campeche–US Gulf Aframax/Suezmax trade. |
| **Administración Portuaria Integral de Campeche (API Campeche)** | Federal port authority | The federal administration that publishes Cayo Arcas' physical specification: two monobuoys of 250,000 and 150,000 DWT and a fixed tower of 140,000 DWT across a 2,353 ha water area. It defines the maximum tanker size that can lift Mexican crude. |

---

# Confidence and gaps

Everything above marked with a table figure carries a value, a unit, a reference year and a source URL
that was opened. The following are the honest gaps.

**Not verified / left null:**
1. Colombia's share of **world coal production** — IEA *Coal 2025* Supply gives world production
   (9,111 Mt, 2024) but does not break out Colombia. No USGS equivalent for coal.
2. Colombia's share of **world seaborne** coal exports as a measured statistic — only IEA's *trade*
   figure exists (59 Mt of 1,176 Mt thermal trade in 2024 ≈ 5.0%), and IEA trade includes overland.
   UNCTAD *Review of Maritime Transport* was not opened for this run.
3. **Cerrejón 2024 production (19.2 Mt)** appears in Cerrejón/Glencore-derived reporting but the
   FY2025 Glencore production report PDF would not parse and the HTML page does not carry an asset-level
   coal table. Treated as medium confidence.
4. ~~Guyana's 2025 crude export volume~~ — **RESOLVED**. Bank of Guyana *Annual Report 2025*
   Table VII: 260,283 thousand barrels exported in 2025, US$17,797.2m, US$68.38/bbl. Crude
   **destination split remains null** — BoG gives destination shares for rice and sugar but not for
   crude oil, and no other primary source was found. The frequently repeated "Netherlands and Panama
   as transhipment hubs, Europe dominant" is trade press only and is not carried as a value.
5. **Individual FPSO nameplates for Liza Destiny, Liza Unity and Prosperity** — only ONE GUYANA's
   250,000 bopd is sourced (ExxonMobil release, confirmed twice). The 900,000 bopd gross block figure
   and the "eight developments / 1.7 million bopd by 2030" statement are ExxonMobil's own. Individual
   vessel nameplates left null.
5a. **Bosai Minerals Group's own bauxite tonnage** — the national figures (2,751,759 t exported,
   3.91 Mt produced in 2025) are Bank of Guyana; Bosai's share of them is not disclosed in any primary
   document opened. The "3 Mt/yr Linden expansion" and "20 km conveyor to the Bosai Terminal" are
   trade-press and ministerial statements, not company filings, and are not carried as values.
6. **The Platts Suezmax Guyana–UKC / Guyana–Med assessment launch (1 Dec 2025)** — the S&P Global
   subscriber-note page returns 403 to automated retrieval. The URL and title are consistent and the
   fact is reported as low-confidence pending direct confirmation.
7. **SBM Offshore's contracts** for the Stabroek FPSOs and GranMorgu — not sourced to a primary filing.
8. **Guyana state profit-oil marketing arrangements** — not sourced to a primary document.
9. **Olmeca refinery's own crude runs and nameplate** — Pemex does not disclose them separately in the
   FY2025 20-F. The 340,000 b/d design figure and the ~320,000 b/d peak are trade press only and are
   not carried as values.
10. **Coveñas and Puerto Bolívar annual throughput tonnages/volumes** — neither Ecopetrol nor Cerrejón
    publishes a terminal-level annual throughput. Only capacity and pipeline-segment figures exist.
11. **Puerto Bolívar berth/draft/shiploader rate** — Cerrejón's own page gives storage and ship counts
    but no berth specification; the frequently cited 40 Mt/yr capacity is from a non-primary source and
    is not carried.
12. **Pozos Colorados' "82% of Colombia's imported refined products"** is Ecopetrol's own claim in a
    news release, not an audited figure; carried as medium confidence.

**Dated figures (reference year <= 2023):** none of the headline figures. All principal production,
export, throughput and capacity numbers above are for FY2025 or, where noted, 2024. The EIA Colombia
background page (Barrancabermeja 250,000 b/d, Ocensa 590,000 b/d, Caño Limón–Coveñas 220,000 b/d) is
superseded in this dossier by Ecopetrol's own FY2025 20-F figures, which differ — 210,000 bpd for
Cartagena, 745 mbd for Ocensa segment 2 — and the 20-F figures are used.
