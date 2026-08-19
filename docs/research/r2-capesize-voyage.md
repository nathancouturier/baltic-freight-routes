# R2 — Capesize voyage routes C2, C3, C5, C7, C17 and the BCI182 vessel

**Access date: 2026-08-18.** Every source below was opened directly. balticexchange.com returns 403
/ a bot-challenge to plain HTTP fetchers, so all Baltic pages — and the Guide to Market Benchmarks
PDF — were read inside a real browser session on the balticexchange.com origin.

---

## 1. Headline verdicts

| # | Claim under test | Verdict |
|---|---|---|
| — | C2 Tubarao→Rotterdam, 170,000 t iron ore, **$/mt** | **CONFIRMED** |
| — | C3 Tubarao→Qingdao, 170,000 t iron ore, $/mt | **CONFIRMED** (single size) |
| — | C5 West Australia→Qingdao, **160,000 or 170,000 t**, $/mt | **CONFIRMED** (genuinely dual) |
| — | C7 Bolivar→Rotterdam, 160,000 t coal, $/mt | **CONFIRMED** (single size) |
| — | C17 Saldanha Bay→Qingdao, 170,000 t iron ore, $/mt | **CONFIRMED** |
| (a) | C2 went 160,000 long tons → 170,000 mt **at the BCI182 adoption (2 Jan 2026), per Circular 40/25 or 41/25** | **REFUTED.** It happened a year earlier: **Circular 44/24 of 15 Dec 2024, effective 2 January 2025** |
| (b) | "Bolivar" = Puerto Bolívar, La Guajira, Colombia | **STRONGLY SUPPORTED, not spelled out by the Baltic** — see §5 |
| (b) | C7 still actively assessed | **YES as of June 2026** — still a full live benchmark in GMB v8.6; no suspension circular exists |
| (c) | C3 and C7 now carry single cargo sizes | **CONFIRMED** — C3 = 170,000mt, C7 = 160,000mt |
| (d) | BCI182: LOA 292m, beam 45m, 18.2m SSW, 199,500 cbm grain, max age 10 yrs | **ALL CONFIRMED, including LOA 292m** (two independent post-2026 Baltic sources) |
| (e) | C5TC(180) = C5TC(182) − 3,503 | **CONFIRMED**, sign and all — the Baltic prints the formula literally |
| (e) | C5TC(180) ceases publication 24 December 2026 | **REFUTED / SUPERSEDED** — moved to **24 December 2027** by Circular 27/26 of 17 Apr 2026 |

