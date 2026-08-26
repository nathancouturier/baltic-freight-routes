# Panama Canal transit constraints by vessel class

Access date for the Panama Canal Authority documents: **2026-08-18**. Verdict table computed
**2026-08-25** by `tools/build-canal-constraints.mjs`.

All figures transcribed from ACP documents actually opened.

## 1. Official lock limits

**ACP OP Notice to Shipping N-1-2026, "Vessel Requirements", dated 1 January 2026**
<https://pancanal.com/wp-content/uploads/2021/08/N01-2026-Vessel-Requirements_BMV.pdf>

### Neopanamax locks (Agua Clara / Cocolí)
- Max LOA including bulbous bow, regular transit: **370.33 m** (1,215 ft) — §2.b(2)a
- Max beam over the outer surface of shell plate and all protruding structures below the lock walls:
  **51.25 m** (168.14 ft) — §2.b(3)a
- Max beam, non-self-propelled dead tow: **49.00 m** (160.76 ft) — §2.b(3)b
- Max allowable draft, design / full lake: **15.24 m (50.00 ft) TFW** at Gatun Lake level ≥ 25.91 m — §2.b(4)

### Panamax (original) locks
- Max LOA: **289.6 m** (950 ft); passenger and container ships **294.43 m** — §2.a(1)a
- Max beam: **32.31 m** (106 ft) — §2.a(2)a
- Beam 32.4 m up to 32.9 m may be permitted with prior approval **only if draft ≤ 11.3 m TFW** — §2.a(2)b
- Max allowable draft: **12.04 m (39 ft 6 in) TFW** at Gatun Lake level ≥ 24.01 m — §2.a(3)a

### Air draft
- **57.91 m** (190 ft) from waterline to highest point at any state of tide; up to 62.5 m case by case
  with prior permission, at MLWS at Balboa — §2.f

## 2. Current maximum authorised draft

Restrictions **are** in force and have been stepping down through 2026.

| Effective | Neopanamax max draft | Advisory |
|---|---|---|
| 24 July 2026 | 14.94 m (49.0 ft) TFW | A-22-2026, 1 July 2026 |
| 15 August 2026 | **14.78 m (48.5 ft) TFW** | A-22-2026 |
| 26 August 2026 | 14.63 m (48.0 ft) TFW | A-25-2026, 5 August 2026 |
| 3 September 2026 | 14.48 m (47.5 ft) TFW, until further notice | A-25-2026 |

- <https://pancanal.com/wp-content/uploads/2026/04/ADV-22-2026-Draft-adjustment-in-the-Neopanamax-Locks.pdf>
- <https://pancanal.com/wp-content/uploads/2026/08/ADV-25-2026-Adjustment-to-the-Maximum-Allowable-Draft-in-the-Neopanamax-Locks.pdf>

A-25-2026 states that the capacity of both lock lanes remains stable and that **no reduction in transit
slots** is being implemented — this round of restrictions is a draft restriction, not a slot restriction.

**Governing figure used in the dataset:** 14.78 m TFW, being the limit in force on the assessment date
of 25 August 2026. Note this is a moving target; `data/routes.json` records `assessed_on` against every
verdict so a stale verdict is visible rather than silent.

### Drought history, 2023–24
The 2023–24 El Niño drought cut Gatun Lake levels far enough that the ACP reduced both draft and the
number of daily transit slots, at the trough booking roughly 22 transits a day against a normal 36 and
cutting Neopanamax draft to around 13.4 m. Bulk carriers and tankers without booked slots diverted to
the Cape of Good Hope or the Suez Canal. **This paragraph is background and is deliberately not used to
derive any figure in the dataset** — the dataset uses only the currently published advisories above.

## 3. Verdicts by vessel class

Computed against the limits above. Dry bulk dimensions are the Baltic's own standard vessels from
*Guide to Market Benchmarks* v8.6 Appendix 2. Tanker dimensions are representative for the class,
because the Baltic specifies DWT and consumption but **not** beam or draft — this is flagged in the UI
on every tanker route.

| Class | Beam | Laden draft | Panama laden | Panama ballast | Binding constraint |
|---|---|---|---|---|---|
| Capesize (BCI182) | 45.0 m | 18.2 m | **no** | yes | draft |
| Panamax/Kamsarmax (BPI82) | 32.25 m | 14.43 m | **yes**, marginal | yes | draft, 0.35 m of margin |
| Supramax/Ultramax (BSI63) | 32.24 m | 13.418 m | yes | yes | — |
| Handysize (BHSI38) | 29.8 m | 10.538 m | yes | yes | — |
| VLCC | 60.0 m | 22.5 m | **no** | **no** | **beam** |
| Suezmax | 48.0 m | 17.0 m | **no** | yes | draft |
| Aframax / LR2 | 44.0 m | 15.0 m | **no** | yes | draft |
| LR1 / Panamax tanker | 32.2 m | 13.5 m | yes | yes | — |
| MR | 32.2 m | 13.0 m | yes | yes | — |
| Handy tanker | 30.0 m | 11.0 m | yes | yes | — |

### The three findings that matter

1. **A VLCC cannot transit the Panama Canal at all** — not laden, not in ballast. At roughly 60 m beam
   it does not fit a 51.25 m chamber. **Beam is the binding constraint, not draft**, which is the
   detail most casually-drawn freight maps get wrong. This is why **TD22** (Galveston lightering area
   to Ningbo, 270 000 t) is drawn round the Cape of Good Hope even though its Baltic definition names
   no routing at all.

2. **A laden Capesize cannot use Panama but can use Suez.** Draft 18.2 m against 14.78 m at Panama
   rules the canal out; but at 45 m beam the Suez Canal Authority allows up to 20.12 m draught, so the
   Suez route is physically open. Where a Capesize route is drawn round the Cape, that is the shorter
   or customary way round for the pairing, not a physical prohibition — and the app says so rather
   than implying a constraint that does not exist.

3. **The Kamsarmax margin at Panama is thin and shrinking.** A BPI82 loads to 14.43 m against an
   authorised 14.78 m — 35 cm of margin on the assessment date. From 3 September 2026 the authorised
   draft falls to 14.48 m, leaving 5 cm. In practice Kamsarmaxes on **P7** (Mississippi river to
   Qingdao) part-load for the canal when restrictions bite. The dataset records the verdict as "fits,
   marginal" with the governing figure and date attached.

## 4. What is not established

- Whether the ACP's booking system in practice allocates slots to bulk carriers on the Baltic routes at
  the assessed drafts. The physical verdicts above are dimensional only; a vessel that fits can still
  fail to get a slot.
- Salinity and trim allowances that a master would apply in practice. TFW draft is a published maximum,
  not an operational plan.
- Whether any Baltic route definition has ever been amended because of a canal restriction. Nothing in
  the guide's revision history suggests so, but see `open-questions.md` OQ-6 on the limits of that
  archive.
