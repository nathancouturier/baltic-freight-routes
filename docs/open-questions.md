# Open questions

Everything not yet verified to the standard the project sets for itself. Each item names what is
uncertain, why it matters, and what would settle it.

Anything listed here is carried in `data/routes.json` with `"confidence": "medium"` or `"low"` and,
where there is genuinely no source, `"source": null`.

Status key: **OPEN** · **IN PROGRESS** (research running) · **RESOLVED** (moved to a footnote here and
corrected in the data).

---

## OQ-1 — The official guide contradicts itself on three redelivery ranges
**Status: RESOLVED for P2A_82 and P4_82. Still OPEN for TD25.**

**Resolution (2026-08-18):** an independent Panamax route guide (BMTI) restates both routes and sides
with the **long** description in each case — P2A_82 redelivers Hong Kong–South Korea including Taiwan,
P4_82 redelivers Skaw–Gibraltar. Both are now `confidence: high` with two sources.

The consequence is worth stating because it is not cosmetic: **Skaw–Passero includes the Mediterranean,
Skaw–Gibraltar does not.** The map's P4_82 redelivery zone is therefore too large, not merely
differently worded. TD25 remains `medium` — no independent source found for the UK-Continent versus ARA
wording, though the two overlap heavily in practice.

The original analysis follows.

Appendix 2 gives each route a *short description* and a *long description*. For three routes they
disagree:

| Route | Short description | Long description |
|---|---|---|
| P2A_82 | "Skaw-Gibraltar trip to **Taiwan-Japan**" | redelivery **Hong Kong–South Korea range including Taiwan** |
| P4_82 | "Hong Kong-South Korea trip to **Skaw-Passero**" | redelivery **Skaw–Gibraltar range** |
| TD25 | "70K US Gulf to **UK-Continent**" | USG to **Amsterdam–Rotterdam–Antwerp** range (Houston to Rotterdam) |

These are not trivially reconcilable. Skaw–Passero includes the whole Mediterranean as far as Sicily;
Skaw–Gibraltar stops at the Strait. For P4_82 that is a materially different redelivery zone and a
materially different drawn geometry.

**Working assumption:** the **long description is operative**, on the grounds that it is the detailed
contractual wording and the short description is a legacy label. The reference map follows the short
description in all three cases.

**What would settle it:** a Baltic panellist route sheet, an FFA contract specification that quotes the
redelivery range, or direct confirmation from the Baltic. Being checked by the cross-check research.

**How it is handled meanwhile:** the app draws the long-description zone, and the route drawer shows
both wordings with a note that the guide is internally inconsistent. Better to expose the ambiguity than
to pick one silently.

---

## OQ-2 — C7: is "Bolivar" Puerto Bolívar, Colombia, and is the route still live?
**Status: IN PROGRESS. Confidence impact: `medium` on C7.**

The guide says simply **"Bolivar to Rotterdam"**. Puerto Bolívar in La Guajira, Colombia — the export
terminal for the Cerrejón coal mine — is the only plausible reading for a 160 000 mt coal cargo, and it
is what the reference map assumes. But the guide does not spell it out, and there are other Bolívars.

Separately: Cerrejón volumes have fallen sharply and Glencore has signalled reduced output. A route can
remain in the guide while being thinly assessed. Whether C7 still attracts real panellist reporting is a
fair question for a project that presents it as a live benchmark.

**What would settle it:** a broker route list naming Puerto Bolívar explicitly; Baltic publication data
showing recent C7 assessments.

---

## OQ-3 — When did C2 move from long tons to metric tons?
**Status: IN PROGRESS. Confidence impact: `medium` on C2's `last_revised`.**

v8.6 gives C2 as **170 000 mt** iron ore in **$/mt**. Widely-circulated secondary material — and the
reference map — describe C2 as **160 000 long tons** in **$/long ton**, which was correct historically.

