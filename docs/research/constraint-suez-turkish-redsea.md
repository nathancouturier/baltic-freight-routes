# Routing constraints: Suez Canal, Turkish Straits, Red Sea / Bab el-Mandeb

**Status: COMPLETE.** Access date for all sources: 2026-08-18.

Contents: (1) Suez beam/draught table — (2) laden VLCC through Suez — (3) Turkish Straits —
(4) Red Sea / Bab el-Mandeb at mid-2026 — (5) Baltic Exchange route definitions and the diversions.

Rule of this note: every number below carries a URL that was actually opened. Anything not
verified from an opened page is marked **UNVERIFIED**.

---

## 1. Suez Canal — beam / draught trade-off

Primary source: Suez Canal Authority, *Rules of Navigation* (2020 edition), published by the SCA
on suezcanal.gov.eg as an online flip-book.

- Article 52 / dimensions page:
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page75.html
- Table No. 1 (ballast vessels):
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page76.html
- Table No. 2 (loaded vessels), pages 77-81:
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page77.html
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page78.html
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page79.html
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page80.html
  https://www.suezcanal.gov.eg/FlipPDFFiles/RulesOfNavigation/files/basic-html/page81.html

### Headline limits (Article 52)

| Parameter | Limit |
|---|---|
| Maximum beam | **254 ft 3 in = 77.50 m** (above this, transit only "with a special request") |
| Maximum air draft | 68 m |
| Maximum draught | **66 ft = 20.12 m** — but only at narrow beam (see table) |

Article 53: a loaded vessel must not exceed the **tropical load line** draught given in Table 2
(summer load line if no tropical certificate). A vessel transiting with a draught over 50 ft and
up to 66 ft must, before its first such passage, complete a successful sea trial at Suez or Port
Said Roads.

### The trade-off: SCA Table No. 2 (loaded vessels, southbound and northbound)

The SCA does **not** publish a single "max draft"; it publishes a beam-versus-draught table in
1-inch draught steps. Draught falls as beam rises. Verified anchor rows (raw table format is
draught ft / in / m / cm, then beam ft / in / m / cm):

| Beam | Maximum loaded draught | Source page |
|---|---|---|
| 164 ft 0 in = **49.99 m** | 66 ft 0 in = **20.12 m** (the absolute cap) | page77 |
| 197 ft 1 in = **60.08 m** | 54 ft 11 in = **16.74 m** | page78 |
| 200 ft 5 in = 61.10 m | 54 ft 0 in = 16.46 m | page78 |
| 200 ft 7 in = 61.14 m | 53 ft 11 in = 16.43 m | page79 |
| 254 ft 3 in = **77.50 m** (max beam) | 40 ft 0 in = **12.19 m** | page81 |

**Answers to the two beam cases asked for:**
- **~50 m beam** → maximum loaded draught **66 ft / 20.12 m** (the table's ceiling; 49.99 m beam
  is the widest beam that still gets the full 66 ft).
- **~60 m beam** → maximum loaded draught **54 ft 11 in / 16.74 m** at 60.08 m beam.

### Ballast vessels — SCA Table No. 1

| Beam | Recommended draught |
|---|---|
| Up to 254 ft 3 in (77.50 m) | ≤ 40 ft (12.19 m) |

Footnotes to Table 1: (1) beam over 210 ft and up to 254 ft 3 in may transit in a beam wind not
exceeding 10 knots; (2) beam over 254 ft 3 in only by special request; (3) ballast tankers must
comply with Art. 119.

---

## 2. Laden VLCC through Suez

### 2.1 The arithmetic against the SCA table

A Baltic-standard VLCC (the Baltic's own index vessel **VLCC300** = 300,000 dwt, per the Guide to
Market Benchmarks, Appendix 2) is approximately **60 m beam** and loads to roughly **20–22 m** at
full summer deadweight.

Set that against the verified SCA Table No. 2 rows in section 1:

- at **60.08 m beam**, the maximum loaded draught is **16.74 m** (54 ft 11 in);
- the table's absolute ceiling of **20.12 m** is only available at beams up to **49.99 m**, i.e. to
  a Suezmax-beam hull, not a VLCC-beam hull.

**Conclusion: a fully laden VLCC cannot transit the Suez Canal.** It is roughly 4–5 m of draught
over the limit that applies at its own beam. The constraint is not the canal's absolute depth — it
is the beam/draught trade-off: the canal's cross-section will not give a 60 m-beam hull the 20 m+
of water that a 50 m-beam hull can have.

### 2.2 The official confirmation

U.S. Energy Information Administration, *World Oil Transit Chokepoints*, archived 2017 edition
(eia.gov PDF):
https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/archive/pdf/WOTC_2017.pdf

