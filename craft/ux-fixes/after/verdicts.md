# Second verification: BEFORE (main a817f76, :4350) against AFTER (HEAD 9e5c2b6, :4360)

Scripts are m1.cjs to m6.cjs in this folder. Raw output is in m1/m2/m4/m5-{before,after}.json and screenshots are named {before,after}-*.png. pages-dist on :4360 matches store/ at HEAD (cmp checked).
How 200% text was tested: root font-size 200% via addInitScript on a Pixel 7, and a 206 CSS px viewport as a page-zoom stand-in. Overflow was measured from element boxes.
Slow 3G: Galaxy S8, 400 kbit/s, 400 ms latency, 4x CPU.
axe-core (wcag2a/aa/21aa/22aa plus best-practice) found 0 violations on /, /work/ and /work/policylens/ in light and dark, on both builds.

## JOB 1: round-1 confirmed findings

| ID | BEFORE | AFTER status | Evidence |
|---|---|---|---|
| F01 | No contact on /work/ or case pages. Only LinkedIn link at y=13127 of 13422 (iPhone SE). No mailto. | PARTLY FIXED | There is now a "Contact on LinkedIn" link in the hero (y=799 at 320 px, 662 at 412 px, 691 on desktop) and in the footer of every page (home, /work/, the three case pages, preview, rag demo). Still no email (out of scope by decision) and no availability line. |
| F02 | CV link went to a GitHub blob page. Local /assets/CV.pdf gave 404. | FIXED | Every CV link is a relative link to assets/CV.pdf, which returns 200 application/pdf (152,679 bytes). It opens in the same tab. Headless Chromium downloads it. |
| F03 | Employer line at y=12171 (iPhone SE). | PARTLY FIXED | The new hero career line is at y=574-646 on a Galaxy S8 (740 px tall): visible. On iPhone SE (568 px tall) it is at y=627-723, just below the fold. Name and title are in the lede at y=274 on both. The degree is still only under About. |
| F04 | At root 200%, header CV link at L418-R542 on a 412 px viewport. At 206 px, About ends at R226 and CV at R288. MP mark overflowed by 3 px. | FIXED BUT CAUSED A NEW PROBLEM | No element is off-screen in either mode on any page, and the MP mark fits (sw=cw). But the header now wraps to 3 rows: the mark alone on row 1, three links on row 2, CV on row 3. It is sticky, 155 px tall on an 839 px viewport (18%) at root 200%, and 141 px on 458 px (31%) at 206 px. BEFORE it was 67 px. See A05. |
| F05 | Hero PolicyLens .lc sw400/cw356 at root 200%, sw207/cw150 at 206 px. RAG card 148/142. | FIXED | Every .lc has sw equal to cw in both modes. No text box goes past the viewport. |
| F07 | "cloud", "permissions" and "cloud permissions" each gave 0 results. | FIXED | All three, and "permissions cloud", now return policylens. "security" returns policylens and quicksupply. "xyzzy" returns 0. The fix uses a hidden data-keywords attribute and strips a trailing s. |
| F08 | /work/ said "Account-wide checks need the local Node.js version". Home said "Does not assess a whole AWS account". | FIXED | /work/ now says "Reading policies straight from a live AWS account needs the local Node.js version". Home now says "Does not prove a whole AWS account is safe". The case page uses the same idea. They no longer contradict. Wording still differs, see A19. |
| F09 | 0 px gap between "See all work" and "Pause animation" at 320 and 412 px. | FIXED | The gap is now 108 px at 320 px and 200 px at 412 px. Tablet and desktop were already fine. |
| F11 | Case pages hid CV on phones. /work/ hid Home. Only home had About. | PARTLY FIXED | Every page now shows MP, Home or Method, All work, About and CV at 320, 412 and 1280 px, with none hidden. Remaining: home has Method and no Home; inner pages have Home and no Method. The MP mark is 34 px wide on inner pages and 44 px on home. |
| F12 | Home showed "5 selected of 7" and "normalises". Case page showed "committed fixture". | PARTLY FIXED | Gone: "5 selected of 7", "normalises", "fixture". Still present: the hero card shows AWSSupportServiceRolePolicy (now with wbr breaks), s3:GetObject and "line 1640". The case page still says "set 5" and "heldout5". "grounding check" is unexplained (A20). |
| F13 | s3:GetObject appears twice on home. | NOT FIXED | Count is still 2: the hero card, then the first card. |
| F14 | The row-check reveal shows a lone bar mid-animation. Decorative strands sit near text. | NOT FIXED | At 300 ms there is still the pill, one cyan bar and an empty band (after-rowcheck-300.png). It is complete at 3 s. No CSS change. Cosmetic. |
| F15 | Inline links 21-38 px tall. Case JSON link 22 px. | NOT FIXED | Same sizes (AWS bulletin 221x38, case inline links 22 px). New inline links were added: the hero "About me" at 21 px and /work/ "working code". All are inline, so WCAG 2.5.8 exempts them. They miss only the project's own 44 px rule. |
| F18 | Card links were "Open the example" and "Evidence, cases and limits" with no product name. | FIXED | Visually hidden suffixes give names such as "Open the example in PolicyLens" and "Evidence, cases and limits for ProjectLens". The two whole-card links are now aria-hidden with tabindex=-1. |
| F19 | The finding comes before the h3 in the PolicyLens, ProjectLens and RAG rows. | NOT FIXED | Same DOM order in all three rows. |
| F20 | Case-page primary button opened the AWS S3 example while the intro described the made-up database example. | FIXED | The primary button is now "Try the made-up example", which matches the lede and hero image. The second button is "Open the real AWS change". |
| F21 | README link had no note about the repo name. | FIXED | The link now reads "Source: the PolicyLens README (the repository is called iam-policy-auditor)." |
| F22 | At root 200%, /work/ nav labels stacked (81 px) and the placeholder was cut off. | FIXED | Labels are nowrap. The placeholder "Search projects…" needs 269 px of a 380 px box (147 of 174 at 206 px), so it fits. The cost is a 3-row header (A05). The Subject select is still truncated (A07, not part of F22). |
| F23 | Home FCP 4.1 s, load 5.9 s. /work/ FCP 3.5 s, LCP 8.7 s, load 14.0 s, 669 kB. Case page load 4.6 s. | NOT FIXED | AFTER is the same within 1%: home 4.07/5.98 s; /work/ 3.46/8.72/14.0 s, 670 kB (561 kB images); case 3.32/4.60 s. The local server does not compress. Gzip would cut home HTML and CSS from about 111 kB to about 27 kB, which is roughly 1.7 s at 50 kB/s. Home FCP would be about 2.4 s on Pages. /work/ is dominated by already-compressed images and would stay slow. |
| F25 | Before and after captures 380x215 on a 412 px phone. Text unreadable. | NOT FIXED | Unchanged. |
| F26 | s3:GetObject broke mid-word at 200% ("s3:GetObje / ct"). | PARTLY FIXED | At root 200% it now breaks only at the colon ("s3:" / "GetObject"). At the 206 px zoom it still breaks mid-word: "s3:" / "GetObj" / "ect" (after-zoom206-plcard.png). |
| F27 | preview.html?app=policylens had 6 buttons and jargon. | NOT FIXED | Same 7 actions. Only a LinkedIn link was added. Its canonical is still /work/policylens/. Cosmetic. |

