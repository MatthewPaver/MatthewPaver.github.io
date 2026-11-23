Goal reached: partly
Score: 6/10
Persona: Tom, recruiter, 29, on a train with a weak signal, wants the gist and contact details before the signal drops.
Device: Galaxy S8 emulation (360x740), light theme, text scale 1, slow 3G (400 kbit/s, 400 ms latency), CPU slowed 4x.
Gist: yes, within the first screen (01): name, role, what the prototypes check, CV link.
Contact: only a LinkedIn button, near the bottom of an 12,627 px home page (06). No email, phone or location anywhere I looked.
21 actions. Home loads in about 6 s, All work in about 10.5 s, a case page in about 4.6 s; Back after an external link costs a full 7 s reload.

## Issues (most severe first)

### 1. No direct contact route; the only one is LinkedIn, at the very bottom of the home page (major)
Screens: 01, 04, 05, 06, 14, 21
Steps:
- goto /
- tapRole link "About"
- scroll 600
- scroll 800
Actual: The first screen (01) offers "Open the PolicyLens example" and "CV (PDF)", no contact. The About anchor jumps to scrollY 11,254 of 12,627 (04). After two more scrolls the only contact is a "Contact me on LinkedIn" button plus GitHub and CV links (05, 06). No email address, no mailto, no phone, no location. The footer only says "Every project here is personal work you can inspect." The All work page (14) and the PolicyLens case page (21) have no contact or About link at all.
Expected: A way to reach Matthew that works on a weak signal and without signing in to a third-party app: an email link (or at least "Contact" in the top nav that goes straight to the contact block), repeated in the footer of every page.
Why it matters for Tom: LinkedIn on a train means opening another heavy app or site and possibly signing in. If the signal drops at that moment he leaves with nothing he can save.

### 2. "CV (PDF)" opens a GitHub file viewer page, not the PDF (major)
Screens: 09, 10 (blocked here, environment limit)
Steps:
- goto /
- tapRole link "CV (PDF)" nth 0
Actual: The link is https://github.com/MatthewPaver/MatthewPaver/blob/main/CV.pdf, a GitHub "blob" page. In this sandbox github.com is blocked (07 shows a blank page for the similar LinkedIn tap), so I could not see it load. On a real phone this is a full GitHub page with its own scripts, then a PDF render inside it, which is slow on 3G and awkward to save or forward.
Expected: The label promises a PDF. Link straight to the PDF file (a same-site copy, or the raw file), so the phone downloads or opens it directly.

### 3. Slow loads, and Back does a full reload (minor)
Screens: 01, 08, 10, 11, 12, 19
Steps:
- goto /  (5,956 ms to load)
- tapText "Contact me on LinkedIn", then back  (back took 6,942 ms)
- tapRole link "All work", then wait  (load event about 10.5 s after the tap)
- goto /work/policylens/  (4,620 ms)
Actual: Text and layout appear early (the All work page was already painted 154 ms after the tap, 11), which is good. But the full load of All work takes about 10.5 s because the first preview screenshot loads eagerly with the cover photos. Going Back from an external link re-downloads the whole home page (about 7 s), and Tom is returned to the About section only after that wait (08).
Expected: Back should be near-instant (page kept in the back/forward cache). The catalogue could defer the first preview image or use the AVIF versions that already exist in /assets.
Note: screenshots 11 and 15 show the page drawn at about a third of its size mid-navigation. This looks like an emulation screenshot artefact, not something a real phone would show; it settles to normal size (12).

### 4. The top navigation changes on every page; CV and contact disappear (minor)
Screens: 01, 12, 19
Steps:
- goto /  (nav: All work, Method, About, CV (PDF))
- tapRole link "All work"  (nav: All work, Code examples, CV (PDF))
- goto /work/policylens/  (nav: Home, All work)
Actual: Three different navs. On a case page there is no CV link and no route to contact, so a recruiter who lands there from a shared link has to go Home and scroll 11,000 px.
Expected: One consistent nav with CV and Contact on every page.

### 5. Jargon in the first scroll (minor)
Screens: 01, 02, 03
Steps:
- goto /
- scroll 600
Actual: The hero is mostly plain, but the first card under it is "s3:GetObject on * (all objects) line 1640" and "AWSSupportServiceRolePolicy, v19 to v20". The count "5 selected of 7" (01) then "7 projects and 2 code examples" (12) is also a little confusing.
Expected: For a non-technical reader, one plain sentence above the code-like card (for example "A real AWS policy update that briefly let a support role read every stored file").

### 6. Small layout glitches (cosmetic)
Screens: 02, 03, 14
- 02: under the hero card, "See all work" and "Pause animation" run together as "See all workPause animation" with no gap.
- 03: a lone cyan vertical bar sits under the "AWS Support policy v19 to v20" chip with nothing next to it.
- 14: on All work, the "Experiments: Can England Win It?..." line is indented and the rule above it overlaps its left edge; its two inline links are 21 px tall (flagged SMALL).

## Moments that matter
- 01: Good. In a few seconds I know who this is (Matthew Paver, AI solutions architect) and roughly what he builds. A CV link is visible immediately.
- 01-04: Hesitated looking for "Contact". There is none in the nav; I guessed "About".
- 04-06: The About text is clear and useful for a recruiter (current role at Ciklum placed at Trustpilot, six years at Projecting Success, degree, AWS certifications). This is the best part for Tom, but it is at the very end.
- 06-07: Wanted an email to copy. Only LinkedIn. Tapping it gave a blank page here (environment block); on a train this is where I would lose signal and leave.
- 08, 10: Going back cost 7 s each time; this is the moment I would give up.
- 19-21: Case page reads well, but no CV or contact in its nav or footer.

## Improvements (most useful first)
1. Add an email link and a "Contact" nav item that jumps straight to the contact block, and repeat contact plus CV in every page footer. (04, 05, 06, 14, 21) Impact: high.
2. Link "CV (PDF)" directly to a PDF file, ideally hosted on the same site, so it opens or downloads in one request. (01, 09) Impact: high.
3. Move a short "Now / before / education" summary with contact near the top of the home page, so the recruiter view does not need 11,000 px of scrolling. (01, 04) Impact: medium.
4. Make the nav the same on every page (include CV and Contact). (01, 12, 19) Impact: medium.
5. Cut weight on All work (lazy-load the first preview and cover photos, prefer the AVIF files) and avoid breaking the back/forward cache so Back is instant. (08, 10, 12) Impact: medium.

## Tom's opinion
"I got who he is and what he does in about five seconds, fair play, and the About bit is exactly what I need: current job, past job, degree, certs. But it's right at the bottom, and then there's no email, just LinkedIn. On a train that's useless, I'm not opening LinkedIn on one bar. The CV link goes to GitHub, which will crawl. Every time I hit back it reloaded for seven seconds. Give me an email at the top and a real PDF and I'd be in touch today."