The `$/mt` basis is certain (it is in the current guide). The *date of change* is not: the revision
history does not contain a row that obviously corresponds to it. Candidates are v7.0 (Jan 2025, "BCI
descriptions amended"), v8.0 (Jan 2026, "BCI table … revised") or v7.03 (Apr 2025, "BCI 182 (C5TC)
amended"), none of which names C2.

**Consequence:** `definition_effective_date` and `last_revised` for C2 are `null` with
`"confidence": "low"` on those two fields specifically. The definition itself is high confidence.

---

## OQ-4 — TD18 and TC16: discontinued outright, or delisted from the basket only?
**Status: RESOLVED. Both are discontinued. `confidence: high`.**

**Resolution (2026-08-18):** the Baltic's public circular archive settles it. Both were formally ceased
by Baltic Index Council decision, each preceded by a public consultation:

| Route | Consultation | Cessation announced | Last day of reporting |
|---|---|---|---|
| **TC16** (+ TC16$, TC16-TCE) | Circular 05/26, 28 Jan 2026 | Circular 14/26, 10 Mar 2026 | **10 April 2026** |
| **TD18** (+ TD18$, TD18-TCE) | Circular 23/26, 09 Apr 2026 | Circular 31/26, 13 May 2026 | **30 June 2026** |

TD32 went live 13 April 2026 (Circular 21/26) and entered the BDTI headline calculation on **1 July
2026** (Circular 42/26), with the multiplier unchanged at 8.415737054. The BCTI multiplier was
recalculated to 4.32344602027436 and applied from **13 April 2026** (Circular 25/26) — and note the
mechanism: it is a multiplier recalculation *consequent on losing a constituent*, not a discretionary
re-weighting.

Both routes are retained in `routes.json` with `"status": "discontinued"` and their cessation dates, so
the app can explain the gap rather than silently omitting them.

Also recovered: TD18's actual definition was **Tallinn to Amsterdam**, 30 000 t fuel oil — the reference
map's "Baltique → UK-Continent" was a fair paraphrase of it.

The original analysis follows.

Both are absent from Appendix 2 of v8.6 and appear only in the revision history. The revision-history
wording is about *basket composition* ("TD18 removed … to BDTI composition", "TC16 variants removed"),
which strictly describes removal from an index, not cessation of the assessment.

But a route the Baltic still assesses would normally still be specified in Appendix 2. Absence from the
index specifications is strong evidence of discontinuation.

**Working assumption:** `"status": "discontinued"` for both, `"confidence": "medium"`.

**What would settle it:** a Baltic cessation notice. Under BMR the Baltic must publish a benchmark
cessation statement, so one should exist and be findable. Being searched for.

**Why it matters:** the difference between "this route was retired in April 2026" and "this route still
trades but left the basket" is exactly the kind of detail the intended audience will know.

---

## OQ-5 — The `$` pricing unit on TD22, TC20, TC21, TC24, TC15, TD28
**Status: RESOLVED 2026-08-25. `$` means US$ lump sum. Confidence raised to `high` on TD21, TD28 and
TC21; TC24 raised to `medium` for unrelated reasons.**

**Resolution, with a structural proof rather than an analogy.** In Appendix 2 every clean route is
published as a *pair*: a base code and a `$`-suffixed twin, and the twin always carries unit `$/mt`
(TC1/TC1$, TC5/TC5$, TC15/TC15$, TC20/TC20$, TC21/TC21$, TC24/TC24$). Since `$/mt` is already occupied
by the twin, a bare `$` on the base code cannot mean per tonne; the only remaining dollar-denominated
convention is a lump sum for the stated cargo. Circular 14/26 writes `$/mt` explicitly for TC16$, which
confirms the Baltic writes `$/mt` whenever it means per tonne.

**Empirical confirmation.** The Baltic's own weekly tanker round-ups quote all four in millions of
dollars — TC15 at $11,450,000, TC20 at $9.6m, TC21 at $2.43m, TC24 at $2.09m — which can only be lump
sums for the stated cargo.

**A correction to what this document previously said.** It claimed that "for TC15 and TC20 the long
description resolves it — both say the route is reported on a US$ lump-sum basis". **That is wrong for
TC20.** Checked against the local v8.6 copy: TC15 does carry "This route to be reported on a US$
lumpsum basis"; **TC20 carries no such sentence at all.** The lump-sum reading for TC20 rests on the
unit code and the market quotes, not on explicit wording. The conclusion is unchanged; the stated basis
for it was not accurate and now is.

Note the contrast that makes the scheme legible: **TC8 carries the opposite explicit wording** — "This
route to be reported as US$ per mt" — and its unit column reads `$/mt`. So the guide is explicit at
both ends of the convention and silent only in the middle.

`$` is therefore recorded as a deliberate unit code meaning US$ lump sum, not as a missing value.

The original analysis follows.

Most tanker routes carry `Worldscale` in the unit column. A handful carry a bare **`$`**. For TC15 and
TC20 the long description resolves it — both say the route is reported on a **US$ lump-sum** basis. For
**TD22, TD21, TC21, TC24 and TD28** the unit column shows `$` but the long description does not say
"lump sum".

Two readings: either `$` means lump sum throughout, or it is shorthand distinguishing the base route
from its parallel `$/mt` variant (every one of these also has a `CODE$` sibling quoted in `$/mt`).

**Working assumption:** `$` = US$ lump sum, `"confidence": "medium"`, flagged in the UI as
"lump sum (unverified)" rather than stated flatly.

---

## OQ-6 — Guide version dates are not effective dates
**Status: IN PROGRESS. Confidence impact: `medium` on every `definition_effective_date` and `last_revised`.**

`route-changelog.md` is built from the guide's own version history. That table records when a change
appeared *in the document*, which may lag or lead the date the index actually changed.

Two rows are also too vague to act on:
- **v6.7 (Sep 2024) — "Baltic Exchange Supramax Index changes"**. No indication which routes.
- **v5.4 (Sep 2023) — "BSI63 corrected"**. Same problem.

**What would settle it:** Baltic index-change notices and the amendment circulars that EEX, ICE, SGX and
CME publish when a Baltic underlying changes. Being searched for.

---

## OQ-7 — Is there a change already announced but not yet effective?
**Status: ANSWERED — yes, several. None changes a current index composition. `confidence: high`.**

**Resolution (2026-08-18):** the Baltic publishes changes as dated circulars at
<https://www.balticexchange.com/en/data-services/Circulars.html>. There is no separate "index change"
page — consultations are circulars too. The archive runs to **Circular 51/26, dated 13 August 2026**,
five days before this build and **two months after guide v8.6**.

Everything in flight after v8.6:

| Circular | What |
|---|---|
| 34/26 | **P12 (US East Coast to India)** — new Panamax route on public trial |
| 33/26 | **P10 (South Africa to India)** — description change |
| 48/26 | TD33-TCE on trial |
| 49/26 | TD32-TCE on trial |
| 46/26 | TD34-TCE to go live |
| 44/26 | Consultation — back-up plan, Middle East Gulf tanker indices |
| 28/26, 29/26 | Consultation and conclusion — methodology change, Middle East Gulf indices |
| 40/26 | Publishing time change, Baltic Indian Ocean indices |
| 11/26, 51/26 | Strait of Hormuz market announcements, incl. an LMA transit-fee condition |

**P9, P10, P11 and P12 do not appear anywhere in guide v8.6** — verified by searching all 121 pages.
They are trial or pre-guide routes. So the project is correct as a picture of the *published indices*,
and there are genuinely new Panamax routes coming that it will not show.

Two consequences, both handled rather than hidden:
1. `meta.json` records the guide version and the circular number the data was checked against, so
   staleness is visible in the UI rather than assumed away.
2. `docs/methodology.md` will carry the data-update procedure: re-read the guide, then walk the circular
   archive forward from the last checked number.

**Residual gap:** the public circular archive has holes in its numbering — several 2026 numbers are
absent from the public list because those circulars are members-only. So "no circular found" is not
proof that no change was announced. This is why OQ-6 stays open for the two vague guide entries.

---

## OQ-8 — What does "TC24 added to the BCTI" mean, given it is not in the composite?
**Status: OPEN. Confidence impact: none on data; it is a labelling question.**

v7.09 (Oct 2025) records *"TC24 added to BCTI"*. But the v8.6 BCTI composite is only TC1, TC2_37, TC5,
TC6 and TC23. So TC24 was added to the **BCTI family** — the group of clean-tanker routes published
under that heading — not to the index basket.

The app therefore needs two distinct fields, and has them: `basket` (which index family the route is
published under) and `basket_weight_pct` (`null` when the route is not a composite constituent). The
same distinction applies to TD22/TD23/TD25/TD26/TD27/TD33/TD34 on the dirty side.

---

## OQ-9 — Time-charter routes have no stem size, and that is correct
**Status: RESOLVED — recorded so it is not mistaken for a gap.**

The brief asks for `stem_size_t` "where the route defines one". Voyage routes define a cargo size
(C2 170 000 mt, P7 66 000 mt, TD3C 270 000 mt …). **Time-charter routes do not** — they hire a vessel
for a period, so the cargo is whatever the charterer loads.

`stem_size_t` is therefore `null` for every T/C route, with `"stem_basis": "not applicable — time
charter"` so a null reads as a deliberate absence rather than a missing lookup. Two T/C routes name a
*cargo basis* without a size (S8_63 and S10_63, "cargo basis coal"); that goes in `commodity`.

---

## OQ-10 — Distances are computed, not sourced
**Status: OPEN by design. Confidence: `medium` on every `distance_nm`.**

No public source gives an authoritative distance for each Baltic route, and the Baltic does not publish
one. Distances in `routes.json` are **computed by this project** as the great-circle sum along the
waypoint chain, which is why the field carries `"distance_method"` naming the chain used.

**Correction (2026-08-18):** I originally wrote here that these would run systematically *shorter* than
a real voyage distance, reasoning that a waypoint chain smooths coastal navigation. Measurement
contradicts that. Checked against rough broker reference distances on eighteen routes, the computed
figures land within **±11 %, most within 5 %**, and skew slightly **long** rather than short — because
the corridors deliberately deviate around land, which adds distance a naive great circle would not have.

| Route | Computed | Rough reference | Delta |
|---|---|---|---|
| TD22 US Gulf → Ningbo via Cape | 15 488 nm | 15 500 | −0 % |
| C2 Tubarão → Rotterdam | 4 973 nm | 5 000 | −1 % |
| TD2 Ras Tanura → Singapore | 3 852 nm | 3 900 | −1 % |
| C3 Tubarão → Qingdao via Cape | 11 479 nm | 11 000 | +4 % |
| P7 Mississippi → Qingdao via Panama | 10 679 nm | 11 500 | −7 % |
| TC15 Skikda → Chiba via Suez | 9 526 nm | 8 600 | +11 % |

The worst cases are short coastal routes, where a single avoidance deviation is a large proportion of
the total, and TC15, where the chain routes via the Luzon Strait rather than the most direct approach
to Japan. The reference figures themselves are rules of thumb, not a published table, so this is a
plausibility check rather than a calibration.

They are presented as approximate and are **not** used to derive anything else. They should not be used
for freight calculation. This is stated in the UI, not just here.

---

## OQ-11 — Canal and strait limits not yet verified
**Status: RESOLVED 2026-08-25 for Panama and Suez. Turkish Straits and Red Sea remain background only.**

**Resolution.** Limits are transcribed from the canal authorities themselves — ACP Notice to Shipping
N-1-2026 and Advisories A-22-2026 and A-25-2026 for Panama, SCA *Rules of Navigation* Article 52 and
Tables 1 and 2 for Suez. `tools/build-canal-constraints.mjs` computes a per-class verdict and writes a
`canal_constraint` object onto **all 71 routes**; the route drawer renders it with a fits/cannot badge
for laden and ballast on each canal, the binding dimension, and the assessment date.

The three findings that changed what the map says:

1. **A VLCC cannot transit Panama at all**, laden or ballast — about 60 m beam against a 51.25 m
   Neopanamax chamber. **Beam is binding, not draft.** This is the reason TD22 is drawn round the Cape
   of Good Hope despite its Baltic definition naming no routing.
2. **A laden Capesize cannot use Panama but can use Suez** — 18.2 m draft against 14.78 m at Panama,
   but at 45 m beam the SCA allows 20.12 m. So a Capesize drawn round the Cape is taking the shorter
   way, not obeying a prohibition, and the app now says which.
3. **The Kamsarmax margin at Panama is 35 cm** on the assessment date and falls to 5 cm from
   3 September 2026 as the authorised draft steps down to 14.48 m. Relevant to P7.

**Still open:** Turkish Straits limits and the current Red Sea transit picture are written up in
`docs/research/constraint-suez-turkish-redsea.md` but are **not** wired into any route record. TD6's
Bosphorus and Dardanelles transit carries no computed verdict. Nothing in the dataset depends on them.

The original item follows.

Needed before Gate 2, because the brief requires a canal-feasibility check and a stated reason whenever
physics forces a Cape routing:

- Panama Neopanamax lock LOA / beam / TFW draft, and the current draft restriction status after the
  2023–24 drought.
- Suez maximum beam and draft, the draft–beam trade-off, and laden-vs-ballast VLCC practice.
- Turkish Straits limits relevant to TD6 (Suezmax ex-CPC).
- Current Red Sea transit levels and whether the Baltic issued any routing guidance.

Until these land, no route carries a `canal_constraint` note.

---

## OQ-12 — Every coordinate is this project's own
**Status: OPEN by design. Confidence: `medium` on waypoints, pending validation.**

Port and chokepoint coordinates come from Natural Earth and from this project's own placement in
navigable water, not from the Baltic. Two specific soft spots:

- **Offshore loading points** — Serpentina FPSO, Bonny Offshore Terminal, Cayo Arcas, the Galveston
  lightering area, "Lomé offshore", Pacific Area Lightering (TD29). These are offshore facilities whose
  published positions vary, and some move. Placement is approximate.
- **Range endpoints** — Skaw–Passero, Dakar–Douala, Fuzhou–Fangcheng and the rest are *zones*. Any
  single coordinate is a representative point, not the definition. The app draws these as zone markers
  rather than pins, and says so.

The land-crossing validator will catch a coordinate that is on land. It will **not** catch a coordinate
that is in the wrong bay.

---

## OQ-13 — Where the load or discharge is a range, which end is drawn?
**Status: OPEN — a design decision, recorded for transparency.**

For a T/C route such as C8_182 (delivery Gibraltar–Hamburg, transatlantic round, redelivery
Gibraltar–Hamburg), there is no single voyage to draw. The round voyage's actual cargo leg is
unspecified — it is whatever the charterer does for 30–45 days.

The app draws the **representative rotation** implied by the description, marks the delivery and
redelivery ends as zones, and labels the drawn track as illustrative. It is not a claim about a specific
voyage. This is a genuine limitation of putting time-charter benchmarks on a map and is stated in the UI
rather than hidden.

---

## OQ-14 — Am I quietly unsure about anything else?

Yes, three things, recorded per the brief's standing instruction:

1. **The reference map may be right and v8.6 wrong on P4_82.** I have resolved OQ-1 in favour of the
   long description, but the map's author chose the short one, and Skaw–Passero is what the Panamax
   market actually quotes for a Pacific-to-Atlantic backhaul. If a broker tells you P4 redelivers
   Skaw–Passero, they are describing the market, and the guide's long description may simply be stale.
   I have followed the document; I am not certain the document is right.

2. ~~**The multipliers are transcribed from a PDF text extraction.**~~ **RESOLVED 2026-08-18.** All four
   are now independently confirmed from Baltic circulars read in a browser, not from the PDF text layer:

   | Multiplier | Value | Independent source | Effective |
   |---|---|---|---|
   | BSI | 0.079112625 | Circular 28/24 | 2 Sep 2024 |
   | BCI | 0.11026 | Circular 40/25 | 2 Jan 2026 |
   | BCTI | 4.32344602027436 | Circular 25/26 | 13 Apr 2026 |
   | BDTI | 8.415737054 | Circular 42/26 | 1 Jul 2026 (unchanged) |

   The BSI figure carries a further, stronger check: applying the eleven weights to a published broker
   route board of 15 April 2025 reproduces the published S11TC of **11,839 exactly**, and
   S11TC − 2,034 reproduces the published S10TC of **9,805 exactly**. That is arithmetic confirmation,
   not just documentary agreement.

3. **Two items reported by the second research pass that I have not personally confirmed.** Both are
   recorded here rather than acted on, because acting on an unconfirmed report is exactly the failure
   mode this project is trying to avoid.

   - **C5TC(180) cessation date.** An early pass gave 24 December 2026; the second pass says that is
     superseded and the correct date is **24 December 2027**, with the FFA open-interest transfer
     targeted for January 2028. I have therefore put **no cessation date at all** into `routes.json`
     rather than pick between them. Do not publish either date until one is confirmed.
   - **The Baltic's own interactive routes map appears to mis-geocode Tubarão.** The second pass reports
     its C2 and C3 origin vertices sitting near 28.4 °S / 48.8 °W — that is Tubarão/Laguna in Santa
     Catarina, roughly 1 200 km south of the iron ore terminal at Vitória, Espírito Santo. This project
     places Tubarão at [-40.22, -20.29], i.e. Vitória, which is the port C2 and C3 actually mean. If the
     report is right, this project's geometry is more correct than the Baltic's own map on this point —
     which is a claim worth being sure of before making it out loud. **Unconfirmed by me.**

4. **I have not verified that v8.6 is the newest edition.** It is the version served at the Baltic's
   canonical GMB URL, last modified 2026-07-01, and the project is being built on 2026-08-18 — so a v8.7
   published in the intervening seven weeks would be served at that same URL and I would have it. But I
   have not found a version-listing page confirming 8.6 is current, so this rests on the assumption that
   the Baltic overwrites one canonical file. That assumption is probably right and is not verified.
