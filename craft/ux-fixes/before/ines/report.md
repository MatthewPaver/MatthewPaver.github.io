Goal reached: yes
Score: 7/10
Summary:
- Persona: Ines, senior engineer, 45, sceptical. Device: Pixel 5 emulation (393x727), light theme, text scale 1, fast network. 26 actions.
- Claim traced: "It gave the expected answer on 21 of 30 labelled test policy changes" (home PolicyLens card, 04).
- The case page (07, 08) backs it with a named file (bench/real-cases/policylens-heldout5.json), a reproduce command (npm run bench:real), a named miss and a README link. It also says plainly that this is not production accuracy. That is the best part of the site.
- The README and results links go to GitHub (blocked in this sandbox, 14), so I could not open the final source. The example JSON record exists locally.
- Trust drops where pages disagree. The All work card says account-wide checks are possible locally (18). The home card and the case study say it does not assess a whole account (04, 08). The case study also tells a different example story from the home card (05).

## Issues (most severe first)

### 1. Contradictory limit for PolicyLens across pages (major)
Screens: 04, 08, 18
Repro:
- goto /
- scroll 600 x3 (home card Limits: "Does not assess a whole AWS account or approve deployment")
- tapText "Evidence, cases and limits", scroll to Limits (08: "It does not prove a whole AWS account is safe")
- goto /work/, scroll 700 (18: "Account-wide checks need the local Node.js version")
Actual: one page suggests a local version does account-wide checks. The other two say it does not cover a whole account.
Expected: one limit, worded the same everywhere, or an explicit note on the case page that the local version does X but still does not prove Y.
Why it matters for this persona: the goal is to find a claim's limits. When the limits disagree, I stop trusting the other numbers too.

### 2. Home card and case study describe different examples (minor, confusing)
Screens: 02-04 vs 05-06
Repro: goto / ; scroll 600 x3 ; tapText "Evidence, cases and limits"
Actual: the home page leads with the real AWS v19 to v20 change (s3:GetObject on all objects, line 1640). The case page opens with a made-up "delete a production database" example and a fix check. The real S3 case only appears in the Evidence section (07).
Expected: the case page I land on from the S3 headline should start with, or point straight to, the S3 finding I just read.

### 3. Jargon in the evidence paragraph (minor)
Screen: 07, 11
Repro: goto /work/policylens/ ; scroll 650 x2
Actual: "set 5, the committed fixture bench/real-cases/...", "Earlier sets informed the rules", "statement S2 at after.json:10". The phrase "set 5" is never explained, and "fixture" breaks the site's own plain-English rule.
Expected: "the fifth batch of test changes, kept as sample data in ..." with one sentence on what sets 1 to 4 were.

### 4. Source repo name differs from the product name (minor)
Screen: 05, 14
Repro: goto /work/policylens/ ; tapText "Source: the PolicyLens README"
Actual: the link goes to github.com/MatthewPaver/iam-policy-auditor. Nothing on the page says PolicyLens lives in a repo with a different name. (GitHub is blocked in this sandbox, so this is an environment limit, not a site bug. I could not check the README itself.)
Expected: "Source: the PolicyLens README (repo iam-policy-auditor)" so a sceptic knows it is the same project.

### 5. Top navigation changes on every page (minor)
Screens: 01, 05, 17
Repro: goto / ; tapText "Evidence, cases and limits" ; tapText "Home" ; tapText "See all seven on All work"
Actual: home shows All work, Method, About, CV (PDF). The case page shows only Home and All work. All work shows All work, Code examples, CV (PDF). Method and About disappear once you leave home.
Expected: the same nav on every page.

### 6. Small tap targets and an unnamed link (minor, accessibility)
Screens: 04, 12, 13, 18
Actual: inline links are about 18 to 22 px tall (flagged SMALL): "AWS security bulletin AWS-2021-007", "Source: the PolicyLens README", "Download the example review record (JSON)", "Read the case study". Nav links on inner pages are 34 to 52 px wide. On the case page, the large screenshot link (197,755, 361x226) has an empty accessible name.
Expected: 44 px targets, and a name for the image link (for example "Open the PolicyLens example").

### 7. Run-together labels and stray decoration (cosmetic)
Screens: 02, 03, 21, 22
Actual: "See all workPause animation" has no gap (02). A cyan caret-like bar sits under the "AWS Support policy v19 to v20" chip, with a large empty band below it (03); this may be an animation frame. Decorative vertical lines touch the right end of text lines on Method (22).
Expected: spacing between the two controls; no lines crossing text.

### 8. Before and after screenshots unreadable on a phone (cosmetic)
Screen: 10
Actual: the images are shown at about 360 px wide, so their text is too small to read and there is no tap-to-enlarge.

## Moments that matter
- 01: the first screen works. Name, role, what the prototypes check and "a person still makes the call" all show in about 5 seconds. "5 selected of 7" made me count. The All work page says 7 projects and 2 code examples (17), so the count holds.
- 02: the hero card's note that line 1640 is the normalised line and 1642 is the raw AWS line is exactly the detail that earns a sceptic's trust.
- 05: I hesitated. I tapped evidence for the S3 claim and got a database-delete story.
- 07-08: the moment that won me over. File path, command, named miss and "this is not production accuracy".
- 14: the final source is on GitHub (blocked here). I expected the README to confirm 21 of 30, but could not check it in this sandbox.
- 18: what made me want to leave. A third version of the limits, contradicting the other two.
- 26: keyboard focus ring is clear (3px solid).

## Improvements
1. Use one Limits sentence for PolicyLens on home, All work and the case page (04, 08, 18). Impact: high.
2. When arriving from the S3 headline, link straight to the case page's "#evidence" section, or open the case page on the real AWS change (02, 05, 07). Impact: medium.
3. Rewrite the evidence paragraph in plain words, explaining "set 5" and "fixture", and give the repo name next to the README link (07, 14). Impact: medium.
4. Keep one top nav on every page, including Method and About (01, 05, 17). Impact: medium.
5. Make inline evidence links 44 px tall and name the screenshot link (04, 12, 13). Impact: low.

## In Ines's words
"I picked the 21 of 30 figure, expecting fluff. The case page surprised me: a file path, a command to rerun it, the one case it got wrong, and a plain 'this is not production accuracy'. That is more than most portfolios give. Then the All work card told me the local version does account-wide checks, which the other two pages deny. Now I don't know which page to believe. Fix the inconsistency and I'd take this person seriously."