Two corrections nobody asked for, but a broker will spot:
1. **C5's max age is 15 yrs**, not 18. In GMB v8.6, C2/C3/C17 are max 18 yrs; **C5 and C7 are max
   15 yrs**. Several third-party guides (and the Baltic's own routes map) still show C5 as 18.
2. **None of C2, C3, C5, C7, C17 contributes to the BCI.** The BCI is built only from the five
   timecharter routes: `RoundedSum(C8*0.15, C9*0.125, C10*0.35, C14*0.25, C16*0.125)*0.11026`.
   The voyage routes are published benchmarks in their own right, not index constituents.

---

## 2. Primary post-2026 source — Guide to Market Benchmarks v8.6, June 2026

**"Guide to Market Benchmarks, Version 8.6 – June 2026, Published by Baltic Exchange Information
Services Ltd"**, Appendix 2 "Index Specifications", §2 "Baltic Exchange Capesize".
URL: https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf

Retrieval note (so this is reproducible): the URL 403s WebFetch/curl. It was fetched on 2026-08-18
from inside a browser tab already on the balticexchange.com origin (`fetch()` → 200,
`application/pdf`, 1,434,012 bytes), its FlateDecode streams inflated and the PDF text operators
extracted. Cover line read: *"Guide to Market Benchmarks / Version 8.6 / June 2026 / Published by
Baltic Exchange Information Services Ltd"*; the document-history table's final row reads
*"8.6 Update Abi Aluko June 2026"*. **Note the search engines still index v8.4 (May 2026) and v7.09
(Dec 2025) — v8.6 is what the live URL actually serves today.**

### The Capesize table, verbatim

| Short Code | Unit | Short Description | Long Description (verbatim) |
|---|---|---|---|
| **C5TC(182)** | $/day | Capesize Timecharter Average | "Spot timecharter earnings of a Capesize vessel derived from a weighted average of routes. The Baltic Capesize vessel (BCI182) is a non-scrubber fitted 182,000mt dwt on 18.2m SSW draft, Max age 10 yrs, LOA 292m, beam 45m, TPC 123, 199,500cbm grain, Speed & Consumption: 14 knots on 52 MT Laden, 44 Ballast. MFO, 13 knots on 44 MT Laden, 36 Ballast. MFO, 12 knots on 36 MT Laden, 29 Ballast. MFO, 11 knots on 29 MT Laden, 23 Ballast. MFO, no diesel at sea. Timecharter Weighted Average = Sum(C8_182\*0.15, C9_182\*0.125, C10_182\*0.35, C14_182\*0.25, C16_182\*0.125)" |
| **C5TC(180)** | $/day | Capesize Timecharter Average (BCI 180) | "**Derived Value: C5TC(182)-3,503**" |
| **C2** | **$/mt** | Tubarao to Rotterdam | "Tubarao to Rotterdam. **170,000mt** iron ore, 10% more or less in owner's option, free in and out. Laydays/cancelling 20/30 days from index date. 6 days, Sundays + holidays included all purposes. 6 hrs turn time at loading port, 6 hrs turn time at discharge port, 0.5% in lieu of weighing. Age max 18 yrs. 5% total commission." |
| **C3** | **$/mt** | Tubarao to Qingdao | "Tubarao to Qingdao. **170,000mt** iron ore, 10% more or less in owner's option, free in and out. Laydays/Cancelling 20/30 days from index date. Scale load/30,000mt Sundays + holidays included discharge. 6 hrs turn time at loading port, 24 hrs turn time at discharge port. Age max 18 yrs. 5% total commission." |
| **C5** | **$/mt** | West Australia to Qingdao | "West Australia to Qingdao. **160,000mt or 170,000mt** iron ore, 10% more or less in owner's option, free in and out. Laydays/Cancelling 12/17 days from index date. Scale load/30,000mt Sundays + holidays included discharge. 6 hrs turn time at loading port, 24 hrs turn time at discharge port. **Age max 15 yrs.** 5% total commission." |
| **C7** | **$/mt** | Bolivar to Rotterdam | "Bolivar to Rotterdam. **160,000mt** coal, 10% more or less in owner's option, free in and out, trimmed. Laydays/Cancelling 20/35 days from index date. 50,000mt, Sundays + holidays included load, 25,000mt Sundays + holidays included discharge. 12 hrs turn time at loading port, 12 hrs turn time at discharge port. Age max 15 yrs. 5% total commission." |
| **C8_182** | $/day | Gibraltar/Hamburg transatlantic round voyage | "Delivery Gibraltar-Hamburg range, Laydays/Cancelling 3/10 days from index date, transatlantic round voyage, redelivery Gibraltar-Hamburg range, duration 30-45 days. Basis the Baltic Capesize vessel. 5% total commission." |
| **C9_182** | $/day | Cont-Med trip China-Japan | "Delivery Amsterdam-Rotterdam-Antwerp range or passing Passero, Laydays/Cancelling 3/10 days from index date, redelivery China-Japan range, duration about 65 days. Basis the Baltic Capesize vessel. 5% total commission." |
| **C10_182** | $/day | China-Japan transpacific round voyage | "Delivery Qingdao, Laydays/Cancelling 3/10 days from index date, redelivery China-Japan range, **duration 35-45 days**. Basis the Baltic Capesize vessel. 5% total commission." |
| **C14_182** | $/day | China - Brazil or West Africa round voyage | "Delivery Qingdao 15-25 days after sailing Qingdao, round voyage **via Brazil or West Africa**, redelivery China-Japan range, duration 80-90 days. Basis the Baltic Capesize vessel. 5% total commission." |
| **C16_182** | $/day | Far East-Atlantic Backhaul | "Delivery North China-South Japan range, 3-10 days from index date for a trip via Australia or Indonesia or US west coast or South Africa or Brazil, redelivery UK-Cont-Med within Skaw-Passero range, duration to be adjusted to 65 days. Basis the Baltic Capesize vessel. 5% total commission." |
| **C17** | **$/mt** | Saldanha Bay to Qingdao | "Saldanha Bay to Qingdao. **170,000mt** iron ore 10% more or less in owner's option, free in and out trimmed. Laydays/Cancelling 20/30 days from index date. 90,000 Sundays + holidays included load / 30,000 Sundays + holidays included discharge. 18 hrs turntime at loading port, 24 hrs turntime at discharge port. Max age 18 yrs. 5% total commission." |
| **BCI182** | Vessel | Baltic Standard Capesize | "The Baltic Capesize vessel (BCI182) for Timecharter routes is a non-scrubber fitted 182,000mt dwt on 18.2m SSW draft, Max age 10 yrs, LOA 292m, beam 45m, TPC 123, 199,500cbm grain, Speed & Consumption: 14 knots on 52 MT Laden, 44 Ballast. MFO, 13 knots on 44 MT Laden, 36 Ballast. MFO, 12 knots on 36 MT Laden, 29 Ballast…" |

### Headline index formulae, verbatim from the same appendix
- "BDI | Index Number | Baltic Dry Index | … Composite Index = RoundedSum(C5TC\*0.40, P5TC\*0.30,
  S11TC\*0.30)\*0.10"