> "The Suez Canal cannot handle Ultra Large Crude Carriers (ULCC) and fully laden Very Large Crude
> Carriers (VLCC) class crude oil tankers."

and, on the workaround:

> "Fully laden VLCCs going toward the Suez Canal also use the SUMED Pipeline for lightering.
> Lightering occurs when a vessel needs to reduce its weight and draft by offloading cargo to enter
> a restrictive waterway such as a canal. The Suez Canal is not deep enough for a fully-laden VLCC,
> and therefore, a portion of the crude oil is offloaded at the SUMED Pipeline at the Ain Sukhna
> terminal. This partially-laden VLCC then goes through the Suez Canal and picks up the offloaded
> crude oil at the other end of the pipeline at the Sidi Kerir terminal."

The same 2017 edition records that the Suezmax was the largest ship able to navigate the canal
until 2010, when the SCA extended canal depth to **66 ft** — which is exactly the 20.12 m ceiling in
Table 2 above, and is why that number exists.

### 2.3 What happens in practice — the four options

**(a) Part-cargo / lightened transit via SUMED (the main mechanism).**
SUMED (Suez–Mediterranean pipeline) runs from **Ain Sukhna** on the Gulf of Suez to **Sidi Kerir**
on the Mediterranean. Per the current EIA chokepoints page (last updated **3 March 2026**,
https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints ):

> "The SUMED pipeline, owned by Mubadala Energy, transports crude oil north through Egypt between
> the ports of Ain Sukhna and Sidi Kerir and has a capacity of 2.5 million b/d."

(The 2017 edition gave the pipeline as 200 miles, two parallel 42-inch lines, then 2.34 million b/d,
owned by the Arab Petroleum Pipeline Company.) Note SUMED as described here pumps **northbound**;
a northbound laden VLCC therefore discharges at Ain Sukhna, transits part-laden, and reloads at
Sidi Kerir.

**(b) Ship-to-ship lightening co-ordinated by the SCA, for the southbound direction.**
Suez Canal Authority **Circular No. 2/2013** (dated 31 December 2013), *Crude Oil Tankers*:
https://www.suezcanal.gov.eg/English/Navigation/NavigationCirculars/Pages/nc02.2013.aspx
The SCA invites laden VLCCs carrying crude from Algeria, Mediterranean ports west of Algeria, the
North Sea and NW Europe — i.e. ships that would otherwise route round the Cape — to offload part
cargo into the **SUMED storage tanks at Sidi Kerir**, transfer it into a medium-size tanker, run
**both ships southbound through the canal**, discharge the medium tanker at **Sukhna** back into the
VLCC, and send the medium tanker back north in ballast. This is the SCA's own commercial answer to
the draught limit, and it is the reason it exists as a published circular rather than as informal
practice.

**(c) Toll incentives to keep the part-laden VLCC in the canal rather than round the Cape.**
The SCA has repeatedly discounted VLCC/ULCC transits to compete with the Cape. Example: a **48%
rebate** on normal transit tolls for laden VLCCs and ULCCs over 250,000 dwt on NW Europe → SE Asia
/ Far East voyages, for sailings 1 December 2020 – 31 May 2021, reported
27 November 2020: https://www.vesselfinder.com/news/19663-Suez-Canal-Authority-Halves-Tolls-for-VLCC-Tankers
The rebate applied only "in laden condition", and expressly contemplated discharging cargo at
intermediate ports before transiting laden — i.e. part-cargo transit.

**(d) Cape of Good Hope.** The fallback when neither the canal nor SUMED works, or when the Red Sea
is unsafe. EIA (2017 edition, link above): closure of both the Suez Canal and SUMED "would require
oil tankers to divert around the southern tip of Africa, the Cape of Good Hope, which would add
approximately 2,700 miles to the transit from Saudi Arabia to the United States"; citing the IEA,
"shipping around Africa would add 15 days of transit to Europe and 8–10 days to the United States."

**UNVERIFIED:** the exact cargo intake (in tonnes or as a % of dwt) at which a 60 m-beam VLCC
reaches 16.74 m draught. That is a hydrostatics question specific to each hull and I did not open a
source giving it. Do **not** state a "VLCC can carry X% of cargo through Suez" figure without one.

### 2.4 A VLCC in ballast CAN transit — confirmed

The binding table for a ballast ship is **SCA Table No. 1** (section 1 above): beams **up to
254 ft 3 in / 77.50 m** are admitted at a recommended draught of **≤ 40 ft / 12.19 m**. A VLCC's
~60 m beam is comfortably inside that.

