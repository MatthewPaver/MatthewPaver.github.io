Goal reached: yes
Score: 8/10

Summary
- Persona: Priya, 35, founder looking for a contractor. Goal: find a project like her problem (cloud permissions) and judge whether it is real work.
- Device: iPhone 15 Pro Max emulation (430x739 CSS px), dark mode, text scale 1, fast network. Playwright emulation, not a real phone.
- The first screen (01) names AWS cloud permission checks in the second sentence. The PolicyLens case page (05-11, 25) answers "is it real?" with a public AWS change, a 21 of 30 score, a named miss and a clear Limits section.
- What is missing for her: a direct way to hire him. The only contact is LinkedIn. There is no email and nothing about whether he takes contract work (he says he is employed at Ciklum) (11, 15).
- No horizontal scroll, no console errors, dark mode contrast good throughout. The demo itself (matthewpaver.github.io/iam-policy-auditor/) is outside this copy and was not tested.

## Issues (most severe first)

### 1. No direct contact and no availability statement for a would-be client (major)
- Screens: 01, 11, 15
- Repro: goto / ; tapRole link "About" ; wait 2000 ; scroll 650 ; scroll 650
- Actual: the only contact routes are "Contact me on LinkedIn", "GitHub profile" and the CV. There is no email or form. The About text says he is employed full time at Ciklum, placed at Trustpilot, and does not say whether he is open to contract or freelance work.
- Expected: one line saying whether he takes outside work, and a direct contact (email or form) beside the LinkedIn button.
- Why it matters: Priya reached her goal of judging the work but has no clear next step. A founder may not want to send a LinkedIn connection request just to ask "are you available?".

### 2. Blank gap with a lone cursor bar under the "AWS Support policy v19 to v20" pill (minor)
- Screens: 03
- Repro: goto / ; scroll 650 ; scroll 650
- Actual: under the pill sits a thin cyan vertical bar and roughly 120 px of empty navy space before the next card. It looks like an animation that has not started or a missing element.
- Expected: the content that belongs there, or no gap. (It may be a typing animation captured mid-run. It still reads as broken at a glance.)

### 3. The same s3:GetObject finding is shown twice in a row on the home page (minor)
- Screens: 02, 03
- Repro: goto / ; scroll 650 ; scroll 650
- Actual: the hero preview card (02) and the "Selected work" PolicyLens card (03) both show "s3:GetObject on * (all objects) line 1640" with almost the same caption, one screen apart.
- Expected: show it once, or use the second card for something new (the made-up database example, say).

### 4. Decorative vertical lines run through body text (cosmetic)
- Screens: 04, 15
- Repro: goto / ; scroll 650 x3 (04). Or: goto / ; tapRole link "About" ; wait 2000 ; scroll 650 x2 (15)
- Actual: faint thin vertical lines near the left and right edges pass behind and through text such as "safe or approve deployment" and "Node.js, AWS Identity...", and beside the Credentials block.
- Expected: keep the decoration out of the text column, or remove it on narrow screens.

### 5. Navigation changes between pages (minor)
- Screens: 01, 05, 16
- Repro: goto / (nav: All work, Method, About, CV) ; tapXY 98,660 on "Evidence, cases and limits" (nav: Home, All work, About, CV)
- Actual: the home page has "Method" and no "Home". Inner pages have "Home" and no "Method". The logo target also shrinks from 44 px wide to 34 px wide on inner pages (05).
- Expected: the same nav items in the same places on every page.

### 6. "About" from an inner page does a very long animated scroll (minor)
- Screens: 12, 13
- Repro: goto /work/policylens/ ; tapRole link "About" (screenshot after ~1.3 s) ; wait 2000
- Actual: 1.3 s after the tap the page is still moving. The header sits lower than normal, "Method" is underlined as the current section and the About heading is not yet at the top (12). It settles correctly about 2 s later (13).
- Expected: land on About straight away when arriving from another page.

### 7. Small targets (minor, reported once)
- Screens: 01, 03, 08, 11, 16
- Inline text links under 44 px tall: "About me" (69x21), "AWS security bulletin AWS-2021-007" (229x18), "Source: the PolicyLens README" (238x22), "Download the example review record (JSON)" (335x22), "working code" (97x21). These are links inside sentences, so this is usually acceptable. They are still fiddly with a thumb.

### 8. Tapping the case-page screenshot opens a bare PNG (cosmetic)
- Screens: 28
- Repro: goto /work/policylens/ ; tapXY 215,700
- Actual: opens the raw image file at /assets/previews/policylens-2026-10-28.png. On a phone the text in it is tiny and there is no site navigation. Only browser back gets you out.
- Expected: no link, or open the live example instead.

### 9. Small copy points (cosmetic)
- 04: the home card says "Optional AI explanations appear only if a grounding check passes". "Grounding check" is not explained, and the case page says "The browser demo has no AI" (08). A first-time reader may think these contradict each other.
- 04: the Limits line has no full stop.
- 18, 23: the result count reads "1 project and 0 code examples". "1 project" alone would read better.

## Moments that matter
- 01 (liked): within two lines I see "check AWS cloud permission changes". That is my problem, and I knew where to go.
- 02 (liked): a real AWS policy change with a date and line number makes it concrete straight away.
- 03 (hesitated): the empty gap with a blinking bar looked like something failed to load, then I saw the same finding again.
- 04 (liked): "It wrongly passed a made-up change that removes MFA". Admitting a miss makes the rest believable.
- 05 (hesitated): the link I tapped said "Evidence, cases and limits" but the page opened with a product pitch. It was the right page, just not what the label promised.
- 07, 08, 25 (liked): a reproducible command, a named test file, a held-out score and a full Limits section. This reads as real engineering work, not a mock-up.
- 11, 15 (wanted to leave): I was convinced, but the only next step is LinkedIn. It does not say whether he takes contract work, and his day job is full time.
- 16-23 (liked): searching "permission" or "IAM" in All work finds PolicyLens immediately.

## Improvements
1. Add a "Working with me" line (open to contract work or not, and how to get in touch, ideally email) near the top-of-page LinkedIn button and in About. Screens 01, 15. Impact: high.
2. Fix or remove the empty animated block under the "AWS Support policy v19 to v20" pill, and do not repeat the s3:GetObject card one screen apart. Screens 02, 03. Impact: medium.
3. Use one nav on every page (Home, All work, Method, About, CV) and keep the 44 px logo target. Screens 01, 05. Impact: medium.
4. Keep the decorative edge lines away from text on phone widths. Screens 04, 15. Impact: low.
5. Explain "grounding check" on the home card, or match the case page's wording about AI. Screens 04, 08. Impact: low.

## Priya's opinion
"I typed nothing and the second line said 'AWS cloud permission changes'. That is exactly my headache. The PolicyLens page convinced me this is real work: an actual AWS bulletin, a test score of 21 out of 30, and he tells me where it got it wrong. I trust that more than a glossy demo. Dark mode looked good on my phone. But then I hit a wall. He has a full-time job, it never says whether he does contract work, and the only way to ask is LinkedIn. Give me an email and one sentence on availability and I would have messaged him tonight."
