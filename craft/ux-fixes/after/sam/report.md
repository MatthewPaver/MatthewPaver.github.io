Goal reached: yes
Score: 8/10
Persona: Sam, 38, blind engineer, screen reader plus Bluetooth keyboard on a phone.
Device: iPhone 13 emulation (390x664), light theme, text scale 1, fast network. Keyboard only after the first goto (Tab, Shift+Tab, Enter, Space).
Method: judged from the script's "focus" line and Playwright "ariaSnapshot". This is an approximation of what a screen reader announces, not a real VoiceOver session; VoiceOver swipe order and rotor behaviour on a real iPhone may differ.
Route: home, skip link to Selected work, Tab to "Evidence, cases and limits for PolicyLens", Enter, PolicyLens case note, skip link, Tab through Evidence, Limits, Technical evidence, opened the "Design history" disclosure with Space. 30 actions.
Result: one case study reached and understood in 11 key presses, focus visible at every step, no console errors, no horizontal overflow.

## Issues (most severe first)

### 1. Home card reading order puts the demo before the card heading (minor)
Screens: 07, 08 (aria snapshot of home)
Repro:
- goto /
- key Tab
- key Enter (Skip to selected work)
- key Tab
Actual: inside article "PolicyLens" the snapshot reads list "Checked" (one chip, "AWS Support policy v19 to v20"), "PolicyLens finds", "New permission to read stored objects", "s3:GetObject on * (all objects), line 1640", the source link, and only then heading level 3 "PolicyLens". A user jumping by heading lands after the finding and must go backwards to hear it. The "Checked" list with a lone chip has no context when heard. The first Tab stop inside the card is the AWS bulletin link, before the product is named.
Expected: heading "PolicyLens" first, then the who-it-is-for line, then the example finding.
Severity: minor

### 2. Screenshots are Tab stops that open raw PNG files (minor)
Screens: 19, 23
Repro:
- goto /work/policylens/
- key Tab x2, key Enter (Skip to case study)
- key Tab x6 (focus on the first screenshot link)
Actual: each screenshot (three on the PolicyLens page) is a link to a bare .png. For a screen reader user that is an extra stop and, if pressed, a dead end that needs Back. The before/after figures also announce the caption twice (figure name equals the visible caption).
Expected: images not wrapped in links, or links named as "Open full-size screenshot".
Severity: minor

### 3. Duplicate home links in the case-page header (minor)
Screens: 13
Repro:
- goto /work/policylens/
- key Tab x2
Actual: "MP, Matthew Paver home" and "Home" both go to ../../ (two consecutive stops to the same place). The MP logo link is 34 px wide (under 44).
Expected: one home link, at least 44x44.
Severity: minor

### 4. Inline text links are under 44 px tall (minor, reported once)
Screens: 04, 21, 26
Actual: "See all seven on All work" (21 px), "About me" (21 px), "Open it in PolicyLens" (22 px), "Download the example review record (JSON)" (22 px) flagged SMALL. They sit inside sentences, so this is a touch issue more than a keyboard one; for Sam it did not block anything.
Severity: minor

### 5. Focus ring overlaps neighbouring text and sits on the bottom edge (cosmetic)
Screens: 30, 21
Repro: as above, then key Tab x4, key Space on "Design history and earlier captures", key Tab
Actual: the ring around "original workflow" is taller than the link (51 px), overlaps the line above, and sits at the very bottom of the viewport with its lower edge cut. The page did not scroll the focused link into a comfortable position.
Expected: ring hugging the text, focused element scrolled clear of the bottom edge.
Severity: cosmetic

Environment note (not a site bug): "Open the example", "Run locally" and "Results and reproducible tests" point to GitHub or the separate PolicyLens app, which this sandbox cannot reach. I did not press them. Their names do not say they leave the site, which a screen reader user would like to know.

## Moments that matter
- 02: first Tab gives a clearly visible "Skip to selected work" link. Good start.
- 01 / aria: h1 "I build checks people can inspect before they decide." then a paragraph naming Matthew Paver and what the prototypes check. Who and what are clear within the first two announcements.
- 07-08: after the skip link, Tab went straight into the PolicyLens card. I hesitated because the first thing I heard was an AWS bulletin link and a chip list before hearing the product name (issue 1).
- 10: "Evidence, cases and limits for PolicyLens" is an excellent link name: unique and self-explanatory in a links list. Visually it reads "Evidence, cases and limits", so the extra words are for screen readers only. Good practice.
- 11-13: case page opens with focus at the top, then "Skip to case study". Heading structure is clean: h1 PolicyLens, h2 The problem, The decision it supports, Evidence, Limits, Try it step by step, Before and after, Technical evidence. Easy to navigate by heading.
- 21: Evidence section states 21 of 30, names the miss and links the source. Limits section states what it does not cover once. This is what I came for.
- 29-30: the "Design history" disclosure opens with Space and the triangle changes; native details element, so it should announce expanded/collapsed.
- No moment made me want to leave.

## Improvements
1. Put the h3 product heading first in each home card, before the demo finding (screens 07, 08). Impact: medium.
2. Remove the links around screenshots, or name them "Open full-size screenshot" (screens 19, 23). Impact: medium.
3. Merge "MP" and "Home" into one 44x44 home link on case pages (screen 13). Impact: low.
4. Mark links that leave the site (GitHub, demo app), for example "(opens GitHub)" in the accessible name (screens 14-18, 26). Impact: low.
5. Add scroll-margin so focused elements do not sit on the viewport edge, and tighten the focus ring on inline links (screen 30). Impact: low.

## Sam's opinion
"Honestly, this is better than most portfolios I try. Skip links on both pages, a visible focus ring every time, real headings, and the link I needed was called 'Evidence, cases and limits for PolicyLens', so I knew exactly where it went. The case note told me the problem, the evidence with a real number and a named miss, and the limits, all as plain headings. My gripes are small: on the home page I heard a chip and a code snippet before I heard which product I was in, and I kept tabbing onto screenshots that just open a picture. Fix those and I would have nothing to complain about."
