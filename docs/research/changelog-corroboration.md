# Baltic route changelog — independent corroboration

**Status: DRAFT 3 (in progress). Access date for all sources: 2026-08-18.**

Everything below was read from a page actually opened. Where an item could not be corroborated it
says so, in the item's own section, with what specifically is missing.

---

## A. The public change-announcement channel

The Baltic Exchange publishes a public, dated **Circulars** archive:

> **https://www.balticexchange.com/en/data-services/Circulars.html**

Filterable by sector tab (All / Dry / Tanker / Gas / Container / Asset) and by year (2016–2026).
I enumerated the full public list programmatically: **481 unique circulars**, oldest 18 Jan 2016,
newest 13 Aug 2026 (Circular 51/26).

Every circular carries a machine-readable reference of the form `<TYPE>/<Sector>/<YYYYMM>/<num>/N`:
- `NI` = New Index, `CA` = Change Announcement, `MC` = Market Consultation,
  `MA` = Market Announcement.

**There is no separate "index change" or "consultation" landing page.** Consultations are published
as circulars in that same archive (e.g. Circular 23/26 "Consultation - Cessation of TD18…",
Circular 05/26 "Consultation - Cessation of TC16…", Circular 44/26 "Consultation - Back up Plan -
Middle East Gulf Tanker Indices"). Consultation *papers* and *summaries* are linked from inside the
circular and are frequently **members-only** — the circular itself is public, the paper often is not.

### Two access caveats that matter for this project
1. `www.balticexchange.com` serves a bot-challenge interstitial to plain HTTP fetchers. All content
   below was read through a real browser session.
2. **The public archive has holes in the numbering.** 2026 runs to at least 51/26, but numbers
   03, 17, 19, 20, 30, 43, 45, 47, 50 etc. are only partly present and several are absent from the
   public list entirely. So *"no circular found" is not proof that no change was announced* — some
   circulars are member-only. I flag this everywhere it bites below.

---

## B. Item-by-item corroboration

### 1. v8.6 (June 2026) — TD18 removed, TD32 added to the BDTI — **CORROBORATED. Effective 1 July 2026.**

Three separate circulars carry this change.

| Circular | Announced | Says |
|---|---|---|
| **23/26** Consultation - Cessation of TD18, TD18$ and TD18 TCE | 09 Apr 2026 | consultation opens |
| **31/26** `CA/Tankers/202605/31/N` | **13 May 2026** | BIC approved cessation; **last day of reporting Tuesday 30 June 2026**; "From the 1 July 2026 TD18 will be replaced in the BDTI Headline index by TD32 (30k Cross NW Europe)." |
| **42/26** `CA/Tankers/202607/42/N` | **03 Jul 2026** | "As of **1 July 2026**, TD32 will be included in the BDTI headline calculation. The BDTI multiplier will remain unchanged at 8.415737054." |

- 31/26: http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-31-26--change-announcement---cessation-of-td18--td18--a.html
- 42/26: http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-42-26---change-announcement---change-to-the-bdti.html

TD32 itself went live earlier — Circular **21/26** (`NI/Tankers/202604/21/N`), dated **06 Apr 2026**:
"following a period of successful trial reporting and subsequent BIC approval, the following index
will go live as of **13 April 2026**." Public trial had begun per Circular 10/26 (27 Feb 2026).
- 21/26: http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-21-26--new-index---td32--30k-dirty-cross-nw-europe--go-.html

**Post-change BDTI formula, verbatim from Circular 42/26:**
```
RoundedSum(TD2*0.0909090909, TD3C*0.0909090909, TD6*0.0909090909, TD7*0.0909090909,
           TD8*0.0909090909, TD9*0.0909090909, TD14*0.0909090909, TD15*0.0909090909,
           TD19*0.0909090909, TD20*0.0909090909, TD32*0.0909090909) * 8.415737054
```
11 routes, equal weight, multiplier unchanged.

**Route descriptions confirmed (use these, not the old ones):**
- TD18 (ceased): Worldscale, "30K Baltic to UK-Continent", 30,000mt fuel oil, Tallinn to Amsterdam,
  laycan 10/15 days, double hull, age max 15 yrs, 3.75% total commission. TD18$ ($/mt) and TD18-TCE
  ($/day, basis HAND37, delivery Amsterdam, round voyage loading Tallinn) ceased with it.
- TD32 (live 13 Apr 2026): Worldscale, "30K Cross NW Europe", 30,000mt fuel oil, **Gothenburg /
  Fredericia range to Rotterdam**, laycan 5/10 days, **age max 20 years**, 3.75% total commission.

> **Watch the date.** The Guide is stamped June 2026 but the BDTI composition change is effective
> **1 July 2026**. A June-dated guide describing the post-change BDTI is describing a future state.

---

### 2. v8.5 (June 2026) — S6TC removed from the BSI — **NOT CORROBORATED.**

I could find **no** Baltic circular announcing an S6TC cessation or its removal from the BSI.
- Site-wide search for `S6TC` on balticexchange.com returns **4 results, none of them a circular** —
  only the Guide to Market Benchmarks PDF (twice) and a "Baltic Decimal Point Assessment and
  Consultation" PDF.
- Scanning all 481 archived circular titles, the only S6TC-adjacent item is
  **Circular 15/21 – "Change: HS6TC Cessation of Public Reporting on 2/8/2021"** (01 Jul 2021),
  which concerns **HS6TC** (a *Handysize* index), not S6TC, and is five years earlier.

What this means, stated plainly: either the announcement was made in a member-only circular that is
not in the public archive, or the change was documented only in the Guide. **I cannot give you an
announcement date or an effective date for the S6TC removal.** Do not assert one.

The nearest-in-time BSI circulars I did find are Circular 36/26 "BSI restatement" (28 May 2026 — a
technical restatement following a 27 May 2026 error affecting S2, S8, S10, S10TC, S11TC & BSI, not a
composition change) and Circular 38/26 "S10TC Timeline Update" (16 Jun 2026, see §C).

---

### 3. v8.3 (April 2026) — **CORROBORATED in four parts.** All effective 13 April 2026.

**(a) TC16 variants removed.** Circular **14/26** `CA/Wet/202603/14/N`, dated **10 March 2026**:
"the Baltic Index Council (BIC) has given approval for the cessation of the following indices.
Last day of reporting will be **Friday 10 April 2026**." — TC16, TC16$, TC16-TCE.
(TC16 = Worldscale, 60K ARA to Offshore Lome, 60,000mt CPP, Amsterdam to offshore Lome, laycan 10/14,
age max 15 yrs, 3.75% commission. TC16-TCE basis LR1-75, delivery offshore Lome.)
Preceded by consultation Circular 05/26, 28 Jan 2026 (`MC/Tankers/202601/5/N`).
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular----14-26--change-announcement---cessation-of-tc16--tc16.html

**(b) BCTI weighting changed.** Circular **25/26** `CA/Tankers/202604/25/N`, dated **12 April 2026**:
"Following the cessation of TC16 it will no longer contribute to the BCTI. The new BCTI multiplier
has been calculated as **4.32344602027436000** and will be applied from **13 April 2026**."
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-25-26--change-announcement---update-to-bcti-multiplier.html
Note the mechanism: the "weighting change" is a **multiplier** recalculation consequent on dropping a
constituent, per GMB Appendix 3 §3 (Headline Indices). It is not a discretionary re-weighting.

**(c) HSATC and HSPTC added to the BHSI.** Circular **24/26** `NI/Dry/202604/24/N`, dated
**10 April 2026**: "two Handysize timecharter baskets will go live on **13 April 2026**."
- HSATC, $/day, Handysize Atlantic Timecharter Average — HS1_38 25%, HS2_38 25%, HS3_38 25%, HS4_38 25%
- HSPTC, $/day, Handysize Pacific Timecharter Average — HS5_38 33%, HS6_38 34%, HS7_38 33%
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-24-26--go-live---handysize-atlantic-and-pacific-baskets.html
Announced first in Circular 15/26, 12 Mar 2026.
> **⚠ These HSPTC weightings are already stale.** See §C.1.

**(d) TD28-TCE added.** Circular **26/26** `NI/Tankers/202604/26/N`, dated **13 April 2026**:
"the Baltic Index Council (BIC) has approved live reporting to commence on the following index from
**13th April 2026**." TD28-TCE, $/day, "AFRAMAX Vancouver to China" — TCE basis Baltic Aframax
(AFRA115), delivery Ningbo, round voyage loading Vancouver, 2 days load / 2 days discharge /
0.5 days waiting. Public trial announced Circular 18/26, 30 Mar 2026.
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular26-26--new-index--td28-tce--dirty-80k-vancouver-to-china.html

**(e) TD32 added** — same evidence as item 1; live **13 April 2026**.

---

### 4. v8.2 (February 2026) — TD33 added to the BDTI — **CORROBORATED, with one correction.**

Circular **08/26** `NI/Tankers/202602/08/N`, dated **09 February 2026**: "following BIC approval,
TD33 will commence live reporting from **10 February 2026**."
TD33 = Worldscale, "Dirty 145k US Gulf to ARA", 145,000mt, US Gulf to Amsterdam-Rotterdam-Antwerp
(Corpus Christi to Rotterdam), laycan 10-20 days, age max 15 yrs, 3.75% total commission.
Public trial: Circular 02/26, 05 Jan 2026.
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2026/circular-08-26--new-index---td33-go-live-.html

> **Correction worth carrying into the project.** TD33 was added to the **BDTI family** (the circular
> is headed "Family: BDTI"). It is **not** in the BDTI *headline composite* — the headline formula
> published in Circular 42/26 on 3 July 2026 lists TD2, TD3C, TD6, TD7, TD8, TD9, TD14, TD15, TD19,
> TD20, TD32 and does not include TD33. The same is true of TD27, TD28, TD29, TD34. If the changelog
> says "added to the BDTI" without qualification, that is ambiguous and should be read as
> *family membership*, not *headline constituent*.

---

### 5. v8.1 / v8.0 (January 2026) — **PARTLY CORROBORATED.**

**(a) BCI table and headline index calculation revised — CORROBORATED.**
- Circular **40/25** `MA/Dry/202512/40/N`, **24 December 2025**: "The fixed differential to be applied
  to derive the C5TC(180) from the C5TC(182) has been calculated as **$3,503**… Following the adoption
  of the new 182,000dwt Index vessel and the transition to the C5TC(182)… the BCI is now based on the
  **C5TC_182 weightings: C8*0.15, C9*0.125, C10*0.35, C14*0.25, C16*0.125** and an updated multiplier
  of **0.11026** has been applied."
  http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-40-25--market-announcement---fixed-differential-for-c5t.html
- Circular **41/25**, **31 December 2025**: "from **2nd January 2026**, the BDI uses the new C5TC(182)
  as the Capesize component, replacing the C5TC(180)."
  http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-41-25--market-announcement---bdi---new-c5tc-182--replac.html
  (Lineage: BCI182 routes on public trial — Circular 32/24, 21 Oct 2024; consultations 11/24, 21/24,
  36/24, 37/24, 44/24 through 2024.)
  **Effective 2 January 2026.**

**(b) BLNG1-3 deleted — CORROBORATED, but the codes need care.**
Circular **32/25** `MA/Gas/202511/32/N`, **07 November 2025**: "following circular
`CA/Gas/202504/9/N` the **LNGC160 vessel and associated indices (BLNG1g, BLNG2g, BLNG3g) will cease
from 23 December 2025** (23/12/2025 will be the last day of calculation). The following associated
Forward curves, BLNG1g-FFA, BLNG2g-FFA, BLNG3g-FFA, will also cease after this date."
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-32-25--market-announcement---cessation-of-blng-160-indi.html
Lineage: consultation Circular 06/25 (27 Feb 2025) → change announcement Circular 09/25 (15 Apr 2025)
→ reminder Circular 32/25 (07 Nov 2025). **Effective: last calculation 23 December 2025.**

> **The deleted codes are BLNG1g / BLNG2g / BLNG3g — the 160,000 cbm ("g") variants — not "BLNG1-3"
> generally.** The 174,000 cbm series (BLNG1-174, BLNG2-174, BLNG3-174) went live 15 December 2023
> per Circular 35/23 and continues. If the Guide's changelog line reads "BLNG1-3 deleted" it is
> shorthand and will mislead anyone who does not know the g-suffix history.

**(c) "$/mt routes added to BCTI and BDTI" — NOT CORROBORATED as new routes.**
I found no circular announcing the *creation* of $/mt routes in January 2026. On the contrary, the
$/mt codes were already in use well before: Baltic **Circular 39/24 "Announcement: Update - Flat Rate
Excluding Carbon"** (2024) enumerates TC6x$, **TC14$**, TC14x$, **TD20$**, TD20x$ as existing indices,
and TD18$ / TC16$ appear as long-standing indices in the 2026 cessation circulars.
So the January 2026 change is most plausibly **the addition of these existing $/mt routes to the
Guide's published tables**, not the launch of new routes. I cannot evidence an announcement date for
a January 2026 "$/mt routes added" event. Treat the Guide's own changelog as the only source.

---

### 6. v7.09 (October 2025) — TC24 added to the BCTI family — **CORROBORATED. Effective 29 September 2025.**

Circular **27/25** `NI/Tankers/202510/27/N`, dated **29 September 2025**: "following BIC approval,
TC24 will commence live reporting from **29 September 2025**."
TC24 = $, "Clean 38k US Gulf to West Coast South America", 38,000mt, laycan 5/10 days, double hull,
age max 15 years, 3.75% total commission.
Public trial: Circular 24/25, 15 Aug 2025.
http://www.balticexchange.com/en/data-services/Circulars/market-announcements-/category-a/2025/circular-27-25--new-index---tc24-go-live-.html

> Note the mismatch: the Guide files this under **October 2025** and the circular's own reference is
> `…/202510/…`, but the circular is **dated 29 September 2025 and the route went live that same day**.
> Use 29 Sep 2025 as the effective date.

---

*(Items 7, 8, 9 and the forward-looking section §C are in progress below.)*