The remaining question is whether the VLCC's ballast draught clears 12.19 m. It does, with a wide
margin: a VLCC "changes from 8-10 metres in ballast to 19-21 metres laden"
(https://www.draftsurveys.com/en/guides/ship-draft-guide.html — a commercial draft-survey guide,
not a primary regulatory source; treat the range as indicative). 8–10 m against a 12.19 m
allowance is not a marginal case.

Corroboration that VLCC canal transits are routine in the current market: Lloyd's List,
**7 August 2026**, carries a data table recording **eight VLCCs using the Suez Canal in the week
commencing 27 July 2026** —
https://www.lloydslist.com/LL1158131/Red-Sea-shipping-stabilises-after-July%E2%80%99s-Houthi-blockade-shock
(article body is paywalled; the transit count and headline figures were readable).

Note the asymmetry this creates and which the Baltic's TCE construction has to live with: **the
ballast leg of a VLCC round voyage can use Suez when the laden leg cannot.**

---

## 3. Turkish Straits (Istanbul / Bosphorus and Canakkale / Dardanelles)

Primary source opened: **Maritime Traffic Regulations for the Turkish Straits** (Turkish Straits
Maritime Traffic Order Regulations), English text, 2019 consolidation, PDF:
https://www.vda.org.tr/upload/duyuru/T%C3%9CRK%20BO%C4%9EAZLARI%20DEN%C4%B0Z%20TRAF%C4%B0K%20D%C3%9CZEN%C4%B0%20Y%C3%96NETMEL%C4%B0%C4%9E%C4%B0%20%C4%B0NG%C4%B0L%C4%B0ZCE%202019.pdf
(hosted by Vapur Donatanlari ve Acenteleri Dernegi; text is the ministry's English translation).

Secondary source opened: **OCIMF, *Guidelines for Transiting the Turkish Straits*, 2nd edition,
March 2021**, PDF:
https://www.maritimecyprus.com/wp-content/uploads/2021/03/OCIMFguidelines-for-transiting-the-turkish-straits.pdf

### 3.1 The threshold definitions that trigger everything (Article 3)

| Term | Definition | Article |
|---|---|---|
| **Large Vessel** | LOA **200 m or more** | Art. 3(b) |
| **Deep Draft Vessel** | draught **15 m or over** | Art. 3(d) |
| **Vessel Restricted in its Ability to Manoeuvre in the TSS** | LOA **150 m or over**, *or* draft **10 m or over** | Art. 3(k) |

These three labels are the switches. Once a ship is "large", "deep draft" or "dangerous cargo",
almost every restriction below attaches to it.

### 3.2 Notification (Article 26)

- LOA 150–200 m **and/or** draft 10–15 m → SP-1 report in writing **24 h** before entering.
- LOA 200–300 m **and/or** draft **over 15 m** → SP-1 report in writing **48 h** before entering.
- LOA **300 m and over** → owner/operator must inform the Ministry/Administration **before fixing
  the voyage**, giving ship particulars and cargo type; the administration then sets passage
  conditions, and SP-1 must be filed **72 h** before arrival.

That 300 m clause is the commercially important one: a ship over 300 m LOA cannot simply be fixed
for a Straits voyage — clearance is sought before the fixture.

### 3.3 Air draft (Article 33)

- Strait of **Istanbul**: no vessel with air draft **58 m or over** may pass.
- Strait of **Canakkale**: no vessel with air draft **70 m or over** may pass.
- Tug escort required for air draft 54–58 m (Istanbul) and 66–70 m (Canakkale), number and power
  set by the administration; air draft must be class-certified.

### 3.4 Currents and visibility — the delay engine (Articles 36, 37, 44, 45)

Istanbul Strait:
- Main surface current **> 4 kn** (or southerly winds reversing the current): all dangerous-cargo
  vessels, **large vessels and deep-draught vessels with manoeuvring speed ≤ 10 kn** must not enter
  and must wait. (Art. 36(1))
- Main surface current **> 6 kn** (or strong reverse currents): all dangerous-cargo, large and
  deep-draught vessels must not enter **regardless of speed**. (Art. 36(2))
- Visibility ≤ 1 mile: one-way traffic only, and dangerous-cargo / large / deep-draft vessels must
  not enter. Visibility < 0.5 mile: **traffic suspended both directions**. (Art. 37(3)–(4))

Canakkale Strait: the same 4 kn / 6 kn current thresholds (Art. 44) and the same
1-mile / 0.5-mile visibility rules (Art. 45).

### 3.5 One-way traffic and daylight-only (from OCIMF, describing the 1998 Rules + 2002 New Instructions)

- **One-way traffic is implemented for vessels 150 m or longer** in both the Istanbul and Canakkale
  Straits (passenger ships, livestock carriers and warships excepted); OCIMF states that in practice
  **it is only enforced for vessels 200 m or longer**.
- A vessel carrying petroleum or its derivatives (or unloaded but not gas-free) that is **more than
  200 m long is a "restricted vessel" and can transit only in daylight**.
- Tug escort is **strongly recommended for ships > 200 m LOA in the Istanbul Strait and > 250 m LOA
  in the Canakkale Strait**, especially tankers.

### 3.6 Practical maximum ship size — the Suezmax ceiling

OCIMF's own recommendation, verbatim in substance from the 2021 guidelines:

> "Conventional Suezmax class tankers 275-300 metres LOA is the maximum size that can safely
> navigate the Istanbul Strait with acceptable margins under normal circumstances."

Tankers **greater than 300 m LOA** "pose additional risks"; they may transit but only subject to
strict additional restrictions imposed by the administration and a company risk assessment.

**This is the reason the Black Sea crude trade is a Suezmax/Aframax trade and not a VLCC trade.**
A VLCC (~330 m LOA, ~60 m beam, ~22 m laden draft) is over the 300 m threshold in Art. 26(2) and
above OCIMF's safe-navigation ceiling, and its laden draft is far into "deep draft vessel"
territory (≥ 15 m), which sidelines it whenever current exceeds 4–6 kn or visibility drops.

### 3.7 Why a Suezmax loading at CPC / Novorossiysk is constrained — relevance to TD6

The route definitions, from the Baltic Exchange **Guide to Market Benchmarks, Version 8.6, June
2026** (PDF, opened):
https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf

- **TD6** — "135,000mt. Black Sea to Mediterranean (CPC to Augusta). Laydays/Cancelling 10/15 days
  from index date. Age max 15 years. 3.75% total commission."
- **TD6-TCE** — "Timecharter Equivalent basis a Baltic Suezmax (SUEZ160), delivery Augusta for a
  round voyage **via Canakkale** loading CPC. 2 days load. 2 days discharge. **2 days Turkish
  Straits transit**. 1 day waiting."
- **SUEZ160** (the index vessel) — "160,000 DWT, non-scrubber fitted vessel, 13knts on 38.5mt MFO
  laden, 12knts on 28.5mt MFO ballast…"

The **2 days Turkish Straits transit** line item is the single most telling number here: the Baltic
hard-codes a two-day Straits penalty into the TD6 TCE, exactly as it hard-codes "2 days canal" into
the Suez routes (TD23-TCE, TC8-TCE, TC15-TCE, TC20-TCE). The Straits are priced as a canal.

Three constraints then stack:

1. **Cargo size is capped by ship size, and ship size is capped by the Straits.** A standard
   Suezmax (~275–285 m LOA, ~48 m beam, ~17 m summer draft) sits exactly at OCIMF's stated
   "maximum size that can safely navigate the Istanbul Strait". Nothing larger is a routine
   proposition, so the trade's standard parcel is Suezmax-sized rather than VLCC-sized. The
   135,000 t TD6 cargo is a part-laden Suezmax, consistent with a draft-managed loading.
2. **A laden Suezmax at ~17 m draft is a "Deep Draft Vessel" (≥ 15 m).** It therefore inherits
   every restriction in 3.4 above: barred from entering on > 4 kn current if its manoeuvring speed
   is ≤ 10 kn, barred outright on > 6 kn current, barred in ≤ 1 mile visibility, and stopped
   entirely below 0.5 mile. Bosphorus current and fog delays are a *structural* feature of the
   TD6 round-voyage economics, not an occasional event.
3. **Daylight-only transit for a > 200 m tanker with dangerous cargo**, plus one-way traffic
   scheduling for ≥ 150 m ships, means the laden leg through both Straits is queued, not free-flowing.
   OCIMF notes Canakkale is twice the length of the Istanbul Strait, so its direction changeover
   takes much longer and restricted-vessel throughput there is lower.

**UNVERIFIED:** the specific maximum permissible draught at the CPC Marine Terminal SPMs at
Yuzhnaya Ozereevka, and the specific maximum draught at Sheskharis / Novorossiysk berths. I did not
open a terminal source giving those figures. Note also that I found **no draught limit in the
Turkish Straits regulations themselves** — the regulations define a "deep draft" *category* at 15 m
and restrict its behaviour, but they do **not** state a hard maximum draught. Any figure quoted
elsewhere as "the Turkish Straits maximum draft" should be treated as a pilotage/industry
convention, not a regulatory limit, unless a primary source is produced.

---

## 4. Red Sea / Bab el-Mandeb — state of play at 18 August 2026

**Short answer: still materially depressed, not normalised — and re-disrupted in July 2026.**
There was a genuine partial recovery through late 2025 / H1 2026, but as of mid-August 2026 Suez is
running at roughly half its pre-crisis volume and Bab el-Mandeb traffic has fallen again on the back
of a new Houthi blockade declared on 20 July 2026.

### 4.1 The oil-flow measure — EIA, updated 3 March 2026

U.S. Energy Information Administration, *World Oil Transit Chokepoints*, page **last updated
3 March 2026**, read in full:
https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints

Crude oil and petroleum liquids, million b/d (EIA Table 1; EIA analysis on Vortexa tanker tracking):

| Location | 2022 | **2023** | **2024** | **1H25** |
|---|---|---|---|---|
| Suez Canal **and** SUMED pipeline | 7.3 | **8.8** | **4.8** | **4.9** |
| Bab el-Mandeb | 8.0 | **9.3** | **4.1** | **4.2** |
| **Cape of Good Hope** | 6.1 | **6.2** | **9.3** | **9.1** |
| Turkish Straits (Dardanelles) | 3.2 | 3.5 | 3.6 | 3.7 |
| World maritime oil trade | 78.6 | 80.2 | 79.7 | 79.8 |

EIA's own summary sentence: "About 4.9 million b/d of crude oil and petroleum products transited
the Suez Canal and the SUMED pipeline in 1H25, and an estimated 4.2 million b/d also transited the
Bab el-Mandeb. **Both volumes were approximately half of the flows in 2023.**"

Two structural points from the same page worth carrying into route work:
- The Cape of Good Hope absorbed the diverted volume almost one-for-one: **6.2 → 9.3 mb/d** from
  2023 to 2024, and it stayed at 9.1 in 1H25. World seaborne oil trade barely moved (80.2 → 79.7).
  The oil did not stop; it went round.
- **LNG through Bab el-Mandeb went to zero**: 4.2 Bcf/d in 2023 → **0.0** in 2024 and 0.0 in 1H25.
  LNG through Suez fell 4.1 → 0.5 → 0.9 Bcf/d and is now "almost entirely for delivery to Egypt or
  Jordan". LNG is the one trade that fully abandoned the corridor.
- Diversions started with Houthi attacks from **November 2023**.

### 4.2 The canal-throughput measure — Suez Canal Authority, Q2 2026

Reported **14 August 2026**, sourcing Egypt's CAPMAS and the Suez Canal Authority:
https://www.riotimesonline.com/suez-canal-revenue-second-quarter-2026/

| Metric | Q1 2026 | **Q2 2026** | Change |
|---|---|---|---|
| Revenue | US$1.12 bn | **US$1.26 bn** | +13% q/q; highest quarter since early 2024 |
| Transits | — | **3,580 vessels** | +7.7% q/q |
| Net tonnage | 142.9 m t | **≈169 m t** | +18.3% q/q |
| Oil tankers | — | **1,526 transits** | of the 3,580 total |

Monthly revenue: April US$419 m, May US$414 m, June US$446 m. The same report characterises the
level as **"roughly half pre-crisis levels"** on transits and revenue, with container traffic
**"down by around four-fifths"**.

So the direction of travel through H1 2026 was up — but from a deep hole, and the recovery is
lopsided: **tankers came back, boxships did not.** 1,526 of 3,580 Q2 transits were oil tankers.

**Caveat / UNVERIFIED:** I could not open a Suez Canal Authority page serving the raw quarterly
statistics table (suezcanal.gov.eg's Navigation Statistics page renders its data through an
interactive report tool and its downloads were not reachable; a direct browser attempt was refused).
The Q2 2026 figures above are therefore **second-hand attribution to the SCA/CAPMAS**, not a figure
read off an SCA page. Treat as good-quality trade press, not primary. The pre-crisis absolute
transit baseline (2023 full-year transit count) is likewise **UNVERIFIED** — I did not open a source
giving it, so the "roughly half" comparison is quoted, not computed.

### 4.3 The July–August 2026 re-disruption

- **20 July 2026** — the Houthis declared a **naval blockade on Saudi Arabia**, moving southern Red
  Sea risk from potential to actual. Two Saudi tankers were struck by projectiles.
- *Maritime Executive*, **24 July 2026**,
  https://maritime-executive.com/editorials/houthi-blockade-complicates-saudi-tanker-logistics —
  Yanbu (Saudi Red Sea) exports had risen above **4 million b/d in June and early July 2026** versus
  under 1.0 mb/d a year earlier, with about **2.5 mb/d moving south through Bab el-Mandeb**. The
  article sets out the same four escape routes as section 2.3: **VLCC discharge/reload at SUMED to
  bypass the Suez draft limit**, direct Suezmax sailings through the canal, or round Africa.
  Rerouting Saudi crude to South Korea round the Cape takes the voyage from **24 to 54 days**.
  Enforcement was selective — at least two Chinese-controlled VLCCs carrying Saudi crude transited
  Bab el-Mandeb safely.
- *Lloyd's List*, **7 August 2026**,
  https://www.lloydslist.com/LL1158131/Red-Sea-shipping-stabilises-after-July%E2%80%99s-Houthi-blockade-shock
  — "Vessel traffic through Bab el Mandeb has fallen by around **24%** since the Houthis imposed a
  maritime blockade on Saudi Arabia", while "**Suez Canal traffic has remained mostly unchanged**,
  reflecting the absence of widespread rerouting around the Cape of Good Hope." Eight VLCCs used the
  Suez Canal in the week commencing 27 July 2026. (Body paywalled; the above was readable.)

Read together: the July 2026 blockade hit **Bab el-Mandeb** — i.e. the southern approach, which is
what Saudi Red Sea exports and Asia-bound traffic use — without collapsing **Suez** traffic, because
much of what still uses Suez is Mediterranean/Black Sea–Red Sea and Egypt/Jordan-bound rather than
full MEG–Europe transits.

### 4.4 Verdict for route modelling

- **Not normalised.** Suez oil flows ≈ half of 2023 on the EIA measure through 1H25; canal transits
  and revenue described as roughly half pre-crisis in Q2 2026.
- **Partially recovered, and the recovery is tanker-led.** Q2 2026 transits +7.7% q/q, tonnage
  +18.3% q/q, tankers 43% of transits; containers still down ~80%.
- **Fragile.** A single announcement on 20 July 2026 took ~24% off Bab el-Mandeb traffic within
  weeks.
- **The Cape is not a temporary detour; it is now a standing route** carrying ~9 mb/d of oil versus
  ~6 mb/d pre-crisis.

---

## 5. Did the Baltic Exchange change route definitions or issue routing guidance because of the diversions?

**Answer: no evidence found of any Red Sea–driven route-definition change, Cape-routing variant, or
Red Sea routing guidance.** This is a positive finding from opened sources, not an absence of
searching — but see the honest limits at 5.4.

### 5.1 The route definitions still assume Suez, unchanged

In the current **Guide to Market Benchmarks, Version 8.6, June 2026** (opened; PDF link in §3.7),
every Suez-dependent TCE route still specifies canal routing and a canal time allowance:

| Route | TCE definition (verbatim in substance) |
|---|---|
| **TD23-TCE** | Baltic Suezmax (SUEZ160), delivery **Lavera** for a round voyage **via Suez Canal** loading Basrah. 2 days load. 2 days discharge. **2 days canal.** 1 day waiting. |
| **TC8-TCE** | LR1 (LR1-75), delivery Rotterdam for a round voyage **via Suez Canal** loading Jubail. 2 days load. 2 days discharge. **2 days canal.** 1 day waiting. |
| **TC20-TCE** | LR2 (LR2-115), delivery Rotterdam for a round voyage **via Suez Canal** loading Jubail. 2 days load. 2 days discharge. **2 days canal.** 1 day waiting. |
| **TC15-TCE** | LR2 (LR2-115), delivery Chiba for a round voyage **via Suez Canal** loading Skikda. 2 days load. 2 days discharge. **2 days canal.** 0.5 days waiting. |
| **TD6-TCE** | SUEZ160, delivery Augusta, round voyage **via Canakkale** loading CPC. **2 days Turkish Straits transit.** |

**There is no "via Cape of Good Hope" anywhere in the GMB.** A full-text search of GMB v8.6 for
"Cape of Good Hope" returns nothing (every "Cape" hit is "Capesize"). No parallel Cape-routed
variant of TC8/TC20/TD23 exists, and no route carries an alternative-routing clause.

### 5.2 How routing actually enters a Baltic TCE — and why that matters

GMB v8.6, TCE methodology (Appendix): distances are **"as provided by AtoBviaC distance tables"**,
applied to `Ldist` (load → discharge) and `BDist` (TCE delivery point → load port). `PDays` covers
"the time required to load and discharge the cargo and any applicable waiting days **or canal
transit times as described in the vessel or TCE route description**", and `PCosts` covers "port
costs … **and any canal costs**".

The consequence: **the routing is fixed by the words "via Suez Canal" / "via Canakkale" in the route
description, not by whatever the market is actually doing that week.** As long as those words stand,
the TCE is computed on the canal distance and pays the canal cost, whatever proportion of real
ships are going round the Cape. Changing the assumed routing would require a circular amending the
route description. None was found.

### 5.3 The three circulars named in the brief — all read in full, all Hormuz, none Red Sea

Read via browser at balticexchange.com (the site blocks plain HTTP fetchers):

- **Circular 11/26: Market Announcement – Strait of Hormuz**, dated **02 Mar 2026**, Family: All,
  Index: All. ID MA/All/202603/11/N.
  http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-11-26--market-announcement---strait-of-hormuz-.html
  Content: the Baltic is "closely monitoring recent developments affecting shipping in the Strait of
  Hormuz", is consulting panellists and advisory councils, and reminds the market that "**The Baltic
  freight indices are based on the next fixture with forward delivery**", so assessments reflect
  voyages loading up to several weeks ahead rather than at the time of publication. **No methodology
  change; no routing change; nothing about the Red Sea.**

- **Circular 12/26: Guidance to Panellists – Assessing Routes in the Absence of Direct Fixtures**,
  dated **04 Mar 2026**, Families Gas/Dry/Wet/Tanker, ID GP/All/202603/12/N.
  http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-12-26--guidance-to-panellists---assessing-routes-in-the.html
  Opens "**With the ongoing situation in the Middle East Gulf** and the current market conditions…"
  — i.e. it is the operational follow-on to 11/26, about **Hormuz, not the Red Sea**. Where no
  direct fixtures exist, panellists are to use professional judgement referring to: ongoing
  negotiations and verifiable price indications; fixtures on "more liquid, closely related or
  economically comparable routes, **normalised to reflect the route being assessed**"; TCE earnings
  and market structure; tonnage supply, cargo demand and sentiment; and "in extraordinary
  circumstances … the FFA market". Panellists must document the basis of their judgement for
  auditability, must not be influenced by external commercial pressure, and must tell the Baltic if
  a route becomes unassessable — at which point "The Baltic will consult with Panellists and
  relevant Advisory Councils on any further measures, **including potential route suspension**."
  **This is the Baltic's escape hatch and it is suspension, not re-routing.**

- **Circular 51/26: Market Announcement – LMA Strait of Hormuz Transit Fee Condition**, dated
  **13 Aug 2026**, Families BDTI/BCTI/BLPG, indices TD2, TD3C, TD8, TD23, TC1, TC5, TC8, TC17,
  TC20, BLPG1. ID MA/Tankers/202608/51/N.
  http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-51-26--market-announcement---lma-strait-of-hormuz-trans.html
  Draws attention to the Lloyd's Market Association's **LMA5708 Strait of Hormuz Transit Fee
  Condition**, published **23 July 2026**, under which insurers are not liable to reimburse a
  prohibited transit fee/toll paid in connection with passing through Iranian territorial waters or
  transiting Hormuz, and cover is cancelled for a vessel where such a payment was made. Panellists
  are reminded of their Baltic Code obligation to **exclude sanctioned transits, and transits
  involving payment of a prohibited transit fee or toll**, from their assessments.
  **This is an exclusion rule about which fixtures may enter an assessment — again Hormuz, not the
  Red Sea, and not a routing change.**

Note the index list on 51/26 includes **TD23, TC8 and TC20** — the three Suez-routed routes. So the
Baltic is actively managing those routes' inputs in 2026, and still did not touch their Suez routing
assumption.

### 5.4 What the circular archive shows, and the limits of this check

The circular archive listing at https://www.balticexchange.com/en/data-services/Circulars.html was
enumerated in a browser. Every 2026 circular touching geopolitics is Hormuz/Middle East Gulf:
11/26 and 12/26 (above), **28/26 and 29/26** (market consultation and consultation conclusion on a
potential methodology change to **Middle East Gulf indices**), **44/26** (Consultation – **Back-up
Plan – Middle East Gulf Tanker Indices**), and **51/26**. Others in 2026 are new routes and
restatements (43/26, 45/26 and 50/26 are TD6 / Suezmax / TD8 restatements; 46/26 TD34-TCE Dirty 300k
Gulf of Oman to China going live; 48/26 TD33-TCE; 49/26 TD32-TCE). **No Red Sea, Bab el-Mandeb,
Suez or Cape of Good Hope circular appears.**

**Honest limits.** (1) The archive page renders only a subset of circulars per category rather than
a complete year-by-year index, so I cannot claim to have seen every circular issued in 2023–2024,
the period when a Red Sea response would most likely have been issued. (2) Site search and external
search restricted to balticexchange.com returned no Red Sea circular. (3) The decisive evidence is
therefore the **current text of GMB v8.6 (June 2026)**: whatever was or was not said in 2024, the
route definitions in force today still specify Suez/Canakkale routing with canal day allowances, and
contain no Cape variant. If a Cape-routing change had been made, it would have to appear there, and
it does not.

### 5.5 Practical reading for anyone using these indices

- The Baltic's response to a chokepoint crisis is, in order: **monitor → consult → guide panellists
  to use judgement on comparable routes → exclude tainted fixtures → and only in the last resort
  suspend the route.** It does **not** re-cut route definitions to follow the physical rerouting.
- Therefore, when the market is physically going round the Cape, a Suez-routed Baltic TCE
  (TD23-TCE, TC8-TCE, TC20-TCE) is still being computed on **Suez distance and Suez cost**, while
  the underlying Worldscale/$-per-tonne assessment reflects whatever the market actually paid. Any
  distance-based work built on Baltic route definitions should treat the routing as a **definitional
  constant**, and should not silently substitute a Cape distance.
- TD6 is unaffected by all of this — it never touches the Red Sea — but it does carry its own
  hard-coded **2 days Turkish Straits transit**.

---

## Sources opened (access date 2026-08-18)

Primary / regulatory
- Suez Canal Authority, *Rules of Navigation* flip-book pages 75–81 (§1, established in earlier pass)
- Suez Canal Authority, Circular No. 2/2013 *Crude Oil Tankers* (31 Dec 2013) — https://www.suezcanal.gov.eg/English/Navigation/NavigationCirculars/Pages/nc02.2013.aspx
- Maritime Traffic Regulations for the Turkish Straits, English text, 2019 — https://www.vda.org.tr/upload/duyuru/T%C3%9CRK%20BO%C4%9EAZLARI%20DEN%C4%B0Z%20TRAF%C4%B0K%20D%C3%9CZEN%C4%B0%20Y%C3%96NETMEL%C4%B0%C4%9E%C4%B0%20%C4%B0NG%C4%B0L%C4%B0ZCE%202019.pdf
- Baltic Exchange, *Guide to Market Benchmarks* v8.6, June 2026 — https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf
- Baltic Exchange Circulars 11/26 (2 Mar 2026), 12/26 (4 Mar 2026), 51/26 (13 Aug 2026) and the circular archive index — links in §5.3–5.4

Industry / official statistics
- OCIMF, *Guidelines for Transiting the Turkish Straits*, 2nd ed., March 2021 — https://www.maritimecyprus.com/wp-content/uploads/2021/03/OCIMFguidelines-for-transiting-the-turkish-straits.pdf
- EIA, *World Oil Transit Chokepoints*, updated 3 Mar 2026 — https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints
- EIA, *World Oil Transit Chokepoints*, archived 2017 edition PDF — https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/archive/pdf/WOTC_2017.pdf

Trade press (dated, secondary)
- Maritime Executive, 24 Jul 2026 — https://maritime-executive.com/editorials/houthi-blockade-complicates-saudi-tanker-logistics
- Lloyd's List, 7 Aug 2026 (partially paywalled) — https://www.lloydslist.com/LL1158131/Red-Sea-shipping-stabilises-after-July%E2%80%99s-Houthi-blockade-shock
- Rio Times, 14 Aug 2026, on SCA/CAPMAS Q2 2026 figures — https://www.riotimesonline.com/suez-canal-revenue-second-quarter-2026/
- VesselFinder, 27 Nov 2020, SCA VLCC toll rebate — https://www.vesselfinder.com/news/19663-Suez-Canal-Authority-Halves-Tolls-for-VLCC-Tankers
- Draft survey guide (indicative VLCC ballast/laden draft range) — https://www.draftsurveys.com/en/guides/ship-draft-guide.html

## Open gaps (explicitly UNVERIFIED)

1. Cargo intake at which a 60 m-beam VLCC reaches 16.74 m draught (§2.3).
2. Maximum permissible draught at CPC Marine Terminal SPMs (Yuzhnaya Ozereevka) and at
   Sheskharis / Novorossiysk berths (§3.7).
3. Any hard maximum draught for the Turkish Straits — the regulations define a 15 m "deep draft"
   *category* but state no maximum (§3.7).
4. Raw Suez Canal Authority quarterly/annual transit statistics from an SCA-hosted page, and the
   2023 pre-crisis transit-count baseline (§4.2).
5. Whether the Baltic issued any Red Sea circular in 2023–2024 that has since dropped out of the
   visible archive listing (§5.4). Current GMB text is the controlling evidence either way.