- "BCI | Index Number | Baltic Capesize Index | Reflecting the Dry Capesize Market, derived from a
  basket of routes: Composite Index = RoundedSum(C8\*0.15, C9\*0.125, C10\*0.35, C14\*0.25,
  C16\*0.125)\*0.11026"

---

## 3. (d) BCI182 standard vessel — CONFIRMED twice, LOA 292m included

**Source 1 — GMB v8.6 (June 2026)**, quoted above.
**Source 2 — Baltic Exchange Interactive Routes Map**,
https://www.balticexchange.com/en/data-services/routes.html, read in-browser 2026-08-18. The same
description is repeated verbatim under each of C8, C9, C10, C14 and C16:

> "The Baltic Capesize vessel (BCI182) for Timecharter routes is a non-scrubber fitted vessel based
> on the following description: 182,000mt dwt on 18.2m SSW draft / Max age 10 yrs / LOA 292m, beam
> 45m, TPC 123 / 199,500cbm grain / Speed & Consumption: 14 knots on 52 MT Laden, 44 Ballast. MFO /
> 13 knots on 44 MT Laden, 36 Ballast. MFO / 12 knots on 36 MT Laden, 29 Ballast. MFO / 11 knots on
> 29 MT Laden, 23 Ballast. MFO, no diesel at sea."

Both sources are post-transition (they name the vessel "BCI182"). Consolidated spec:

| Attribute | BCI182 (from 2 Jan 2026) | Superseded BCI180 |
|---|---|---|
| Deadweight | 182,000 mt | 180,000 mt |
| Draft | 18.2 m SSW | 18.2 m SSW |
| Max age | 10 yrs | 10 yrs |
| **LOA** | **292 m** | 290 m |
| Beam | 45 m | 45 m |
| TPC | 123 | 121 |
| Grain | 199,500 cbm | 198,000 cbm |
| Scrubber | non-scrubber fitted | non-scrubber fitted |
| Speed/cons | 14kn 52/44, 13kn 44/36, 12kn 36/29, 11kn 29/23 MT MFO laden/ballast, no diesel at sea | 14/15kn on 62mt FO 380cst |

The BCI180 column is from the BMTI route guide, https://www.bmti-report.com/baltic-capesize-index-bci/
(fetched 2026-08-18) — a **pre-2026, now-superseded** guide, used here only as the "before" side.
Do not cite BMTI for anything current: it still shows the 180,000 dwt vessel, the old C5TC weights,
and the pre-2025 voyage descriptions.

---

## 4. (a) and (c) — when the voyage routes actually changed

**Source: Baltic Exchange Circular 44/24, "Consultation: BCI Route descriptions", 15 Dec 2024,
Circular ID `MC/Dry/202412/44/N`, Family BCI, Index "C2, C3, C7 & C14"** —
https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2024/circular--44-24-consultation--bci-route-descriptions.html
(read in-browser 2026-08-18)

