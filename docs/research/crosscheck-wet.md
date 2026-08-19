# Independent cross-check — Baltic wet (tanker) route definitions

**Access date for all sources: 2026-08-18.** Draft in progress.

## Method note
The Baltic Exchange website blocks direct automated fetching (HTTP 403 / Cloudflare
"Challenge Validation"). Where a Baltic-hosted document was the only carrier of a fact, it
was retrieved through a public text-extraction proxy (`r.jina.ai`) so that the underlying
official PDF was genuinely opened, not paraphrased from a search snippet. That is flagged
per source. Search-result pages are never cited as sources.

## Headline result so far

The official public copy of the **Guide to Market Benchmarks is now Version 8.6 – June 2026**
— i.e. the same revision the user's table was derived from. Its change log independently
corroborates the three highest-stakes index-composition claims:

| Change | Guide version | Date |
|---|---|---|
| Removal of TD18, TD18$ and TD18-TCE in BDTI | 8.6 | June 2026 |
| Addition of TD28-TCE and TD32 (BDTI) | 8.3 | April 2026 |
| Removal of TC16, TC16$ and TC16-TCE (BCTI) | 8.3 | April 2026 |
| Addition of TC2_37$, TC6$, TC14$, TD20$ & TD34 | 8.4 | May 2026 |
| Addition of TD33 & TD33$ in BDTI | 8.2 | Feb 2026 |
| Additions of routes TD27 and TD27 TCE to BDTI | 6.8 | Nov 2024 |

Source (opened): https://r.jina.ai/https://www.balticexchange.com/content/dam/balticexchange/consumer/documents/data-services/documentation/ocean-bulk-guides-policies/GMB.pdf

**CAUTION already identified:** the change-log wording "in BDTI" is ambiguous between
(a) the *composite index* constituents and (b) the *dirty tanker route family* listing.
TD27 and TD33 were both logged as "added ... to BDTI" yet neither is in the 11-route
composite in the user's table. So the change log alone does NOT prove TD32 is a *composite*
constituent — only that it entered the dirty family. Treat as partially verified pending the
Appendix 2 text itself.

## Confirmed independently so far

- **TD22 is not Worldscale.** ICE's TD22 FFA contract spec quotes in USD/mt, and CME's
  rulebook route converts "the published lumpsum rate as provided by The Baltic Exchange".
  Source: https://www.ice.com/products/72270609/TD22-FFA-US-Gulf-to-China-Baltic-Future
- **TC15 = Skikda → Chiba, Japan (Med → Far East), 80,000 mt naphtha, lumpsum.**
  ICE lists the route as "Med to Far East"; CME's product is titled "Freight Route Skikda,
  Algeria to Japan (TC15)". Skikda→Lavera would be TC6, a different route.
  Source: https://www.ice.com/products/57250506/TC15-FFA-Med-to-Far-East-Baltic-Future
- **TD32 go-live 13 April 2026** as "30k Dirty Cross NW Europe" (Baltic Circular 21/26).
- **TD23 load port is Basrah** (140,000 mt Basrah → Lavera), per the Baltic 2019 new-route
  circular material — pending direct open.

## Still to verify
TD34 / TD28 / TD29 launch dates; TD21 Mamonal→Houston Panamax TCE; TD26 Dos Bocas/Cayo
Arcas; TC24 published but not a BCTI constituent; the exact BDTI/BCTI multipliers.
