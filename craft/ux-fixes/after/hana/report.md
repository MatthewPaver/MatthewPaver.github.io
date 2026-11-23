Goal reached: yes
Score: 8/10

Summary
- Persona: Hana, hiring manager, 41, impatient, reading between meetings. Goal: decide in under a minute whether Matthew is worth a call, and find his CV.
- Device: iPhone SE emulation (320x568), light theme, text scale 1, fast network. Playwright emulation, not a real phone.
- The first screen (01) says who he is (AI solutions architect), what he builds, and a "CV (PDF)" link is in the sticky header on every screen. Goal reached in one tap.
- The CV link returns a 200 application/pdf (152 KB, local ./assets/CV.pdf). Headless Chromium downloads PDFs instead of showing them, so the page stayed on / (09). A real iPhone Safari would open it inline.
- The home page is very long (13,629 px, about 24 screens). Current role (Ciklum, placed at Trustpilot) only appears on the second screen (02). No layout breakage, no horizontal scroll, no console errors.

## Issues (most severe first)

1. Current job and seniority are below the fold on a small phone (minor)
   - Screens: 01, 02
   - Repro: goto /
   - Actual: first screen shows the headline and a dense paragraph about AWS permission changes, schedule updates and AI document search. "Now an Automation & AI Consultant at Ciklum, placed at Trustpilot. Before that, six years at Projecting Success" only appears after scrolling (02).
   - Expected: for a hiring manager, current employer and years of experience in the first visible lines.

2. Primary hero button goes to a demo, not to the CV or contact (minor)
   - Screens: 02
   - Repro: goto / ; scroll 500
   - Actual: the large cyan button is "Open the PolicyLens example"; CV and LinkedIn are small text links beneath. (Demo app not in this sandbox copy, so not followed.)
   - Expected: fine for engineers, but a recruiter's next step (CV / contact) is visually secondary. Acceptable since CV is also in the header.

3. Same PolicyLens S3 finding shown twice in a row (minor)
   - Screens: 02, 03, 05, 06
   - Repro: goto / ; scroll 500 ; scroll 500 ; scroll 500 ; wait 2500 ; scroll 500
   - Actual: the hero card "Stop: the support role could read every file in every S3 storage bucket / s3:GetObject line 1640" (02-03) is repeated in the "Selected work" PolicyLens card a screen later (06), with a similar note about AWS reverting it.
   - Expected: show the example once; the repeat makes the long page feel longer.

4. Animated timeline shows a nearly empty block until the animation plays (cosmetic)
   - Screens: 04, 05
   - Repro: goto / ; scroll 500 x3
   - Actual: under "Selected work" a pill and a single thin cyan line sit above roughly 150 px of empty navy (04); the "PolicyLens finds / New permission to read stored objects" text appears only after about 2.5 s (05). A skimming visitor may scroll past a blank area.
   - Expected: content visible immediately, animation as enhancement.

5. Contact on the site is LinkedIn only (minor)
   - Screens: 14
   - Repro: goto / ; tapRole About ; scroll to end
   - Actual: end of page offers "Contact me on LinkedIn", GitHub and CV. Email and phone are only inside the PDF.
   - Expected: a mailto link next to LinkedIn for someone who wants to book a call now.

6. Header nav differs between pages; small targets on /work/ (minor, accessibility)
   - Screens: 01, 17
   - Repro: goto / ; tapRole All work
   - Actual: home header is "All work / Method / About / CV (PDF)"; /work/ header is "Home / All work / About / CV (PDF)". On /work/ the MP logo link is 34x44 and the inline "working code" link is 97x21 (flagged SMALL).
   - Expected: consistent nav and 44 px targets.

7. Transient header offset during in-page jump (cosmetic, possibly emulation)
   - Screens: 10 (vs 16)
   - Repro: goto / ; scroll 500 x6 ; tapRole About
   - Actual: screenshot mid smooth-scroll shows header pushed down about 38 px with "Method" still highlighted. After settling (16) it is correct.

## Moments that matter
- 01: In about three seconds I knew the name, the title and where the CV was. Good.
- 01: Hesitated over "Prototypes that check AWS cloud permission changes..." - technical for me; I care more about where he works now.
- 02: Found the current role and previous employer. This is what I was looking for.
- 04: Blank-looking block made me think the page had stalled.
- 06-08: Felt like the home page went on for ever; I would not scroll this far between meetings.
- 09: Tapped CV (PDF); the file is served (in emulation it downloads). Goal done.
- 14: Wanted an email to forward to the team; only LinkedIn.
- 17-19: /work/ page is clean and readable, cards say plainly who each tool is for.

## Improvements
1. Put current role and years of experience in the first two lines of the hero (01, 02). Impact: high.
2. Add an email (mailto) contact next to LinkedIn in the hero and footer (02, 14). Impact: medium.
3. Remove the duplicated PolicyLens example or shorten the home page (02, 06, 08). Impact: medium.
4. Render the timeline text without waiting for the animation (04, 05). Impact: low.
5. Use one header nav across pages and fix the 34 px logo and 21 px inline link targets on /work/ (17). Impact: low.

## Hana's opinion
"Fine. Name, title and the CV button were right there at the top, which is all I need on a phone between meetings. I had to scroll once to see he's at Ciklum/Trustpilot, and that should be up front. After that the page just keeps going with AWS stuff I don't need, and the same example twice. I'd grab the CV and forward it. An email address would have saved me opening LinkedIn. Worth a call."