Verbatim: "Following a further consultation and in reference to Circulars 11/24, 21/24, 32/24, 36/24
and 37/24 the Baltic Index Council (BIC) has approved the below route description changes." …
"**The changes will take effect from 2nd January 2025.**"

Approved table (Route ID | Short Description | Unit), long descriptions abbreviated here because
they match GMB v8.6 word-for-word except as noted:

- **C2 | Tubarao to Rotterdam | $/MT** — "Tubarao to Rotterdam. **170,000mt** iron ore, 10% more or
  less in owner's option, free in and out. Laydays/Cancelling 20/30 days from index date. 6 days,
  Sundays + holidays included all purposes. 6 hrs turn time at loading port, 6 hrs turn time at
  discharge port, 0.5% in lieu of weighing. *Freight based on long tons.* Age max 18 yrs. 5% total
  commission."
- **C3 | Tubarao to Qingdao | $/MT** — "…**170,000mt** iron ore…"
- **C7 | Bolivar to Rotterdam | $/MT** — "…**160,000mt** coal…"
- **C14 | China to Brazil or West Africa round voyage | $/day** — "…round voyage **via Brazil or
  West Africa**…"

### Answer to (a), stated plainly
The C2 change from **160,000 long tons priced per long ton** to **170,000 metric tonnes priced in
$/mt** took effect **2 January 2025** and was announced in **Circular 44/24, dated 15 December
2024**. It has **nothing to do with the BCI182 adoption of 2 January 2026**. Both candidate
circulars named in the brief are wrong:
- Circular 40/25 (24 Dec 2025) sets the C5TC(180) fixed differential and the new BCI multiplier.
- Circular 41/25 (31 Dec 2025) swaps the BDI's Capesize component to C5TC(182).
Neither touches a voyage route. The BCI182 programme (Circulars 11/24 → 19/25 → 40/25 → 41/25)
changed the **timecharter** vessel, the C5TC weightings and the BCI multiplier only.

One residue worth knowing: the Circular 44/24 approved C2 text still carried the sentence "Freight
based on long tons" alongside a 170,000mt cargo and a $/MT unit — an editorial leftover. **GMB v8.6
has since removed that sentence**, so the current definition is unambiguous: metric tonnes, $/mt.

### Answer to (c), stated plainly
Current **single** sizes confirmed: **C3 = 170,000mt**, **C7 = 160,000mt**, both $/mt, both since
2 January 2025. The dual figures a pre-2026 guide gives — C3 "160,000 or 170,000" and C7 "150,000 or
160,000" — are the **pre-2025** descriptions.
**C5 was not in Circular 44/24 and remains genuinely dual: "160,000mt or 170,000mt".** That is why
the brief's C5 entry legitimately carries both numbers while C3's does not.

---

## 5. (b) "Bolivar" — which Bolivar, and is C7 still alive?

### Which Bolivar
The Baltic **never spells it out in words**. GMB v8.6 says only "Bolivar to Rotterdam"; the routes
map tooltip says only "C7 - Bolivar to Rotterdam". The strings "Colombia", "Puerto", "Guajira" do
not appear anywhere in GMB v8.6 (searched the full extracted text).

What does settle it is the Baltic's **own map geometry**. The routes page carries, per route, a
`data-route-gps` polyline. C7's is a 3-point line whose origin is:

> **longitude −71.806640625, latitude 11.953349393643416**

