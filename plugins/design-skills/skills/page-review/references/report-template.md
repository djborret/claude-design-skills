# Review · <file> · <YYYY-MM-DD HH:MM>

**Verdict:** Not assessed / Ready / Ready with adjustments / Not ready · S1 (blocker): n · S2 (major): n · S3 (minor): n · S4 (polish): n
**Method:** Look ☐ · Judgment ☐ · Break ☐ · Full QA (quality assurance) ☐ (mark ✅ only what ran; without Look and QA there is no "Ready") — if something didn't run, say what and why (for example "`qa.mjs` doesn't run: third-party site, passive review only").
**Target:** `<file path or URL>` · reviewed on <date> by Claude (draft until the user approves it).

Source codes: **Script** (`qa.mjs`, the automated QA), **Look** (`ver.mjs`), **Judgment** (Claude's review with `criteria.md` and `heuristics.md`), **Break** (worst case). Tags: [V] verified with evidence · [H] hypothesis · [P] pending.

## What to fix (highest to lowest severity)

| # | Sev. | Source | Where (`file:line` or route · device) | Problem | Fix | Evidence |
|---|---|---|---|---|---|---|
| 1 | S1 | Script·axe + Judgment | `#/home` · iPhone SE | 3.2:1 contrast on the main button | Darken `--primary` to … | `reports/qa/…/report.md` [V] |
| 2 | S2 | Break | customer card | A long email pushes the "•••" menu out of the row at 320 px | `min-width: 0` at `file.html:812` | `worst-case/ver-320x700/screenshots/03-….png` [V] |

A repeated finding goes in **only once**, with all its sources under "Source" and the highest severity.

## Decisions for the user

- <field or topic>: <option A or B>. I recommend <option> because <reason>.

## What's good

- <2 or 3 concrete strengths, with the element>

## Design score

| # | Heuristic | Score | Key finding |
|---|---|---|---|
| 1 | Visibility of system status | ? | |
| … | … | … | |
| **Total** | | **?/<applicable maximum>** | **<band>** |

Specificity: <2–3 sentences>. Cognitive load: <n> of 8 fail. Personas: <alerts per persona>.

## Coverage and what was not covered [P]

- Real screen reader (VoiceOver) [P]
- Physical iPhone and Android devices: emulation doesn't reproduce the virtual keyboard, notch or gestures [P]
- Real Firefox: <started / didn't start in this run>; if not, only compatibility analysis against Firefox ESR (Extended Support Release) [P]
- Server security headers: only with the page published [P]
- <what didn't run in this review and why>

## Independent confirmation

- Security review: <result> [V/H], or "independent confirmation pending [P]" if there are no subagents
- Verification: <result> [V/H], or pending [P]

## Attachments

- Script `qa.mjs`: `reports/qa/<file>-<date>/report.md`
- Look: `reports/ver-web/<name>-<date>/summary.md` (desktop) and `…-mobile-…/summary.md`
- Worst case: `reports/review/<file>-<date>/worst-case/` (copy `<name>-worst-case.html` with the switch and the `ver-<width>/` folders with their screenshots)