Counts: FIXED 9 (F02, F05, F07, F08, F09, F18, F20, F21, F22). FIXED BUT CAUSED A NEW PROBLEM 1 (F04). PARTLY FIXED 5 (F01, F03, F11, F12, F26). NOT FIXED 7 (F13, F14, F15, F19, F23, F25, F27).

## JOB 2: re-test findings on AFTER

| ID | Verdict | NEW or PRE-EXISTING | Evidence | Caught by axe or Lighthouse |
|---|---|---|---|---|
| A01 | CONFIRMED BUT OVERSTATED | PRE-EXISTING (improved) | No email, phone or form, and no availability line. However, the LinkedIn route is now present and easy to find: in the hero, the About block and the footer of every page. The CV PDF is served from the site. Email was out of scope. | No |
| A02 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | At root 200%, body, case actions, skip link and summary stay at 16px while p is 40px. Same on BEFORE. It affects only browsers that change the default font size (for example Chrome desktop "Font size"). Page zoom and the 206 px stand-in scale everything, so WCAG 1.4.4 is met by zoom. | No |
| A03 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | The screenshots are 380 px wide on a phone and cannot be read (= F25). The "empty accessible name" part is a FALSE ALARM: the link is named by its img alt ("PolicyLens first screen: a made-up change...") in the ARIA snapshot. | No |
| A04 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | Numbers reproduced (see F23), identical on BEFORE. Home FCP is inflated by about 1.7 s because the local server does not compress. /work/ is slow because of 561 kB of images. | No (Lighthouse perf was 97-99 in round 1) |
| A05 | CONFIRMED | NEW | Header wraps to 3 rows: 155 px (18% of 839 px) at root 200% on all pages, and 141 px (31% of 458 px) at 206 px. It is sticky. The MP mark sits alone on row 1, so it wastes a row. BEFORE was 67 px and one row. | No |
| A06 | NOT REPRODUCED | (was NEW in 2f2163e, fixed by 9e5c2b6) | The button is now L16-R396 (w380) on 412 px at root 200%, and w174 on 206 px. No overflow. | No |
| A07 | CONFIRMED | PRE-EXISTING | The Subject select is 184 px wide but "All subjects" needs about 202 px at root 200%, so it shows "All subje" (after-rootfs200-select.png). At 206 px both selects are 81 px and truncated. Identical on BEFORE. | No |
| A08 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | Home says "Evidence, cases and limits". /work/ says "Read the case study". Same as BEFORE. Minor inconsistency. | No |
| A09 | CONFIRMED BUT OVERSTATED | PRE-EXISTING (much improved) | On 320x568, the title "AI solutions architect" is in the lede at y=274 (visible). The employer line starts at y=627, just below the fold. BEFORE it was at y=12171. | No |
| A10 | CONFIRMED | PRE-EXISTING | Same as F13. | No |
| A11 | CONFIRMED BUT OVERSTATED | PRE-EXISTING (reduced) | Method only on home, Home only on inner pages. MP is 34x44 on inner pages, which is above the 24 px minimum. The case header has both MP and Home links to home. | No (target-size passes) |
| A12 | CONFIRMED BUT OVERSTATED | MIXED: long scroll NEW, stale highlight PRE-EXISTING | From /work/policylens/, About loads home at y=28, then smooth-scrolls to y=10906 over about 1.5 s. At 800 ms Method is marked current, and it settles on About. That path is new because inner pages had no About link. After clicking Method and wheeling back to y=0, Method keeps aria-current="location" on both builds. | No |
| A13 | CONFIRMED BUT OVERSTATED | PRE-EXISTING plus 2 NEW links | Inline links are 21-38 px tall, which WCAG exempts. "About me" (hero, 21 px) and "working code" (/work/ intro) were added by the fix. | No |
| A14 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | A transient reveal animation: an empty band at 300 ms, complete at 3 s. | No |
| A15 | NOT REPRODUCED | n/a | On slow 3G the controls are visible by 4 s (210 px block, not hidden). The first card image area is drawn and paints in progressively until about 9 s. There is no empty 250 px band (after-slow-work-6000.png). | No |
| A16 | CONFIRMED | NEW | Galaxy S8: "Contact on LinkedIn" is at T722-B766 on a 740 px viewport, so only the top 18 px show. The link was added by the fix. The primary button (T668-B714) is fully visible. | No |
| A17 | CONFIRMED | PRE-EXISTING | Same as F19. | No |
| A18 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | The three screenshots are Tab stops to raw PNGs. Each figure is named by its figcaption, so the caption can be read as the figure name and again as text. That is normal figure/figcaption behaviour. Cosmetic. | No |
| A19 | CONFIRMED BUT OVERSTATED | Mostly PRE-EXISTING. "real AWS change" label is NEW | The home card gives 21 of 30 without the "not production accuracy" caveat. The MFA miss is described differently on home and the case page. The limits no longer contradict each other (F08 fixed), only the wording differs. /work/ says "Open the real AWS incident" and the case page now says "Open the real AWS change". | No |
| A20 | CONFIRMED | PRE-EXISTING | "grounding check" (home card), "deterministic permission check" (home Method), "set 5" and "heldout5" (case page) are not explained. "Optional AI explanations" against "the browser demo has no AI" is not a strict contradiction, but it is confusing. | No |
| A21 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | Faint decorative strands at the section edges. No CSS change. Cosmetic. | No |
| A22 | CONFIRMED BUT OVERSTATED | PRE-EXISTING | Inline-block links have a 3px outline at 3px offset on a 28.6px line-height, so the ring can overlap the line above. Clipping at the viewport bottom was not reproduced. Cosmetic. | No |
| A23 | CONFIRMED | PRE-EXISTING | The header background is rgba(243,246,250,0.94) with blur(14px). Ghosted body text shows through faintly (after-header-over.png). Cosmetic. | No |
| A24 | CONFIRMED | PRE-EXISTING | Home Limits for PolicyLens, ProjectLens and RAG end without a full stop, while Lakehouse has one. Same on BEFORE. The count reads "1 project and 0 code examples". | No |

Counts: CONFIRMED 8 (A05, A07, A10, A16, A17, A20, A23, A24). CONFIRMED BUT OVERSTATED 14. NOT REPRODUCED 2 (A06, A15). FALSE ALARM 0 (the empty-name half of A03 is a false alarm). ARTEFACT 0 (part of A02 is due to the emulation method, and part of A04 to the local server). NEW: A05, A16, the inner-page path of A12, two links in A13, and one label in A19. A06 was new but is already fixed.
