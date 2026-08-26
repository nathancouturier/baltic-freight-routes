# R2 — Independent cross-check: the BCTI composite and its five constituents

Access date: **2026-08-25**. All URLs below were opened. No figure or date in this note is asserted
without a source that carries it; where a gap could not be closed it is labelled **UNVERIFIED**.

Method note that matters for anyone re-running this: `www.balticexchange.com` returns a bot
challenge to plain fetchers, so every balticexchange.com page here was loaded in a real browser.
The `/content/dam/` CDN also 403s to plain fetch and to curl with a browser UA — the Guide PDF was
retrieved by a same-origin `fetch()` from inside a loaded page and its FlateDecode streams inflated
in-page. ICE's `publicdocs` PDF fetches normally.

---

## Bottom line

Everything in your derivation checks out. Nine claims tested, **nine confirmed**, several of them
by two or three mutually independent surfaces. Two things you did not ask about are worth your
attention: your Guide vintage has been superseded (v8.7, August 2026), and the Baltic's own public
web pages are serving **two different obsolete BCTI definitions** right now.

| Claim | Verdict |
|---|---|
| BCTI = RoundedSum(TC1,TC2_37,TC5,TC6,TC23 × 0.2 each) × 4.32344602027436 | **CONFIRMED** (GMB v8.7; Circular 25/26) |
| Five routes at 20%; TC16 absent from Appendix 2 | **CONFIRMED** |
| The five route definitions (tonnage / grade / lane / ports) | **CONFIRMED**, all five, verbatim |
| Standard vessels LR2-115 / MR50 / LR1-75 / HANDC37 | **CONFIRMED**, with dwt |
| Circular 14/26, 10 Mar 2026, TC16 cessation, last reporting 10 Apr 2026 | **CONFIRMED** exactly |
| Circular 25/26, 12 Apr 2026, multiplier effective 13 Apr 2026, mechanical rebase | **CONFIRMED** exactly |
| Six-route BCTI at 4.540991088 is the superseded vintage | **CONFIRMED** — and still live on the Baltic's own site |
| TC24 live 29 Sep 2025 per Circular 27/25; BCTI family, not headline | **CONFIRMED** |
| MA2TCE = TC2_37 TCE + TC14 TCE; MP2TCE = TC11 TCE + TC12 TCE, triangulation | **CONFIRMED** (Baltic + ICE) |
| TC15, TC20, TC21, TC24 are lump-sum priced | **CONFIRMED** — your inference is right, and there is a clean structural proof |

Two small corrections to your own framing are in section 8.

---

## 1. The composite formula — GMB v8.7, August 2026

Source: https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB%20v8.7%20%20%20%20.pdf
(linked from https://www.balticexchange.com/en/data-services/Documentation.html as
"Guide to Market Benchmarks"). Cover metadata: **"Guide to Market Benchmarks — Version 8.7 —
August 2026 — Published by Baltic Exchange Information Services Ltd."**

Appendix 3, Headline Indices, verbatim:

> BCTI — Index number — Baltic Clean Tanker Index — Reflecting the Clean Tanker Market, derived
> from a basket of routes: Composite Index: **RoundedSum (TC1\*0.2, TC2_37\*0.2, TC5\*0.2, TC6\*0.2,
> TC23\*0.2)\*4.32344602027436000**

That is character-for-character your formula. Five routes, 20% each, TC16 nowhere in it.

**Your vintage is one behind.** You worked from v8.6 (June 2026); the current published guide is
v8.7 (August 2026). This does **not** affect you: the guide's own version-history table records
v8.6 (June 2026) as "Corrections to reference numbers in section 13 / Update to HSPTC weighting
under BHSI / Change to the BDTI Composition under the BHI (Removed TD18 and added TD32) / Removal
of TD18, TD18$ and TD18-TCE in BDTI", and v8.7 (August 2026) as a single line: "Addition of
TD34-TCE in BDTI." Neither touches the BCTI. Your Appendix 2 reading survives intact into the
current vintage.

The version history also date-stamps the change you are asking about, at **v8.3, April 2026**:

> "Removal of TC16, TC16$ and TC16-TCE (BCTI)" · "Change to the BCTI weighting and multiplier (BHI)"

and, at **v7.9, October 2025**: "Addition of TC24 to BCTI".

