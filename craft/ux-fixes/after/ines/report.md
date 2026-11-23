Goal reached: yes
Score: 8/10

Summary
- Persona: Ines, senior engineer, 45, sceptical. Goal: pick one headline claim on the home page and trace it to its source and its limits.
- Device: Pixel 5 emulation (393x727), light theme, text scale 1, fast network. Playwright emulation, not a real phone.
- Claim picked: PolicyLens "gave the expected answer on 21 of 30 labelled test policy changes" (home card, 04). Traced to the PolicyLens case page Evidence section (08, 09): set 5, repo file bench/real-cases/policylens-heldout5.json, `npm run bench:real`, named miss, "not production accuracy", README link, then a clear Limits section (09) and Technical evidence (15) separating it from the 87-case regression set.
- Second claim (s3:GetObject on *, line 1640 vs 1642, AWS-2021-007) is consistent on home (02, 03), case page (08) and All work (17). External sources (GitHub README, AWS bulletin) are blocked in this sandbox (12, 27), so I could not read the primary sources themselves.
- 27 actions. No horizontal overflow, no console errors anywhere.

## Issues (most severe first)

1. The home page shows "21 of 30" without its most important caveat (minor, close to major for this persona)
   - Screens: 04, 09
   - Repro: goto / ; scroll 700 ; scroll 700 ; scroll 600 ; (read PolicyLens card) ; tapRole link "Evidence, cases and limits for PolicyLens" ; scroll 650 x3
   - Actual: home card states the score and the MFA miss. "Earlier sets informed the rules, so this is not production accuracy" only appears on the case page (09). The home card's Limits line (04) talks about missing dangerous changes, not about how the score was produced.
   - Expected: one short clause next to the number on the home card ("rules tuned on earlier sets") so the headline figure is not read as accuracy.

2. The named miss is described differently on home and case page (minor)
   - Screens: 04, 09
   - Repro: as issue 1.
   - Actual: home says it "wrongly passed a made-up change that removes multi-factor authentication (MFA)". Case page says "a modelled role-trust change that lets a named user assume a role without MFA ... returned Pass where Stop was expected". These are not quite the same change.
   - Expected: identical wording, so a reader comparing the two does not wonder whether there were two misses.

3. Different "Limits" for the same product on each surface (minor)
   - Screens: 04, 09, 17
   - Repro: goto / ; scroll to PolicyLens card (04) ; tapRole link "All work" ; scroll 600 (17)
   - Actual: home: "Can miss dangerous changes. Does not prove a whole AWS account is safe". All work: "Checks only the policies you give it. Reading policies straight from a live AWS account needs the local Node.js version". Case page: a longer list (SCPs, permission boundaries, no comparison with AWS policy simulator). Plus a separate "personal project, not used by a client" line under Limits (09).
   - Expected: the same core limit everywhere, with the full list on the case page.

4. "Open the real AWS incident" overstates the source (minor)
   - Screens: 17 vs 06, 08
   - Repro: goto / ; tapRole link "All work" ; scroll 600
   - Actual: All work calls it an "incident"; the case page says "Open the real AWS change" and that AWS says the permission could not be used and was reverted.
   - Expected: "real AWS change" everywhere. A sceptical reader notices the inflation.

5. "Method" nav stays highlighted after leaving that section (minor)
   - Screens: 19, 25, 26
   - Repro: goto / ; tapRole link "Method" ; scroll -8000 ; scroll 700
   - Actual: back at the hero and Selected work, "Method" is still underlined as current.
   - Expected: highlight only while the How I work section is on screen, or none.

6. Navigation differs between home and inner pages (minor)
   - Screens: 01, 06, 16
   - Repro: goto / ; (nav: All work, Method, About, CV) ; open the PolicyLens case page (nav: Home, All work, About, CV)
   - Actual: Method disappears on inner pages; the MP logo link drops to 34x44 px. Also the section linked as "Method" is headed "How I work" (20).
   - Expected: same nav set everywhere, same label as the heading.

7. Unexplained jargon on the home page (minor)
   - Screens: 04, 20
   - Actual: "grounding check" (04) and "deterministic permission check" (20) are not explained. Fine for me, not for the non-technical reader the site targets. The case page's "set 5" / "heldout5" is also not explained (08).
   - Expected: plain gloss on first use.

8. Small targets and an unnamed link (minor, accessibility)
   - Screens: 01, 03, 06, 15
   - Actual: inline links under 44 px tall: "See all seven on All work" and "About me" (21 px, 01), "AWS security bulletin AWS-2021-007" (18 px, 03), "Download the example review record (JSON)" (22 px, 15). On the case page a 361x226 screenshot link has an empty accessible name (06, "" at 197,811).
   - Expected: give the image link a name such as "Open the PolicyLens example"; pad inline links.

9. Decorative vertical lines run through body text (cosmetic)
   - Screens: 04 (Limits block), 20, 21
   - Actual: thin lines cross the text column at the left and right edges on dark sections.
   - Expected: lines kept behind the gutters on a 393 px screen.

Note (not a site bug): a tap on the exact text "Evidence, cases and limits" timed out (step 6, first attempt) because the link's accessible name includes hidden "for PolicyLens". Tapping by role worked; a real finger would be fine.

## Moments that matter
- 01: within seconds I knew who this is and that the work is prototypes with "the source beside each finding". That is a claim I can test, which I liked.
- 02/03: the hero card already says line 1640 in the tidied copy is 1642 in the raw file. That pre-empted my first objection. Good sign.
- 04: "21 of 30" made me hesitate: on what data, tuned how? The "Evidence, cases and limits" link answered it in two taps (06 to 08-09).
- 09: "Earlier sets informed the rules, so this is not production accuracy" is the sentence that made me trust the rest. It should be on the home card.
- 12, 27: the trail ends at GitHub and aws.amazon.com (blocked here). I expected the README table with the 30 cases; I could not confirm it in this copy.
- 15: Technical evidence separating the 87-case regression set from the 21 of 30 labelled test is exactly the distinction I was looking for.
- 17: "real AWS incident" made me frown after reading that AWS says it could not be used.

## Improvements
1. Add the "rules tuned on earlier sets, not production accuracy" clause beside 21 of 30 on the home card. Screens 04, 09. Impact: high.
2. Use one wording for the MFA miss and one core Limits line for PolicyLens across home, All work and case page. Screens 04, 09, 17. Impact: medium.
3. Show a short results table (or the list of 30 case names with pass/fail) on the case page so the claim can be checked without leaving the site. Screens 08, 12. Impact: medium.
4. Replace "incident" with "change" on All work. Screen 17. Impact: low.
5. Fix the stuck "Method" highlight and keep the nav the same on every page. Screens 06, 19, 25. Impact: low.

## In Ines's words
"I picked the 21 out of 30 and expected to hit marketing. Instead the case page told me the test set, the file name, the command to rerun it, the one it got wrong and that the rules were tuned on earlier sets. That is more honesty than most vendor decks. Two niggles: the home page quotes the number without the tuning caveat, and someone calls a reverted, unusable permission an 'incident'. Fix those and I would have nothing to argue with. I would still want to read the README myself before I quote it."
