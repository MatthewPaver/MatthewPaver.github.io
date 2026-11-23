Goal reached: yes
Score: 6/10
Summary
- Persona: George, 72, retired civil servant, not technical, 200% text size. Goal: understand what Matthew does and read one project without zooming.
- Device: Pixel 7 emulation in Playwright (412x839 CSS px), light theme, fast network. Emulation, not a real phone.
- Text size: approximated by setting the root font size to 200%, which only enlarges text sized in rem or em. This is an approximation of a phone's 200% text setting (Android font scale also affects px text in some browsers).
- Harness note: the shared run.js text-size injection did not work (it appended a style element before documentElement existed, and the site's CSP `style-src 'self'` blocks inline style elements anyway). I ran a copy, results/george/run-george.js, which sets `html { font-size: 200% !important }` through the CSSOM (allowed by CSP). Everything else is identical. Without this, all screenshots would have been at 100% text.
- Outcome: the PolicyLens case study (/work/policylens/) reads well at 200% with no zooming. The home page is very long (29,135 px, about 35 screens) and has several large-text layout breaks.

## Issues (most severe first)

1. Home header: "CV (PDF)" is pushed off-screen and cannot be reached. Severity: major
   - Screens: 01, 22, 26
   - Repro: goto / ; tapRole link "CV (PDF)" nth 0
   - Actual: nav links do not wrap or shrink; "CV (PDF)" sits at x=480 in a 412 px viewport and is clipped. Tap times out (step 26 FAILED). The "MP" monogram text also spills out of its 44 px box.
   - Expected: the header wraps to two lines or collapses into a menu so all four links are visible. (A second "CV (PDF)" link exists in the hero, screen 03, so the CV is still reachable.)

2. PolicyLens sample card on the home page clips text on the right. Severity: major for this persona
   - Screens: 03, 04
   - Repro: goto / ; scroll 700 ; scroll 700 ; scroll 700
   - Actual: "Stop: the support rol..", "AWSSupportServiceRolePol..", "Line 1640 is in the policy as / PolicyLens normalises it; it i.. / line 1642 in the raw AWS fil.." are cut off at the card edge. Sentences cannot be read.
   - Expected: text wraps inside the card (long tokens broken), nothing hidden.

3. Home page is extremely long at large text, with no shortcut to one project. Severity: major (patience)
   - Screens: 02 to 09
   - Repro: goto / ; scroll 700 x3 ; scroll 800 x5
   - Actual: about 35 screen heights. The first screen (01) is only the headline; the name and role appear one screen down, and the first project sits about four screens down. George would give up scrolling before reaching About.
   - Expected: a short first screen that says who, what and "read one example" near the top.

4. "See all work" and "Pause animation" run together. Severity: minor
   - Screen: 04
   - Repro: goto / ; scroll 700 x3
   - Actual: "See all workPause animation" reads as one phrase with no gap.
   - Expected: separated controls with space or a line break.

5. Decorative vertical lines cross the text. Severity: cosmetic
   - Screens: 07, 08, 23
   - Repro: goto / ; scroll 700 x3 ; scroll 800 x3
   - Actual: thin vertical lines at the left and right edges run over the PolicyLens summary text and the "Data and ML" card.
   - Expected: decoration stays behind or outside text at large sizes.

6. "s3:GetObject" breaks mid-word into "s3:GetObje / ct". Severity: cosmetic
   - Screen: 06
   - Repro: goto / ; scroll 700 x3 ; scroll 800 x2

7. All work page header labels wrap and the search placeholder is cut. Severity: minor
   - Screen: 10
   - Repro: goto / ; tapRole link "All work"
   - Actual: "All / work", "Code / examples", "CV / (PDF)" each wrap onto two lines; placeholder reads "Search projects and co". The MP link is 34 px wide.
   - Expected: shorter labels or a menu at large text sizes.

8. Navigation changes on every page. Severity: minor (confusing)
   - Screens: 01, 10, 14
   - Home: All work, Method, About, CV (PDF). All work: All work, Code examples, CV (PDF). Case study: Home, All work. About and Method disappear once you leave home, so George has no obvious way back to "About" except the MP logo.

9. Some text does not grow with the text setting. Severity: minor
   - Screen: 15
   - Repro: goto / ; ... ; tapRole link "Read the case study" ; scroll 800
   - Actual: "Try the made-up example", "Check your own policies", "Technical evidence", "Inspect the source" stay small next to 200% body text, and the product screenshots are tiny and unreadable (11, 13, 15). Likely px font sizes.
   - Expected: link text sized in rem; screenshots are understandably not scalable, captions explain them.

10. Jargon for a non-technical reader. Severity: minor
   - Screens: 01, 16, 07
   - "AWS", "JSON policies", "S3", "grounding check" appear without plain explanations on the home page and in "The problem". MFA is explained (08), which was helpful.

## Moments that matter
- 01: First impression. Big headline, but "checks people can inspect before they decide" did not tell George what Matthew does. He had to scroll to learn the name and role.
- 03/04: Hesitation. The dark card with cut-off words looked broken; George thought his phone was wrong.
- 05: "Selected work... None of them is client or employer work" was clear and honest. Liked.
- 10: All work page. The header labels wrapping into stacks looked untidy, and the search box placeholder was cut.
- 14 to 21: The PolicyLens case study. Clear headline, "The problem" and "The decision it supports" sections in plain sentences, a clearly labelled "Limits" section (19). This is where the goal was met, with no zooming.
- 24: About section. "An architect who builds" plus a plain career summary. Useful, but it took about 30 screens of scrolling to reach without the nav link.

## Improvements
1. Let the header wrap or collapse into a menu at large text sizes so "CV (PDF)" and the logo fit (screens 01, 10). Impact: high.
2. Make the home PolicyLens sample card wrap its text and long identifiers (overflow-wrap: anywhere) instead of clipping (03, 04, 06). Impact: high.
3. Put name, role and a single "Read one example" link on the first screen, and shorten the home page (01 to 09). Impact: high.
4. Keep the same nav (including About) on every page (01, 10, 14). Impact: medium.
5. Size the small action links in rem and add spacing between "See all work" and "Pause animation" (04, 15). Impact: medium.

## George's opinion
"The big headline is nice and easy to see, but I had to scroll a long way to find out who he was and what he actually does. One box had words chopped off at the side, which made me think something was broken. Once I tapped through to the PolicyLens page it was lovely: big, clear writing, short sections, and it even told me what the tool cannot do. I would not have found it without some luck, mind. Too much about AWS and JSON for me, whatever those are."
