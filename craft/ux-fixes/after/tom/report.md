Goal reached: partly
Score: 7/10
Device: Galaxy S8 emulation (360x740), light theme, text scale 1, slow 3G (400 kbit/s, 400 ms latency) with CPU slowed 4x. Local server sends files uncompressed, so real-host times will be shorter.
Gist: reached in about 5 seconds once the page painted. The hero says who (Matthew Paver, AI solutions architect), what (prototypes that check AWS permission changes, schedules and AI search) and current job (Ciklum, placed at Trustpilot).
Contact: the site offers only LinkedIn (blocked here, an environment limit) and a CV download. No email or phone appears anywhere on the site, but the CV PDF has both. On a train, that means downloading a 150 KB PDF or loading LinkedIn to get an email address.
Speed: home first paint 4.1 s, load 6.0 s (142 KB). All work first paint 3.5 s but main image at 8.7 s and load 14 s (201 KB). PolicyLens case page first paint 3.3 s.
18 actions, screenshots 01-18. No console errors, no horizontal scroll, no layout shift (CLS 0).

## Issues (most severe first)

### 1. No direct contact details on the site (major)
Screens: 01, 07, 11, 17
Repro:
- goto /
- scroll 10000 (footer, screen 07)
- tapText "Contact me on LinkedIn" (screen 11, goes to linkedin.com)
Actual: every contact route is LinkedIn ("Contact on LinkedIn" in hero, "Contact me on LinkedIn" in About, footer, "Contact Matthew on LinkedIn" on All work). The email and phone exist only inside /assets/CV.pdf. Location (London) is also only in the CV.
Expected: a recruiter on a weak signal wants a plain email (mailto) link and town in the About section or footer, readable without opening another app or a PDF.
Severity: major for this persona (goal only partly reached; LinkedIn is a heavy page and often needs a login).

### 2. Home page is blank for about 4 seconds, All work main image appears at about 9 seconds (major on slow networks)
Screens: 01 (6.4 s step), 15, 16 (11.4 s step)
Repro:
- goto / (01 took 6433 ms; measured first paint 4.1 s)
- tapRole link "All work" (15), scroll 600 (16 waited 11.4 s for load)
Actual: home loads four stylesheets (styles, landing, lower, d2, about 79 KB uncompressed) plus the font before painting anything. On /work/ the eager PolicyLens screenshot (108 KB PNG) is the largest paint at 8.7 s, and the page reaches load at about 14 s because nine more PNG/JPG images (100-250 KB each) follow.
Expected: hero text visible in under 2-3 s on slow 3G. Compression on the real host will help, but the PNG screenshots and decorative photos would not shrink much.
Severity: major for a train visitor; might be fine on a real host with gzip and a 4G signal.

### 3. Blank gap on All work while scripts load (minor)
Screens: 15 then 18
Repro:
- goto /, tapRole link "All work" (screen 15, taken right after navigation)
Actual: below "Public catalogue" there is about 250 px of empty space, and the first card image is still a dark box with only a heading drawn. Later (18) the search box and two filters fill that space.
Expected: either reserve nothing until the controls exist, or show the cards first so a slow visitor sees content, not a hole.
Severity: minor.

### 4. Contact link sits right on the fold of the first screen (minor)
Screen: 01
Repro: goto /
Actual: "Contact on LinkedIn" is at y=744 on a 740 px screen, so only its top pixels show. The visible actions are "Open the PolicyLens example" and "CV (PDF)".
Expected: the contact action visible without scrolling, next to the CV link.
Severity: minor.

### 5. Inline text links smaller than 44 px (minor, accessibility)
Screens: 01, 17, 18
Actual: "See all seven on All work" (178x21), "About me" (69x21), "working code" (97x21), "Can England Win It?" and "retrospective" (21 px tall) are flagged SMALL. Logo on /work/ is 34 px wide.
Expected: 44 px touch height, as the site's own rules require. Easy to mis-tap with one hand on a moving train.
Severity: minor.

### 6. Navigation changes between pages (cosmetic)
Screens: 01 vs 15
Actual: home header is logo on its own row with "All work, Method, About, CV (PDF)" below. /work/ header is one row with "Home, All work, About, CV (PDF)" and no Method.
Expected: the same menu in the same place on every page.
Severity: cosmetic.

### 7. Same PolicyLens finding shown twice in a row on home (cosmetic)
Screens: 02, 05
Actual: the hero card "s3:GetObject on * (all objects), line 1640" appears, then the first Selected work card repeats the same box and the same source note. The timeline items above it also draw in step by step as you scroll (03 vs 04), so on a slow CPU part of the section is empty for a moment.
Expected: show it once; a recruiter skimming loses patience scrolling through the same thing. The home page is 12,843 px tall (about 17 screens).
Severity: cosmetic.

### 8. Semi-transparent sticky header shows text behind it (cosmetic)
Screen: 02, 03
Actual: body text scrolls visibly underneath the frosted header ("three review tools..." faintly under the nav).
Severity: cosmetic.

Not bugs (environment): LinkedIn link aborted (11, chrome error page), back from it reloaded home in 8.0 s (12). The CV tap (14) started a download in headless Chromium rather than opening a viewer; on a real Android phone Chrome also downloads PDFs, about 3 s at this speed.

## Moments that matter
- 01: liked it. In one screen I know his name, title, current job and that he builds checking tools. "A person still makes the call" is clear. But I sat looking at a blank screen for about 4 seconds first.
- 01: hesitated looking for contact. The big blue button is a demo, which I do not need; "Contact on LinkedIn" is cut at the bottom edge.
- 03-06: the animated timeline drew itself in pieces and the same PolicyLens box appeared twice. I scrolled past fast; too much detail for a recruiter.
- 07: the About block with education, AWS certifications and links is what I wanted, but it is 11,000 px down. Tapping "About" in the nav jumps there (10), which is good.
- 07/11: expected an email address. Found only LinkedIn. That made me want to give up and search for him on LinkedIn myself later.
- 14: the CV is hosted on the site itself (not on GitHub), so it works even here. Good. It has email and phone.
- 15: All work page showed a big empty gap and a dark box for several seconds. I nearly went back.

## Improvements
1. Add a plain email (mailto) link and "London, UK" to the hero and footer, next to LinkedIn and CV. Screens 01, 07. Impact: high.
2. Put "Contact" in the top menu, or move "Contact on LinkedIn" up so it shows on the first screen beside "CV (PDF)". Screen 01. Impact: high.
3. Speed up first paint: merge or inline the critical CSS of the four stylesheets, and serve the catalogue screenshots and photos as WebP/AVIF with mobile-sized srcset (each is 1200-1360 px wide, 100-250 KB). Screens 01, 15, 16. Impact: medium-high.
4. Do not leave space for the search controls before they load on All work; show cards first. Screen 15. Impact: medium.
5. Remove the repeated PolicyLens box from Selected work, or add a "Skip to about and contact" link near the top so recruiters can jump straight there. Screens 02, 05, 07. Impact: medium.

## Tom's opinion
"Honestly, the top of the page is good. I got who he is and what he does in a few seconds, and the current role is right there, which is what I need for a shortlist. But I'm on a train, the signal keeps dropping, and I just want an email address. All I get is LinkedIn, which won't load out here, or a PDF. I did grab the CV and the email is in it, so I got there, but I shouldn't have to download a file for that. And the work page with all the screenshots took forever. I'd give it a seven: clear message, but make contacting him a one-tap job."
