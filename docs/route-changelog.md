# Baltic route changelog

Every route addition, deletion, revision or reweighting affecting the indices in scope, as recorded in
the version-history table of the Baltic Exchange *Guide to Market Benchmarks*.

**Primary source:** Baltic Exchange, *Guide to Market Benchmarks* v8.6 (June 2026), document revision
history. Retrieved 2026-08-18.

**Status of independent corroboration:** the dates below are the *guide's own* version dates. They are
the date the change appeared in the guide, which is not necessarily the date the change took effect in
the index. Independent corroboration of announcement and effective dates from Baltic notices and
exchange circulars is in progress — see `open-questions.md` OQ-6. Until that completes, treat the
effective dates as **unverified**; the *fact* of each change is high confidence, the *date it took
effect* is medium.

---

## Last 24 months — changes that affect what this project must show

These are the ones that make a stale build wrong. All are reflected in `data/routes.json`.

| Guide version | Date | Change | Impact here |
|---|---|---|---|
| **8.7** | Aug 2026 | **Addition of TD34-TCE in BDTI** — the guide's entire changelog line for this version | **None.** TD34-TCE is a Timecharter Equivalent index, not a composite constituent. The BDTI's eleven voyage routes and the BCTI's five are unchanged. This project's data was derived from v8.6 and re-checked against v8.7. |
| **8.6** | Jun 2026 | **TD18 removed from the BDTI composition; TD32 added** | BDTI constituent list changed. TD18 no longer appears in Appendix 2 at all. |
| **8.6** | Jun 2026 | HSPTC weighting updated | Handysize Pacific sub-average. Out of scope unless BHSI is added. |
| **8.5** | Jun 2026 | **S6TC removed from the BSI (discontinued)** | Supramax sub-average retired. |
| **8.4** | May 2026 | TC2_37$, TC6$, TC14$, TD20$, **TD34** added; P4TC-FFA removed | TD34 (Mina Al Fahal → Ningbo, 270 kt) is a new VLCC route. |
| **8.3** | Apr 2026 | **BCTI weighting changed**; **TC16 variants removed**; HSATC and HSPTC added to the BHSI; TD28-TCE and **TD32** added | The BCTI went from six constituents to five and the multiplier changed. TC16 discontinued. |
| **8.2** | Feb 2026 | **TD33** and TD33$ added to the BDTI family | US Gulf → ARA, 145 kt. |
| **8.1** | Jan 2026 | BLNG1-3 deleted; TC2_37x$, TC6x$, TC14x$, TD20x$ removed | Housekeeping on the `x$` variants. |
| **8.0** | Jan 2026 | **BCI table and headline index calculation revised**; $/mt routes added to BCTI and BDTI; BLNG appendix updated | Every dirty and clean route now has a parallel `$/mt` code alongside its Worldscale code. |
| **7.09** | Oct 2025 | **TC24 added to the BCTI family**; annual review; BLNG174 routes corrected; BLNG160 ceased | TC24 is a published route but **not** a BCTI composite constituent. |
| **7.08** | Aug 2025 | **BCTI headline route weightings corrected**; MA2TCE deleted from BFA Clean | The MR Atlantic Basket index still exists; only its FFA was withdrawn. |
| **7.07** | Jul 2025 | TC18 cargo size corrected, 37 kt → **38 kt** | |
| **7.06** | Jul 2025 | Baltic Exchange Headline Index added to the appendix | |
| **7.05** | Jun 2025 | Governance: external auditor reference removed | No route impact. |
| **7.04** | May 2025 | Publishing times updated; BLNG calculation modified; BLPG2-FFA and S11TC-FFA added; tanker curves removed | |
| **7.03** | Apr 2025 | **S11TC simplified**; **BCI 182 (C5TC) amended**; BLPG (VLGC84) amended | Touches both the Capesize and Supramax baskets in scope. |
| **7.02** | Mar 2025 | Operational benching process updates | No route impact. |
| **7.01** | Jan 2025 | Index family corrections; TC19-TCE and TC23 descriptions corrected | |
| **7.0** | Jan 2025 | `$` suffix added to BFA Clean codes; carbon-exclusive assessments added; **BCI descriptions amended** | |
| **6.9** | Nov 2024 | TC22-TCE and TC23-TCE short descriptions corrected; LNG methodology changed; HNDC37 description corrected | |
| **6.8** | Nov 2024 | **TD27 and TD27-TCE added to the BDTI family**; **"cargo coal" removed from S15_63**; MA2TCE-FFA removed | S15_63 is now cargo-agnostic. |
| **6.7** | Sep 2024 | Baltic Exchange Supramax Index changes | Non-specific in the source. See OQ-6. |