In the whole of v8.7, the string "TC16" occurs only inside that version-history table. It is gone
from Appendix 2 entirely, exactly as you said.

---

## 2. Circular 14/26 — TC16 cessation. CONFIRMED in full.

https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular----14-26--change-announcement---cessation-of-tc16--tc16.html

**A warning about this URL.** The page's own title is `Circular :  14/26: …` — a stray colon and a
double space — which mangled its slug into `circular----14-26--…`. As a result this circular is
absent from the Baltic's own Circulars index page and invisible to search engines: every search I
ran for "Circular 14/26" returned nothing. I reached it by walking the Previous/Next chain forward
from Circular 12/26. Anyone who tries to verify this by searching will wrongly conclude the
circular does not exist.

Header: "BCTI WET Tanker — **10 Mar 2026** — Circular 14/26: Change Announcement - Cessation of
TC16, TC16$ and TC16-TCE. Family: BCTI. Index: TC16, TC16$ and TC16 TCE. Category: Change
Announcement."

Body, verbatim: *"Follow a market consultation, the Baltic Index Council (BIC) has given approval
for the cessation of the following indices. **Last day of reporting will be Friday 10 April 2026.**"*
("Follow" is the Baltic's own typo.)

| Short Code | Unit | Short Description | Long Description |
|---|---|---|---|
| TC16 | Worldscale | 60K ARA to Offshore Lome | 60,000mt CPP. Amsterdan-Rotterdam-Antwerp to West Africa (Amsterdam to offshore Lome). Laydays/Cancelling 10/14 days from index date. Age max 15 years, 3.75% total commission. |
| TC16$ | $/mt | 60K ARA to Offshore Lome | (identical long description) |
| TC16-TCE | $/day | LR1 Amsterdam to offshore Lome | Timecharter Equivalent basis LR1 (**LR1-75**), delivery Off-shore Lome for a round voyage loading Amsterdam. 2 days load. 2 days discharge. 1 day waiting. |

Circular ID: `CA/Wet/202603/14/N`.

**Verdict: your claim is confirmed on all three elements** — circular number, date 10 March 2026,
and last reporting 10 April 2026.

**Independently corroborated by the market data.** The Baltic's weekly tanker round-up for
week 15, published 10 Apr 2026
(https://www.balticexchange.com/en/data-services/WeeklyRoundup/tanker/news/2026/tanker-report-week-15.html),
still carries the route: *"the TC16 60kt ARA/West Africa index. This took the Baltic TCE for the
route to $75,300/day round trip"* at WS347. The week-16 report dated 17 Apr 2026
(https://www.balticexchange.com/en/data-services/WeeklyRoundup/tanker/news/2026/tanker-report-week-16.html)
has no TC16 and no ARA/West Africa paragraph at all. The route stops exactly where the circular
says it stops.

---

## 3. Circular 25/26 — the multiplier. CONFIRMED, including the "why".

https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-25-26--change-announcement---update-to-bcti-multiplier.html

Header: "BCTI WET Tanker — **12 Apr 2026** — Circular 25/26: Change Announcement - Update to BCTI
Multiplier. Family: BCTI. Index: BCTI. Category: Change."

Body, verbatim:

> "Following the cessation of TC16 it will no longer contribute to the BCTI.
> The new BCTI multiplier has been calculated as **4.32344602027436000** and will be applied from
> **13 April 2026**."
>
> "The new multiplier has been calculated following the methodology set out in the **GMB Appendix 3,
> Calculation Methodologies, Section 3 (Headline Indices)**."

Cross-references given in the circular: `MC/Tankers/202601/5/N` (the consultation on cessation of
TC16 — Clean 60,000mt ARA to Offshore Lome) and `CA/Wet/202603/14/N` (the cessation itself).
Own ID: `CA/Tankers/202604/25/N`.

**Verdict: confirmed on every point, including the interpretive one you flagged.** The circular
says in terms that the multiplier was *calculated under an existing published methodology* as a
consequence of TC16 leaving. It is a mechanical rebase to preserve index continuity, not a
discretionary reweighting. Your reading is the correct one, and the circular says so itself.

Digits match exactly: 4.32344602027436 (the circular writes 4.32344602027436000 — trailing zeros,
same number).

Timeline, with no gap day: cessation announced 10 March; last reporting Friday 10 April; multiplier
circular issued Sunday 12 April; five-route BCTI live Monday 13 April.

---

## 4. The superseded six-route vintage — still live on the Baltic's own website

You asked me to establish that the six-route BCTI at 4.540991088 is the old vintage. It is, and the
evidence is more embarrassing than you probably expected: **the Baltic is currently publishing two
different obsolete BCTI definitions on its own public pages.**

**Vintage A — six routes, 4.540991088.**
https://www.balticexchange.com/en/data-services/market-information0/tankers-services.html
("Clean" accordion), verbatim:

> Baltic Clean Tanker Index (BCTI): Average (TC1, TC2_37, TC5, TC6, **TC16**, TC23)\***4.540991088**

Vintage evidence: the Baltic's own sitemap gives this page `<lastmod>2026-02-25</lastmod>`
(https://www.balticexchange.com/en.sitemap.xml) — i.e. last touched **before** the 10 March
cessation notice. That timestamp is the proof that this is the pre-April vintage rather than a
competing current claim.

**Vintage B — older still: six routes with TC9, multiplier 4.54072288.**
https://www.balticexchange.com/en/data-services/market-information0/indices.html, verbatim:

> Baltic Clean Tanker Index (BCTI): Average (TC1, TC2_37, TC5, TC6, **TC9**, **TC16**)\***4.54072288**

This one predates TC23's entry into the basket altogether. Same page also still lists TD12, TD17
and TD24 and knows nothing of TC19–TC24 — a much older snapshot that was never retired.

Note the *form* difference between these pages and the Guide: the web pages write
"Average(routes) × k", the Guide writes "RoundedSum(each × 0.2) × k". Algebraically that is the same
construction — equal weights, then scale — so the forms are not in conflict. Only the **membership**
and the **constant** differ, and on both the Guide is right and the web pages are stale.

Practical consequence worth flagging to anyone downstream: a shipbroker who takes the BCTI
definition from balticexchange.com's marketing pages today gets a six-route index with a
~5% too-large multiplier and a constituent that stopped being published in April.

---

## 5. The five constituents — definitions confirmed three ways

**Source 1 — GMB v8.7 Appendix 2, section "8. Baltic Exchange Clean Tanker"** (extracted from the
PDF above). **Source 2 — the Baltic interactive route map**,
https://www.balticexchange.com/en/data-services/routes.html, a separately-maintained publication
surface whose route long-descriptions are embedded in the page markup. **Source 3 — the market
data** in the weekly round-ups, which shows the quoting unit in practice.

| Route | Unit (GMB) | Long description (GMB v8.7, verbatim) | Route map agrees? |
|---|---|---|---|
| TC1 | Worldscale | 75,000mt CPP/Naphtha condensate. Middle East Gulf to Japan (Ras Tanura to Yokohama). Laydays/Cancelling 30/35 days from index date. Age max 15 years. 3.75% total commission. | Yes, verbatim |
| TC2_37 | Worldscale | 37,000mt CPP/UNL. Continent to US Atlantic coast (Rotterdam to New York). Laydays/cancelling 10/14 days. Age max 15 yrs. 3.75% total commission. | Yes, verbatim |
| TC5 | Worldscale | 55,000mt CPP/UNL naphtha condensate. Middle East Gulf to Japan (Ras Tanura to Yokohama). Laydays Cancelling 30/35 days. Age max 15 years. 3.75% total commission. | Yes, verbatim |
| TC6 | Worldscale | 30,000mt CPP/UNL. Algeria to European Mediterranean (Skikda to Lavera). Laydays/Cancelling 7/14 days. Age max 15 years. 3.75% total commission. | Yes, verbatim |
| TC23 | Worldscale | 30,000mt CPP/UNL/ULSD. Amsterdan-Rotterdam-Antwerp to UK Continent, Laydays/Cancelling 5/10 days. Age Max 15 years. Total commission 3.75% | Yes, and the map adds the ports |

**All five match your derivation exactly** on tonnage, grade, lane and — where the Guide gives them
— ports. Two additions worth carrying into your data:

- **TC23's port pair.** The GMB long description gives only "ARA to UK Continent". The route map
  gives **"ARA to UK-Cont (Amsterdam to Le Havre)"**, and the GMB's own TC23-TCE row confirms it:
  "delivery **Le Havre** for a round trip Loading **Amsterdam**". Your summary has no ports for
  TC23; they exist, and they are Amsterdam → Le Havre.
- **TC23's grade string** on the route map is "CPP/UNL/ULSD **middle distillate**" — the trailing
  qualifier is the Baltic's, and is dropped in the GMB row.

**Independent (non-Baltic) corroboration of TC6's ports.** ICE's *Wet Freight Futures Contract
Specifications*, https://www.ice.com/publicdocs/circulars/14046%20attach%201.pdf, section 6, is
titled "**TC6 FFA - Skikda to Lavera (Cross Med) (Baltic) Balmo Future**" and describes it as based
on "the Baltic Exchange index for TC6 - Skikda to Lavera (Cross Med)". An exchange writing those
port names into a settling contract is as hard an outside confirmation as exists. The same document
gives TC2 as "Northwest Europe to US Atlantic Coast" and TC14 as "USGC to Continent".

*Caution on that PDF:* its section 4, "TC5 FFA – Arabian Gulf to Japan (**Platts**) Balmo Future",
settles against Platts Clean Tankerwire's "AG to Japan 55kt route", **not** the Baltic. Same route
label, different benchmark administrator. It corroborates the 55kt AG/Japan market definition but
says nothing about the Baltic TC5 assessment.

**Corroboration from the market data.** The 10 April 2026 round-up (Baltic original at
week-15 URL above; independent mirror at https://theedgemalaysia.com/node/799455) quotes TC1
WS469→WS531, TC2 WS315, TC5 WS555, TC6 WS527, TC23 WS476 — all five in Worldscale points, as the
Unit column says.

---

## 6. Standard vessels — all four confirmed, with dwt

GMB v8.7 Appendix 2, TCE rows and vessel rows, verbatim:

| TCE route | Vessel invoked |
|---|---|
| TC1-TCE | "Timecharter Equivalent basis LR2 (**LR2-115**), delivery Yokohama for a round voyage loading Ras Tanura. 2 days load. 2 days discharge. 0.5 days waiting." |
| TC2_37-TCE | "Timecharter Equivalent basis MR (**MR50**), delivery New York for a round voyage loading Rotterdam. 2 days load. 2 days discharge. 1 day waiting." |
| TC5-TCE | "Timecharter Equivalent basis LR1 (**LR1-75**), delivery Yokohama for a round voyage loading Ras Tanura. 2 days load. 2 days discharge. 1 day waiting." |
| TC6-TCE | "Timecharter Equivalent basis Handy (**HANDC37**), delivery Lavera for a round voyage loading Skikda. 2 days load. 2 days discharge. 1 day waiting." |
| TC23-TCE | "Timecharter Equivalent basis Handy (**HANDC37**) delivery Le Havre for a round trip Loading Amsterdam, 2 days loading, 2 days discharge, 1 day waiting" |

Vessel definitions:

| Code | Definition |
|---|---|
| LR2-115 | Baltic Standard LR2 — **115,000 DWT**, non-scrubber fitted, 13kn on 35.3mt MFO laden, 12kn on 25.3mt MFO ballast, 11kn on 27.0mt MFO Eco laden, 11kn on 21.0mt MFO Eco ballast; 5mt at load, 44mt discharge, 6mt waiting |
| LR1-75 | Baltic Standard LR1 — **75,000 DWT**, non-scrubber fitted, 13kn on 30.5mt laden, 12kn on 24.5 ballast, 11kn on 22.5mt Eco laden, 11kn on 20.5mt Eco ballast; 5mt load, 32mt discharge, 5mt waiting |
| MR50 | Baltic Standard MR — **50,000 DWT**, not scrubber fitted, 13kn on 23.3mt laden, 12kn on 17.0mt ballast, 11kn on 18mt Eco laden, 11kn on 16.5mt Eco ballast; 5mt load, 25mt discharge, 5mt waiting |
| HANDC37 | Baltic Standard Clean Handy — **37,800 DWT**, not scrubber fitted, 13kn on 21.3mt laden, 12kn on 16.8mt ballast, 11kn on 14.5mt Eco laden, 11kn on 12.8mt Eco ballast; 5mt load, 20mt discharge, 5mt waiting |

Your four assignments and all four dwt figures are exactly right. Independent partial confirmation
of the naming convention comes from Circular 14/26, outside the Guide: "Timecharter Equivalent
basis LR1 (LR1-75)".

Note there is a *separate* dirty-side vessel **HAND37** ("Baltic Standard Dirty Handy", also
37,800 DWT). HANDC37 (clean) and HAND37 (dirty) differ by one letter and by heating consumption
(the dirty vessel carries "6mt MFO Heating"). Easy to conflate; don't.

---

## 7. TC24 — confirmed, and the missing grade is genuinely missing

**Go-live.** Circular 27/25:
https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-27-25--new-index---tc24-go-live-.html

Header: "BCTI WET Tanker — **29 Sept 2025** — Circular 27/25: New Index - TC24 Go Live.
**Family: BCTI.** Index: TC24. Category: New Index." Body: "We are pleased to announce that,
following BIC approval, **TC24 will commence live reporting from 29 September 2025**."
Circular ID `NI/Tankers/202510/27/N`.

| Short Code | Unit | Short Description | Long Description |
|---|---|---|---|
| TC24 | `$` | Clean 38k US Gulf to West Coast South America | 38,000mt. US Gulf to West Coast South America. Laydays/Cancelling 5/10 days from index date. Double hull, age max 15 years. 3.75% total commission. |

GMB v8.7 Appendix 2 carries the identical row, plus a paired `TC24$` at unit `$/mt` with the same
long description.

**Family, not headline: confirmed.** The circular's own header says "Family: BCTI"; the GMB version
history records "Addition of TC24 to BCTI" at v7.9 (Oct 2025); and the v8.7 headline formula in
section 1 above contains five routes, none of them TC24. Both halves of your claim hold.

**Your low-confidence item — the cargo grade and the ports.** Your instinct was right and the gap
is real, not a gap in your reading:

- **Cargo grade: does not exist anywhere public.** The Baltic's long description begins literally
  "38,000mt." with no grade at all — the only clean route in Appendix 2 with no grade string. The
  only grade word attached to TC24 anywhere is "Clean" in the Short Description. Every other clean
  route names CPP, UNL, ULSD, naphtha or middle distillate. **UNVERIFIED — and I am fairly
  confident it is unverifiable, because the Baltic has not specified one.** Treat "clean, grade
  unspecified" as the correct entry rather than guessing CPP/UNL by analogy with TC21.
- **Ports: none specified; the load/discharge is a range.** "US Gulf to West Coast South America"
  with no bracketed port pair, unlike TC21 (Houston to Pozos Colorados) or TC18 (Houston to Santos).
  There is also no TC24-TCE row in Appendix 2, so no delivery/loading port can be inferred that way
  either.
- **What is public about the discharge.** The Baltic's own weekly reporting consistently renders
  the route as **"TC24 38kt US-Gulf/Chile"** — e.g. https://theedgemalaysia.com/node/769504
  (5 September 2025 round-up), verbatim: *"The new Baltic TC24 38kt US-Gulf/Chile took an US$800,000
  hit, dropping the index to US$2.09 million."* So in the Baltic's own market commentary the WCSA
  leg is Chile. That is commentary shorthand, **not** a specification, and I would not put it in a
  specification field.

**One thing that looks like a contradiction and is not.** That TC24 quote is dated 5 September
2025 — three weeks *before* the 29 September go-live. The explanation is a public trial:
Circular 24/25, "New Index - TC24 on Public Trial",
https://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-24-25--new-index---tc24-on-public-trial.html.
The report calls it "**the new** Baltic TC24", consistent with trial publication. So the 29
September go-live date stands.

---

## 8. Lump sum vs Worldscale for TC15, TC20, TC21, TC24 — your inference is correct

You inferred lump-sum pricing for all four from a bare `$` in the Unit column, with explicit
"lump sum" wording only for some. **The inference is right, and there is a clean structural proof
of it rather than an analogy.**

**The structural proof.** In GMB v8.7 Appendix 2 every clean route is published as a *pair*: a base
code and a `$`-suffixed twin. The twin always carries unit `$/mt`. Examples read straight off the
appendix:

| Base | Base unit | Twin | Twin unit |
|---|---|---|---|
| TC1 | Worldscale | TC1$ | $/mt |
| TC5 | Worldscale | TC5$ | $/mt |
| TC6 | Worldscale | TC6$ | $/mt |
| TC23 | Worldscale | TC23$ | $/mt |
| TC15 | **$** | TC15$ | $/mt |
| TC20 | **$** | TC20$ | $/mt |
| TC21 | **$** | TC21$ | $/mt |
| TC24 | **$** | TC24$ | $/mt |

`$/mt` is already occupied by the twin. So the bare `$` on the base code cannot mean per-tonne; the
only remaining dollar-denominated convention is a lump sum for the stated cargo. The same
distinction appears outside the Guide, in Circular 14/26, which writes "Worldscale" for TC16 and
"**$/mt**" for TC16$ — the Baltic writes `$/mt` explicitly whenever it means per tonne.

**The empirical proof.** The Baltic's own weekly reporting quotes all four in millions of dollars,
which can only be lump sums for the stated cargo (10 April 2026 round-up unless noted):

| Route | Quote | Implied $/mt if it were per-tonne |
|---|---|---|
| TC15 (80,000mt) | $11,450,000 | absurd |
| TC20 (90,000mt) | $9.6 million | absurd |
| TC21 (38,000mt) | $2.43 million | absurd |
| TC24 (38,000mt) | $2.09 million (5 Sep 2025) | absurd |

**Explicit wording, for completeness.** In v8.7, only TC15 carries lump-sum wording in its long
description: "This route to be reported on a US$ lumpsum basis" (and identically on TC15$). The
Baltic's route map adds it for TC20 too — "This reported in $/lumpsum and does not contribute to
to the BCTI" — and for TC15 — "This roue is reported basis US$ lumpsum" (both typos theirs).
Neither surface says it for TC21 or TC24.

**Two small corrections to your framing:**

1. You wrote that the guide "says 'lump sum' in the long description only for TC15 and TC20". In
   **v8.7 that is true only of TC15** — TC20's long description in v8.7 is just "90,000mt CPP/UNL
   middle distillate. Middle East Gulf to UK-Continent (Jubail to Rotterdam). Laydays/Cancelling
   15/20 days from index date. Double hull, age max 15 years. 3.75% total commission." with no
   lump-sum sentence. Either v8.6 differed here, or the TC20 lump-sum wording you saw came from the
   route map. Worth re-checking your v8.6 copy; it does not change the answer.
2. The bare `$` is **not** unique to lump-sum routes in the way "the guide gives no unit" suggests —
   it is a deliberate unit code that contrasts with `$/mt` and `Worldscale`. Treat `$` as
   "US$ lump sum" in your schema, not as a missing value.

**A stale-data trap, found while checking this.** The Baltic route map says TC8 is "reported in
$/ton". The Baltic's own weekly reports quote TC8 at "$6.72 million" (10 Apr 2026) and
"$2.97 million" (5 Sep 2025) — lump sums. The route map is stale on TC8's unit. Use its route
*geography*, which is corroborated elsewhere; do not use its unit statements. (TC8 is not a BCTI
constituent, so this does not touch your five, but it shows the page cannot be trusted on units.)

---

## 9. MA2TCE and MP2TCE — both constituent lists confirmed, twice

**Baltic, GMB v8.7 Appendix 2, opening rows of the Clean Tanker table, verbatim:**

| Short Code | Unit | Short Description | Long Description |
|---|---|---|---|
| MA2TCE | $/day | MR Atlantic Basket | "MA2TCE is a Timecharter Equivalent Average on **triangulation basis** of **TC2_37 TCE, TC14 TCE**" |
| MP2TCE | $/day | MR Pacific Basket | "MP2TCE is a Timecharter Equivalent Average on **triangulation basis** of **TC11 TCE, TC12 TCE**" |

Both of your constituent lists are confirmed word for word, including the triangulation basis.

**Independent confirmation of MA2TCE from ICE.** The Wet Freight Futures spec
(https://www.ice.com/publicdocs/circulars/14046%20attach%201.pdf), section 1:

> "**TC2_37 FFA Triangulation with TC14 FFA – CPP/UNL Continent to USAC (Baltic) Future**",
> Contract Symbol **TCD**, Contract Size **"1 day of time charter"**, "A monthly cash settled
> freight future based on the Baltic Exchange index for TC2_37 FFA Triangulation with TC14 –
> CPP/UNL Continent to USAC"

That is MA2TCE under ICE's naming, and it confirms all three disputed elements independently: the
constituents (TC2_37 and TC14), the combination basis (triangulation, in the contract title), and
that the quantity is a TCE — contract size is a *day of time charter*, whereas the TC2 and TC14
Balmo contracts in the very same document are sized in 1,000 metric tonnes.

**Corroboration from the Baltic's market commentary.** The week-15 and week-16 2026 tanker reports
both name the series in running text: "The **MR Atlantic Triangulation Basket TCE** went from
$97,808/day to $106,486/day" (week 15) and "…from $110,000/day to $106,000/day" (week 16). Note
the Baltic's commentary calls it the "MR Atlantic **Triangulation** Basket", the Guide's short
description says "MR Atlantic Basket", and ICE says "TC2_37 FFA Triangulation with TC14" — three
names, one series.

**Also confirmed in passing** (Baltic route map): TC11 = 40,000mt CPP, South Korea to Singapore,
laydays/cancelling 10/17 days; TC12 = 35,000mt naphtha condensate, West coast India to Japan
(Sikka (Jamnagar) to Chiba), laydays/cancelling 7/14 days; TC14 = 38,000mt CPP/UNL/diesel, US Gulf
to Continent (Houston to Amsterdam).

**One historical wrinkle worth knowing.** The GMB version history records "**MA2TCE deleted from
Baltic Forward Assessments** Clean Tanker" at v7.8 (August 2025), and earlier "Removed MA2TCE-FFA
from BFA Tankers as this has now discontinued" at v6.8 (Nov 2024). Those deletions are from the
*forward assessment* set, not from the spot index set — MA2TCE the spot TCE basket is alive and in
Appendix 2 of v8.7, and is still quoted weekly. If you carry a forward-curve field anywhere, don't
assume an MA2TCE forward curve exists.

---

## 10. Discrepancies and defects found (nothing that changes your derivation)

1. **The Baltic publishes two stale BCTI formulas on its own site** (section 4). Neither matches
   the Guide. This is the biggest practical hazard in this whole area.
2. **Circular 14/26 is effectively unfindable** — malformed title, malformed slug, absent from the
   Circulars index, not indexed by search engines (section 2). The URL is recorded above.
3. **TC21-TCE is mislabelled inside the Guide.** Appendix 2 reads "Timecharter Equivalent basis
   **Handy (MR50)** delivery Pozos Colorados…" — MR50 is the Baltic Standard **MR**, not a Handy.
   Every other MR50 row says "MR (MR50)". A Baltic labelling error, not a substantive one.
4. **Recurring Baltic typos** to expect in the long descriptions: "Amsterdan" for Amsterdam
   (throughout TC16, TC19, TC23), "Pozos Collorados" on the route map vs "Pozos Colorados" in the
   Guide, "this roue" for route in TC15, "does not contribute to **to** the BCTI".
5. **TC8's unit is stated wrongly on the route map** ($/ton vs the lump sums actually published)
   (section 8).
6. **The interactive route map is itself an inconsistent vintage** — it lists neither TC16 nor
   TC24, so it is not simply "pre-April 2026" or "post-April 2026"; it is a partial snapshot. Use
   it for geography, cross-checked, and not as a primary reference.

---

## 11. What I could not close

- **No non-Baltic source states the BCTI multiplier.** Searching the literal string
  "4.32344602027436" returns nothing anywhere on the public web. Both confirmations of the
  multiplier (Circular 25/26 and GMB v8.7) come from the Baltic. That is inherent — the
  administrator is the only authority on its own scaling constant — but it means the multiplier is
  **single-sourced in substance**, even though it is double-sourced in documents. No exchange
  restates it, because FFAs settle on the underlying routes, never on the composite.
- **TC24's cargo grade: UNVERIFIED and probably non-existent** (section 7). Not a research failure;
  the Baltic has not specified one.
- **TC24's ports: UNVERIFIED.** Range only ("US Gulf to West Coast South America"). "Chile" appears
  only in commentary.
- **The TC16 cessation consultation circular** (`MC/Tankers/202601/5/N`, referenced by Circular
  25/26) was not opened. Its circular number in the NN/26 series is unknown to me; only its
  internal ID is public via the cross-reference. Nothing depends on it.
- **No independent exchange source found for TC1, TC5 or TC23 route definitions.** ICE's public
  wet-freight spec covers TC2, TC5(Platts), TC6 and TC14 only. TC1, TC5(Baltic) and TC23 rest on
  two Baltic surfaces (Guide + route map) that agree verbatim.
