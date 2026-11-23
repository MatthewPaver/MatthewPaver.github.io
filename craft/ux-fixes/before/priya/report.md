Goal reached: partly
Score: 7/10

Summary
- Persona: Priya, founder looking for a contractor for a cloud permissions problem. Dark mode, large phone.
- Device: iPhone 15 Pro Max emulation (430x739 CSS px), dark colour scheme, text scale 1, fast network. Emulated, not a real phone.
- Found the right project (PolicyLens) from the first screen in seconds. Its case page convinced me it is real, honest work: a real AWS bulletin, a 21 of 30 score, a named miss and clear limits.
- Lost confidence in two places: the All work search finds nothing for "cloud" or "permissions", and nothing tells a founder how to hire him or whether he takes contract work.
- Dark mode is mostly solid. No horizontal scroll, no console errors, and every page loaded in about half a second.

Screenshot numbers refer to the final consolidated replay in actions.json (26 actions, screens 01-26). About 30 earlier exploratory actions were overwritten.

## Issues (most severe first)

### 1. Catalogue search misses "cloud" and "permissions" (major)
Screens: 18, 20, 22
Repro: goto /work/ ; tapXY 215,360 ; type "permissions" (0 results, 18) ; Control+a, type "cloud" (0, 20) ; Control+a, type "permission" (1, PolicyLens, 22)
Actual: the search matches the whole phrase as one substring (work/catalogue.js line 26, text.includes(query)). "permissions" fails because the card says "permission change". "cloud" fails even though the home page labels PolicyLens "Cloud security" (04) and the hero says "AWS cloud permission changes" (01). "cloud permissions" also returns 0. Checked separately: IAM, AWS, access and security each find 1.
Expected: words from the hero and the project label find PolicyLens. Match each word on its own, allow simple plurals and include the labels in the searchable text.

### 2. No way to hire him and no word on contract availability (major for this persona)
Screens: 25, 26 (and the end of the case page)
Repro: goto / ; tapRole link "About" ; scroll 600
Actual: the only contact is "Contact me on LinkedIn" (26), which leaves the site. About says he is a full-time consultant at Ciklum, placed at Trustpilot (25). The PolicyLens case page ends with "Open the example / All public work / Back to all work" and has no contact link.
Expected: one line on availability and a direct contact route, in About and at the end of each case page.

### 3. CV link disappears from the case page header on phones (minor)
Screens: 06, 10
Repro: goto / ; scroll 600 x4 ; tapText "Evidence, cases and limits"
Actual: the header shows only Home and All work. The HTML has "CV (PDF)" as the third link, but the phone breakpoint rule in styles.css line 1757 (.nav-links a:nth-child(3) { display: none; }) hides it. The rule seems to target About in the home page nav.
Expected: the CV link stays visible.

### 4. Inconsistent headers and a second, older PolicyLens page (minor)
Screens: 01, 06, 14, 16
Actual: each page has a different nav. Home has All work, Method, About and CV (01). The case page has Home and All work (06). All work has All work, Code examples and CV (16). The preview page has All work, Matthew Paver and GitHub profile (14). "Earlier technical walkthrough" (14) is a second PolicyLens page. It has six stacked buttons and uses jargon ("IAM change review", "synthetic example") that the case page explains. I was unsure which page was current.
Expected: one header everywhere, and the old walkthrough removed or marked as an archive.

### 5. Case page button labels are confusing (minor)
Screen: 06
Actual: five links at the top. "Try PolicyLens" opens the real AWS incident (per the HTML) and "Try the made-up example" opens the synthetic one, but the labels do not say so. The demo app is not in this sandbox copy, and the harness cannot follow that https link (environment limit), so I could not open it.
Expected: "Try it on the real AWS change" and "Try a made-up example", or one main button.

### 6. Small and unnamed targets (minor, reported once)
Screens: 01, 07, 08
- Several links are under 44px tall: "See all seven on All work" (21px), "AWS security bulletin" (18px), "Download the example review record (JSON)" (22px) and the catalogue footer links (21px).
- The large screenshot on the case page is a link with no accessible name. Tapping it (07 to 08) leaves the site for a bare 1280x800 PNG.
- Case page header links are 34-49px wide with 13px text.

### 7. "See all work" and "Pause animation" run together (cosmetic)
Screen: 02
Actual: the line reads "See all workPause animation" with no gap (index.html line 116).

### 8. Dark mode oddities on the home page (cosmetic)
Screens: 03, 04, 05
- The ProjectLens preview card is bright white and cream in dark mode (05). PolicyLens is dark (04).
- Thin cyan decoration lines run down both edges behind the text (04). A lone cyan bar sits under the "AWS Support policy v19 to v20" chip, followed by about 100px of empty space (03). It looks like a rendering glitch.
- Contrast is otherwise good.

## Moments that matter
- 01: Very good first screen. "Prototypes that check AWS cloud permission changes" matched my problem in three seconds.
- 04: Honest numbers ("21 of 30" and a named MFA miss) built trust.
- 06-12: The case page is the best part: plain problem statement, the real AWS bulletin, how to reproduce the test, Limits, and "has not been used by a client".
- 08: I tapped the screenshot to zoom and got dumped onto a raw image.
- 14: A second, older page for the same project confused me.
- 18, 20: I wanted to leave when the site's own search found nothing for my problem.
- 26: I hesitated longest here. There is no email and no availability, only LinkedIn.

## Improvements
1. Add a contact route and an availability line for clients (25, 26). Impact: high.
2. Search by individual word, allow plurals and index the labels (18, 20, 22). Impact: high.
3. Rename the case page buttons to say real or made-up example, and keep one main action (06). Impact: medium.
4. Use one header everywhere and unhide the CV link on case pages (01, 06, 14, 16). Impact: medium.
5. Retire or label preview.html, and name the screenshot link (07, 08, 14). Impact: low.

## Priya's opinion
"The PolicyLens write-up is better than most agency pitches I get. He shows a real AWS change, says where his tool got it wrong and what it doesn't do. But I typed 'cloud permissions' into his own search and got nothing, which is ironic for a site about checks. Then there's no 'hire me', just LinkedIn, and he says he has a full-time job. I'd probably still message him, but I'd be guessing whether he's even available."