---

## 24–36 months back

| Guide version | Date | Change |
|---|---|---|
| 6.6 | Jul 2024 | **S3TC_63 (Baltic Supramax Asia) added to the BSI63**; Aframax TCE description amended; **TD19 cargo capacity corrected** |
| 6.5 | Jun 2024 | BCTI and BDTI short-description amendments |
| 6.4 | May 2024 | BLNG vessel spelling correction |
| 6.3 | Apr 2024 | **C4TC-FFA and S6TC-FFA deleted**; BCI C4TC differential corrected (1 604 → 1 064); **S11TC added to BSI63** |
| 6.2 | Mar 2024 | BDTI vessel descriptions corrected (MGO → MFO); BDTI and BCTI corrections |
| 6.1 | Mar 2024 | **P7-FFA deleted**; BLPG2-FFA added |
| 6.0 | Jan 2024 | BDTI amendments |
| 5.9 | Jan 2024 | **BDTI and BCTI updates; BDTI standard vessel descriptions changed** |
| 5.8 | Dec 2023 | 174 000 cbm LNG vessel description and accompanying routes added |
| 5.7 | Dec 2023 | BSPA, BSRA and BOPEX publishing times removed |
| 5.6 | Nov 2023 | Complaints section address amended |
| 5.5 | Oct 2023 | Whistleblowing prescribed-person address amended |
| 5.4 | Sep 2023 | Annual review; change/cessation policy included; **BSI63 corrected**; VLCC and Suezmax added to BOPEX |
| 5.3 | Jun 2023 | Loss-of-hire cover and delays cost removed from BOPEX insurance costs |
| 5.2 | Jun 2023 | **TC22 route added**; section 3(c) added to the headline indices section |
| 5.1 | May 2023 | Glossary updates; **TCEs added to all BITRA routes** |
| 5.0 | Apr 2023 | "Index" removed from the COPEX name |
| 4.9 | Mar 2023 | **C3 laydays/cancelling amended 25/35 → 20/30 days**; TC21-TCE and TC23-TCE added |
| 4.8 | Mar 2023 | TC20 trial deleted from BCTI descriptions |

---

## Older, retained for context

| Guide version | Date | Change |
|---|---|---|
| 4.7 | Feb 2023 | **TC11, TC18, TC20, TD25 added** to the tanker appendix; **P6, P7 added** to dry; unit changed $/pd → $/pt |
| 4.6 | Jun 2022 | BMR amendments; **P8 index description amended** |
| 4.5 | Apr 2022 | BDTI long description updated; headline index formula reformatted |
| 4.4 | Dec 2021 | Index descriptions reformatted; TCE and headline methodology restructured; appendices reorganised |
| 4.3 | Feb 2021 | LNG indices added (BLNG1-3); BLPG indices and TCE variants added |
| 4.2 | Jan 2021 | UK BMR regulation update; governance and compliance updates |
| 4.1 | Mar 2020 | BOPEX calculation added; **C15 route removed**; vessel specs updated |
| 4 | Jan 2020 | Endorsement of BMR requirements |

---

## Net effect on the reference map

The reference map is consistent with a Baltic snapshot of roughly **late 2025 / early 2026**. Three
changes since then invalidate parts of it, all in the tanker indices:

1. **v8.3 (Apr 2026)** — TC16 discontinued, BCTI cut to five constituents, multiplier changed.
2. **v8.6 (Jun 2026)** — TD18 discontinued, TD32 into the BDTI.
3. **v8.4 (May 2026)** — TD34 added (not on the map, not an error, just newer).

The dry bulk side of the map has **no** invalidating change: the C5TC and S11TC weights on the map match
v8.6 exactly. The one dry-side defect (the missing P3A_82 weight) is a transcription omission, not
staleness.

---

## Forthcoming changes

Any change announced but not yet effective would make this project stale on arrival. Checking for
announced-but-pending changes is an open item — see `open-questions.md` OQ-7. Nothing in the v8.6
revision history flags a pending change.
