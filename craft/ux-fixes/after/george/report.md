Goal reached: yes
Score: 7/10
Summary
- Persona: George, 72, retired civil servant, not technical. Goal: understand what Matthew does and read one project without zooming.
- Device: Pixel 7 emulation (412x839), light theme, fast network, text at 200%. The script forces the root font size to 200%; because the site sizes text in rem this approximates a phone's 200% text setting. It is emulation, not a real phone (Android Chrome font scaling may differ).
- 30 actions. Home page, PolicyLens case page (read top to bottom, including Limits), About, All work, Method, keyboard focus check.
- Main body text scales well and nothing scrolls sideways. I read the whole PolicyLens case page without zooming.
- But some links and buttons stay at a fixed 16px, product screenshots are unreadable, and the sticky header takes almost a fifth of the screen.

## Issues (most severe first)

### 1. Action links, skip link and "Design history" do not grow with text size (major)
Screens: 09, 17, 29
Repro:
- goto /work/policylens/
- scroll 700  (screen 09: "Try the made-up example", "Open the real AWS change", "Check your own policies", "Technical evidence", "Inspect the source")
- scroll to the end (screen 17: "Design history and earlier captures", "Open the example", "All public work")
- goto /work/policylens/, key Tab (screen 29: "Skip to case study")
Actual: these labels render at about half the size of the body text around them. `store/styles.css` sets `body { font-size: 16px }` and `.case-actions a` (store/work/case.css) sets no rem size, so anything that inherits from body ignores the text setting. These are the main "what do I do next" links on the case page, so George has to squint or zoom exactly where he needs to act.
Expected: every label scales with the user's text size (set body to 1rem or give these elements rem sizes).

### 2. Product screenshots are unreadable at any text size (major for this persona)
Screens: 09, 10, 15, 22, 23
Repro: goto /work/policylens/, scroll 700, scroll 700
Actual: the PolicyLens screenshot is shrunk to the 380px column; its text is a few pixels tall. The caption says "The PolicyLens example as it opens in your browser" but George cannot read anything in it without pinch zoom. The screenshot link on the case page also has an empty accessible name (`a ""` at 206,855, 380x238).
Expected: a short text description of what the screenshot shows, a cropped close-up of the key part (for example the "Allowed" result), and a link name such as "Open PolicyLens screenshot full size".

### 3. Sticky header uses 147 to 155px of an 839px screen (minor)
Screens: 01-07, 09-20, 26, 27
Repro: goto /, scroll 700
Actual: at 200% text the nav wraps to two rows ("All work Method About" then "CV (PDF)") under the MP logo, so the header is three rows tall and stays on screen at all times, hiding about 18% of the reading area. Long pages (home page is 29,890px, about 36 screens) feel longer still.
Expected: a compact header at large text sizes (single row, or let it scroll away / collapse into a menu).

### 4. "Open the PolicyLens example" button is cut off on the right (minor)
Screen: 03
Repro: goto /, scroll 700, scroll 700
Actual: the cyan button is 405px wide centred at x=218, so its right edge is at about 420px, past the 412px screen. The end of "example" touches the edge and the button's right side is missing. `overflow-x: clip` on body hides it rather than scrolling.
Expected: button wraps its text and fits within the 16px gutters.

### 5. Subject filter text truncated (minor)
Screen: 22
Repro: goto /work/, scroll 700
Actual: the Subject dropdown reads "All subje" with the rest cut off.
Expected: full label visible, for example by stacking the two dropdowns at large text sizes.

### 6. Three names for the same "read more" page (minor, confusing)
Screens: 07, 09, 23
Repro: goto /, scroll to the PolicyLens card (screen 07: "Evidence, cases and limits"); goto /work/ (screen 23: "Read the case study"); on the case page (screen 09: "Technical evidence" is yet another link)
Actual: George did not know that "Evidence, cases and limits" was the plain-English write-up he wanted. It sounds like a legal or technical appendix.
Expected: one plain label everywhere, for example "Read about this project".

### 7. Faint vertical lines run through text on the dark sections (cosmetic)
Screens: 06, 07, 19, 26
Repro: goto /, tapXY 242,78 (Method)
Actual: thin grey lines at about x=18 and x=383-398 cross over the start of lines such as "I start with the decision" and "Here is". Decorative, but they look like rendering glitches at large text.
Expected: lines sit outside the text column or are hidden on narrow screens.

Not bugs (environment): "Open the example" / "Try the made-up example" go to separate demo apps that are not in this local copy; I did not open them. LinkedIn and the CV PDF are external and blocked here.

Accessibility notes: no targets were flagged SMALL; focus outline is clear (3px, screens 29, 30); a skip link exists. One empty link name (issue 2).

## Moments that matter
- 01: First screen is a big confident headline, "I build checks people can inspect before they decide." Large and readable, but George does not know what "checks" means. The name and job title only appear below the fold of the headline, cut off at the bottom of the first screen.
- 02-03: The intro paragraph explains in plain terms (a person still makes the call). Good. "AI solutions architect" means little to George, but "Now an Automation & AI Consultant at Ciklum, placed at Trustpilot" (03) grounds it.
- 04: A dark code-style card with "s3:GetObject on * (all objects)" in big monospace. This is where George nearly gave up: it looks like computer code.
- 07: Hesitated over which link to press. "Open the example" sounds like it starts something technical; "Evidence, cases and limits" did not sound like a story. Picked it anyway.
- 08-16: The case page is the best part. Headings "The problem", "The decision it supports", "Evidence", "Limits" read like a briefing note. Text is large and comfortable. George read it all without zooming.
- 09/17: The small action links stand out as hard to read next to the large body text.
- 18-20: About is clear: current job, past six years, degree from Liverpool, credentials. This answered "who is he" better than the home page top.
- 24: "First steps" disclosure works and is large.

## Improvements
1. Make every text element scale (body font-size 1rem instead of 16px). Fixes the small action links, skip link and disclosure. Screens 09, 17, 29. Impact: high.
2. Under each screenshot, add one plain sentence of what it shows and a zoomed crop of the key result. Screens 10, 15. Impact: high.
3. Compact or non-sticky header when text is large, so reading space goes back to the content. Screens 02, 11. Impact: medium.
4. Use one plain label for the project write-up link ("Read about this project") on home, All work and case pages. Screens 07, 23. Impact: medium.
5. Put name and a one-line plain description ("I build tools that help people check computer permission and schedule changes") on the first screen above the big headline. Screen 01. Impact: medium.

## George's opinion
"Once I found the page about PolicyLens it was lovely to read: big letters, short sections, and it even told me what it can't do, which I appreciated. The front page took a while to get going and that black box full of computer code put me off. Some of the buttons are in tiny writing even though I've got my text turned right up, and the pictures of the program are too small to make out at all. I'd say he builds tools that help people spot risky computer changes before they agree to them, and he seems honest about it."
