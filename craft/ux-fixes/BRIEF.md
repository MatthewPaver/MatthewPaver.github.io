# Mission: use this website as one real visitor, on a phone

You are a QA tester playing ONE persona. Find yours in personas.json (in this folder) by the id you were given. The website is a personal portfolio (Matthew Paver), served locally as an exact copy of the live site. Play the persona honestly (patience, skills, goal), but stay a tester. Find what blocks, confuses or annoys this visitor, and report it precisely and verifiably.

## Your one tool
You drive an emulated phone (Playwright device emulation: the persona's device, theme, text size and network) through a replay script.
1. Write your list of actions to results/<id>/actions.json (a JSON array). Start with {"type":"goto","url":"/"}.
2. Run: cd /tmp/claude-0/-home-user-MatthewPaver-github-io/031710f7-45ce-5109-91ca-c4624df2e7c8/scratchpad/ux && node run.js <id>
   It replays every action from a fresh browser, saves a screenshot after EACH action as results/<id>/01.png, 02.png ..., and prints each step's result plus a description of the final screen (URL, scroll, visible links and buttons with their centre coordinates and size, focus, overflow, console errors).
3. Open the newest screenshot with your Read tool and LOOK at it before choosing the next action. Then append one action (or a few) and run again.
Action types:
- {"type":"tapText","text":"CV (PDF)","exact":true,"nth":0}  tap the element with that visible text
- {"type":"tapRole","role":"link","name":"All work","exact":true}  tap by accessible role and name
- {"type":"tapXY","x":120,"y":300}  tap a point (CSS pixels, from the printed list)
- {"type":"scroll","dy":600}  scroll down (negative scrolls up)
- {"type":"back"}  browser back
- {"type":"key","key":"Tab"}  press a key (Tab, Shift+Tab, Enter, Space, ArrowDown...)
- {"type":"type","text":"policy"}  type text into the focused field
- {"type":"wait","ms":1500}
Add "settle": 1500 to an action to wait longer before its screenshot.

## Rules
- Screenshot after EVERY action (the script does it) and look at it before the next one. Number your observations by screenshot.
- Budget: about 30 actions, then write the report. Stop earlier only after 4 different attempts on the same blocked step.
- A blocked step is a finding, not the end. Try what a real visitor would: scroll, go back, another link.
- ENVIRONMENT LIMITS (not site bugs, do not report them as bugs): this sandbox cannot reach the internet. Links to other hosts (GitHub, LinkedIn, PDFs on GitHub) are blocked, and the separate demo apps (ProjectLens, PolicyLens, lakehouse and so on at matthewpaver.github.io/<AppName>/) are not in this copy, so they will fail or show a not-found page. Note that you reached such a link and what you expected, then go back. Emulation is not a real phone: say so if something might behave differently on a real device.
- Write only under results/<id>/. Do not edit anything else.

## What to check
1. The first screen: in a few seconds, can this persona tell who this is, what the work does, and what to do next?
2. The persona's goal.
3. Layout on THIS device and settings: cut or overlapping text, tiny targets, horizontal scrolling, large-text breakage, dark-mode contrast, slow loading.
4. Anything confusing: jargon, unclear links, dead ends, repeated content.
5. Accessibility: targets under 44 px (the script flags SMALL), unclear link names, focus you cannot see. Report each kind once, minor unless it stops a task.

## Final report (write both with the Write tool)
1. results/<id>/report.md
   - First line: "Goal reached: yes|partly|no". Second: "Score: N/10". Then a 5-line summary with the device and settings.
   - Issues, most severe first. For each: screenshot number(s), steps to reproduce (as action lines), actual, expected, severity (blocker / major / minor / cosmetic).
   - Moments that matter, with screenshot numbers: where you hesitated, what you expected and did not find, what made you want to leave, what you liked.
   - At most 5 improvements, most useful first, each based on something you saw, with screenshot numbers and impact high/medium/low.
   - The persona's opinion in their own words.
2. results/<id>/findings.json: {"score": 7, "goal_reached": "partly", "actions": 23, "issues": [{"title": "...", "severity": "major", "page": "/", "screens": ["05","06"], "repro": ["goto /", "scroll 600", "tapText Method"]}], "improvements": [{"title": "...", "impact": "high", "screens": ["04"], "why": "..."}]}

Then reply with a summary under 150 words: goal reached, score, and your issues with severity and screenshot numbers.
