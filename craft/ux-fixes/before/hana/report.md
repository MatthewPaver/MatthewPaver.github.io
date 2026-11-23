Goal reached: partly
Score: 6/10

Device: iPhone SE emulation (320x568 CSS px), light theme, text scale 1, fast network. 19 actions.
The first screen says who he is ("Matthew Paver, AI solutions architect") and has a CV link in the header, so the CV is findable in about 2 seconds.
The headline ("I build checks people can inspect before they decide") is abstract; the job history that would sell him (Ciklum/Trustpilot, six years at Projecting Success, AWS certs, Liverpool CS degree) is at the very bottom of a 13,400 px page.
The CV link goes to a GitHub file viewer page in the same tab, not the PDF itself (github.com blocked in this sandbox, so the final GitHub page was not seen).
No email or phone anywhere; the only contact route is LinkedIn.

## Issues (most severe first)

1. The career summary a hiring manager needs is buried at the bottom of a very long page (major)
   - Screens: 01, 07, 08, 09, 10
   - Repro: goto / ; tapRole link "About"
   - Actual: the "An architect who builds" section with current role, years of experience, degree and AWS certifications sits at scrollY ~11,800 of 13,420. The first screen talks about AWS permission changes, schedules and "5 selected of 7" prototypes but not his experience.
   - Expected: one line of credentials (current role, years, certs) on or right below the first screen.

2. The CV link opens a GitHub file page instead of the PDF and leaves the site (major)
   - Screens: 10, 11
   - Repro: goto / ; tapRole link "About" ; scroll 450 x3 ; tapXY 47,419 (CV (PDF))
   - Actual: href is https://github.com/MatthewPaver/MatthewPaver/blob/main/CV.pdf (a GitHub "blob" viewer page), opened in the same tab. Blocked in this sandbox (environment limit), but on a real phone this is a GitHub page with its own chrome, not a direct PDF, and Back is the only way home.
   - Expected: a link labelled "CV (PDF)" opens or downloads the PDF directly (raw file or a copy hosted on this site).

3. No direct contact method (major for this persona)
   - Screens: 10
   - Repro: goto / ; tapRole link "About" ; scroll 450 x3
   - Actual: only "Contact me on LinkedIn", "GitHub profile" and "CV (PDF)". No email address or mailto link anywhere on the home page.
   - Expected: an email link next to the LinkedIn button; a hiring manager between meetings wants to fire off a one-line email, not log in to LinkedIn.

4. "See all work" and "Pause animation" run together with no gap (minor)
   - Screens: 03, 05, 19
   - Repro: goto / ; scroll 450 ; scroll 450
   - Actual: reads as one phrase "See all workPause animation" (later "See all workResume animation"). One is bold white, the other underlined; the two 44px targets sit edge to edge.
   - Expected: visible spacing or separation between the two controls.

5. Header highlights the wrong section after tapping "About" (minor)
   - Screens: 07
   - Repro: goto / ; tapRole link "About"
   - Actual: lands with the end of the previous section ("See all work") on screen, the About heading ~300px down, and "Method" underlined as current. It corrects itself after one more scroll (08).
   - Expected: About heading at the top and "About" marked as current.

6. Navigation changes between pages (minor)
   - Screens: 01, 13
   - Repro: goto / ; tapRole link "All work"
   - Actual: home header is All work / Method / About / CV (PDF); /work/ header is All work / Code examples / CV (PDF). About disappears, the logo shrinks (44px to 34px wide) and the CV link narrows to 52px.
   - Expected: the same header on every page, so About and CV are always in the same place.

7. Same PolicyLens card shown twice in a row (cosmetic)
   - Screens: 02, 03, 06
   - Repro: goto / ; scroll 450 x3 ; scroll -500 ; scroll 900
   - Actual: the hero shows a PolicyLens "s3:GetObject line 1640" card, then "Selected work" opens with almost the same card again, plus an empty band with a stray cyan bar (04).
   - Expected: show it once; use the space to get to the other projects sooner.

8. Jargon on the first two screens (minor)
   - Screens: 01, 02, 03
   - Actual: "5 selected of 7", "s3:GetObject on * (all objects)", "AWSSupportServiceRolePolicy, v19 to v20", "Line 1640 is in the policy as PolicyLens normalises it". Means nothing to a non-technical hiring manager.
   - Expected: a plain sentence of what the tool caught and why it matters before the code detail.

9. Small target (minor, accessibility): the "AWS security bulletin AWS-2021-007" inline link is 38px high (screen 06). Focus ring is visible on the logo when tabbing (17), which is good.

## Moments that matter
- 01: knew the name and title instantly; liked that CV (PDF) is in the header. Hesitated at "5 selected of 7": selected by whom, out of what?
- 02-03: wanted results or a job title, got an AWS policy diff with line numbers. This is where I would start skimming.
- 04: the empty band with a lone cyan tick looked like something failed to load.
- 07-10: tapping About was the right instinct and paid off (Trustpilot, six years, AWS certs), but it took a long scroll to find out this is a real experienced person.
- 10: looked for an email to reply quickly; only LinkedIn.
- 11: CV link left the site to GitHub.
- 13: the All work page is clean and filterable, but About has vanished from the header.

## Improvements
1. Add a one-line credentials strip under the hero ("Automation & AI Consultant at Ciklum (Trustpilot). 6 years at Projecting Success. AWS certified.") with a "Get in touch" button. Screens 01, 08. Impact: high.
2. Point "CV (PDF)" at the PDF itself (raw URL or a copy in the site) so it opens straight in the phone's viewer. Screens 10, 11. Impact: high.
3. Add an email/mailto link beside "Contact me on LinkedIn". Screen 10. Impact: high.
4. Remove the duplicate PolicyLens card and the empty band so "Selected work" starts sooner. Screens 03, 04, 06. Impact: medium.
5. Keep the same header (with About) on every page and space out "See all work" / "Pause animation". Screens 05, 13. Impact: low.

## Persona's opinion
"Name and title, fine, and the CV button is right there, good. But then it's AWS policy line numbers. I don't care about line 1640, I care whether he's done this for real. I only found out he's at Trustpilot via Ciklum and has six years behind him because I tapped About and scrolled for ages. The CV button kicked me out to GitHub, and there's no email, just LinkedIn. He's probably worth a call, but the site made me work for it. Put the CV and the job history at the top."