That is the La Guajira coast of **Colombia**. It rules out the other Puerto Bolívar (El Oro,
Ecuador — Pacific side, ~3.3°S 80.0°W) and rules out Ciudad Bolívar / Puerto Ordaz, Venezuela
(inland on the Orinoco, ~8.1°N 63.5°W). The only Capesize coal-loading terminal on that coastline is
**Puerto Bolívar, La Guajira** — the Cerrejón mine's export terminal, described by Global Energy
Monitor as being in "La Guajira" department, Colombia, owned by the Cerrejon Coal Company, handling
"Capesize vessels" and rated at 40 Mtpa after its 2014 second-pier expansion
(https://www.gem.wiki/Puerto_Bolivar_coal_export_terminal, fetched 2026-08-18).

**Honest labelling:** the identification is an inference from first-party Baltic coordinates plus an
independent port source, not a Baltic sentence. Call it **near-certain but not literally quoted**.
For map-building purposes, the Baltic's own C7 origin vertex (−71.8066, 11.9533) sits offshore, not
on the berth; the actual terminal lies a short distance north-west of it.

### Is C7 still actively assessed?
**Yes, as far as any public source shows.**
- GMB v8.6 (June 2026) lists C7 as a full live benchmark with unit, short and long description —
  the Baltic does not carry cessated routes in that appendix.
- C7 is still one of the ten Capesize routes offered on the live routes map (C2, C3, C5, C7, C8, C9,
  C10, C14, C16, C17), read 2026-08-18.
- I reviewed the circular archive at https://www.balticexchange.com/en/data-services/Circulars.html
  and the 2024–2026 market-announcement listings. **No circular suspends, cessates or consults on
  cessating C7.** Cessations are always circularised (cf. Circulars 19/25 and 27/26 for C5TC(180),
  38/26 for S10TC, and the S6TC removal recorded in GMB history at v8.5).
- Relevant to a thin route: **Circular 12/26, "Guidance to Panellists – Assessing Routes in the
  Absence of Direct Fixtures", 4 Mar 2026, ID `GP/All/202603/12/N`** —
  https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-12-26--guidance-to-panellists---assessing-routes-in-the.html
  Verbatim: "Where no direct fixtures are available, Panellists should form their assessments by
  referring to relevant market information, which may include, but is not limited to: • Ongoing
  negotiations and other verifiable price indications from owners or charterers • Negotiations or
  fixtures on more liquid, closely related or economically comparable routes, normalised to reflect
  the route being assessed • Time charter equivalent earnings and prevailing market structure •
  Tonnage supply, cargo demand, and observable market sentiment • In extraordinary circumstances
  Panellists can look at the FFA market for information". And: "If in a Panellist's opinion market
  conditions deteriorate to the point where a route becomes no longer assessable, they are to inform
  the Baltic as soon as possible. The Baltic will consult with Panellists and relevant Advisory
  Councils on any further measures, including potential route suspension."
  (That circular is framed around the Middle East Gulf situation, not C7 — do not misattribute it.)

**UNVERIFIED:** I could not open a daily published C7 value. Baltic live index values sit behind
subscription. So "still assessed" rests on the route being a current, unamended benchmark in the
June 2026 rulebook, not on an observed print. Likewise I found **no post-2026 figure** for Colombian
coal export volumes; GEM's page (last updated 17 Aug 2026) still quotes a 2019 volume of "more than
30 million tonnes annually". Any statement about C7 thinning out due to declining Colombian exports
is **not evidenced here** — do not assert it.

---

## 6. (e) C5TC(180): differential CONFIRMED, cessation date SUPERSEDED

### The formula — confirmed with its sign
GMB v8.6 prints it as an equation, removing all ambiguity:
> **"C5TC(180) | $/day | Capesize Timecharter Average (BCI 180) | Derived Value: C5TC(182)-3,503"**

So **C5TC(180) = C5TC(182) − 3,503**. Confirmed.

Where the number came from — **Circular 40/25, 24 Dec 2025, ID `MA/Dry/202512/40/N`** —
https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-40-25--market-announcement---fixed-differential-for-c5t.html
> "The fixed differential to be applied to derive the C5TC(180) from the C5TC(182) has been
> calculated as $3,503. The differential was calculated as the average difference for the dual
> reporting period from 02 January 2025 to 24 December 2025."
> "Following the adoption of the new 182,000dwt Index vessel and the transition to the C5TC(182)
> (the Capesize Timecharter Average), the BCI is now based on the C5TC_182 weightings: C8\*0.15,
> C9\*0.125, C10\*0.35, C14\*0.25, C16\*0.125 and an updated multiplier of 0.11026 has been applied."

Note the dual-reporting window: **2 Jan 2025 – 24 Dec 2025**, i.e. a full year of parallel BCI180 /
BCI182 publication preceded the switch.

### The cessation date — moved from 2026 to 2027
1. **Circular 19/25, 16 Jul 2025, ID `MA/Dry/202507/19/N`** —
   https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-19-25--market-announcement---c5tc-timeline.html
   Timeline table, verbatim rows:
   - "BCI180 Routes | Reporting of BCI180 routes ceases (C8_14, C9_14, C10_14, C14 & C16) | Cease
     Publication | **24 December 2025**"
   - "C5TC(180) | Capesize Timecharter Average BCI180 (Derived from the C5TC 182) | Derived Index
     Starts | **02 January 2026**"
   - "C5TC(180) | Capesize Timecharter Average BCI180* | Cease Public Publication | **24 December 2026**"
   - "Note: As of 2 January 2026, the BCI182 will become the Baltic Standard Capesize Vessel"
   - "*For those requiring this index it will now be available under a Settlement License."
2. **Circular 41/25, 31 Dec 2025** —
   https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-41-25--market-announcement---bdi---new-c5tc-182--replac.html
   > "Following the adoption of the 182,000 DWT vessel as the standard Baltic Capesize the Baltic is
   > notifying the market that from 2nd January 2026, the BDI uses the new C5TC(182) as the Capesize
   > component, replacing the C5TC(180)."
3. **Circular 27/26, 17 Apr 2026, ID `MA/Dry/202604/27/R`** (titled "C5TC Timeline Reminder" in the
   archive listing, headed "C5TC Timeline Update" on the page itself) —
   https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-27-26--market-announcement---c5tc-timeline-reminder.html
   > "Further to Circulars 19/25 and 41/24, and following further engagement with the market and CCPs
   > this circular sets out the updated timeline for the C5TC publishing: C5TC(180) | Capesize
   > Timecharter Average | Cease Publishing | **24/12/27**"
   > "For those requiring this index beyond 2027 it will be available under a Settlement License."
   > "Inline with previous transitions the Baltic will work the market and the Clearing Houses to
   > facilitate an orderly transition of the Open Interest from the old C5TC(180) FFA contract to the
   > new C5TC(182) FFA contract. **The CCPs are working towards a transfer within January 2028.**"

**Conclusion on (e):** "$3,503, subtracted" is right. "**Ceases 24 December 2026**" is **wrong as of
17 April 2026** — the correct current date is **24 December 2027**, with the FFA open-interest
transfer targeted for **January 2028**. Anything in the deliverable carrying 24 Dec 2026 must be
fixed, and the 2026-dated circular cited alongside it.

---

## 7. Data-quality warnings for whoever builds on this

### 7.1 The Baltic's own Interactive Routes Map is stale for voyage routes
routes.html (read 2026-08-18) carries the **current** BCI182 timecharter vessel but the **pre-2025**
voyage descriptions. Verbatim from that page:
- C2 — "Tubarao to Rotterdam. **160,000lt** iron ore … **Freight based on long tons.** … Age max 18
  yrs." and the tooltip literally reads "**C2 - Tubarao to Rotterdam (long tons)**"
- C3 — "**160,000mt or 170,000mt** iron ore …"
- C5 — "… **Age max 18 yrs** …" (GMB v8.6 says 15)
- C7 — "**150,000mt or 160,000mt** coal …"
- C10 — "duration **30-40** days" (GMB v8.6 says 35-45)
- C14 — "round voyage via Brazil" with no West Africa option (GMB v8.6 adds it)
- C17 — "170,000mt iron ore … **(This route does not contribute to the BCI).**" ← this one is
  correct and is a useful explicit statement the GMB does not make in words.

**Rule for the project: cite GMB v8.6 for definitions, never routes.html.** routes.html is still
useful for the C17 non-contribution note and for geometry.

### 7.2 Route polylines from routes.html (`data-route-gps`), read 2026-08-18
Endpoint vertices, exactly as published by the Baltic:

| Route | Tooltip | Vertices | First vertex (lon, lat) | Last vertex (lon, lat) |
|---|---|---|---|---|
| C2 | "C2 - Tubarao to Rotterdam (long tons)" | 5 | −48.84521, **−28.43971** | 4.43848, 51.78144 |
| C3 | "C3 - Tubarao to Qingdao" | 8 | −48.76556, **−28.50973** | 120.14648, 36.14675 |
| C5 | "C5 - West Australia to Qingdao" | 5 | 118.58643, −20.31372 | 120.35522, 36.09350 |
| C7 | "C7 - Bolivar to Rotterdam" | 3 | −71.80664, 11.95335 | 3.95508, 51.61802 |
| C17 | "C17 - Saldanha Bay to Qingdao" | 8 | 17.92969, −33.13755 | 120.14648, 36.17336 |

**⚠ The Baltic has geocoded the wrong Tubarão on C2 and C3.** Their origin vertices sit at roughly
28.4–28.5°S, 48.8°W — that is **Tubarão / Laguna in Santa Catarina, southern Brazil**, ~1,200 km
south of the iron ore terminal. The Port of Tubarão that C2/C3 actually mean is in **Vitória,
Espírito Santo**, owned by Vale (https://www.gem.wiki/Port_of_Tubarao, fetched 2026-08-18; that page
gives the location and owner but no coordinates). Commonly published coordinates for the ore
terminal are about 20.29°S, 40.24°W — **UNVERIFIED against a source I opened**, so treat the exact
figure as needing its own check before it goes into a dataset; what IS established is that the
Baltic's own vertex is in the wrong Brazilian state.
By contrast the C5 (118.59°E, 20.31°S ≈ Port Hedland) and C17 (17.93°E, 33.14°S ≈ Saldanha Bay)
origins are sensible, which is what makes the C2/C3 vertices look like a genuine geocoding error
rather than a deliberate offshore waypoint.

### 7.3 Sources that must NOT be used as current
- **bmti-report.com BCI page** — 180,000 dwt vessel, LOA 290m, TPC 121, 198,000cbm, old weightings,
  pre-2025 voyage sizes. Superseded on every point.
- **commodity3.com Capesize page** (https://www.commodity3.com/content/34/capesize) — shows C7 at
  150,000 mt and references a "Baltic Capesize 2014 vessel"; carries no date. Stale.
- **ajot.com** article on the Capesize change — that piece is dated **29 April 2014** and is
  paywalled; it refers to the 2014 vessel change, not 2026. Do not cite it for BCI182.
- Any source quoting the BCI as containing C2/C3/C5/C7/C17, or C7 at "15% of the BCI" — wrong under
  the current (and long-standing) BCI basket.

---

## 8. Every URL opened for this note (access date 2026-08-18)
1. https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf — Guide to Market Benchmarks **v8.6, June 2026** (in-browser fetch + PDF text extraction)
2. https://www.balticexchange.com/en/data-services/routes.html — Interactive Routes Map (in-browser)
3. https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2024/circular--44-24-consultation--bci-route-descriptions.html — Circular 44/24, 15 Dec 2024
4. https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-19-25--market-announcement---c5tc-timeline.html — Circular 19/25, 16 Jul 2025
5. https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-40-25--market-announcement---fixed-differential-for-c5t.html — Circular 40/25, 24 Dec 2025
6. https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-41-25--market-announcement---bdi---new-c5tc-182--replac.html — Circular 41/25, 31 Dec 2025
7. https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-12-26--guidance-to-panellists---assessing-routes-in-the.html — Circular 12/26, 4 Mar 2026
8. https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-27-26--market-announcement---c5tc-timeline-reminder.html — Circular 27/26, 17 Apr 2026
9. https://www.balticexchange.com/en/data-services/Circulars.html — circular archive listing (used to rule out a C7 cessation circular)
10. https://www.balticexchange.com/en/data-services/market-information0/dry-services.html — Dry services landing page (in-browser)
11. https://www.gem.wiki/Puerto_Bolivar_coal_export_terminal — Global Energy Monitor, Puerto Bolívar / Cerrejón
12. https://www.gem.wiki/Port_of_Tubarao — Global Energy Monitor, Port of Tubarão (Vitória, Espírito Santo)
13. https://www.bmti-report.com/baltic-capesize-index-bci/ — BMTI BCI guide (**superseded**, used only as the BCI180 "before" column)
14. https://www.commodity3.com/content/34/capesize — commodity3 Capesize page (**stale**, cited only as a warning)
15. https://www.ajot.com/news/baltic-exchange-to-implement-new-capesize-vessel-description-routes — AJOT (**2014, paywalled**, cited only as a warning)

Attempted and failed, for the record: `WebFetch` on any balticexchange.com URL (403 / bot
challenge); `WebFetch` and browser navigation on the S&P Global Platts freight specifications PDF
(403 / forced download) — so no Platts corroboration of the Puerto Bolívar naming is included here.
