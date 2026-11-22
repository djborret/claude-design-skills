# Division of labor: who checks what

> Adapted from the `web-interface-guidelines` rules (Vercel Web Interface Guidelines, version 434b7f9, MIT). Modified: translated, and reorganized as a split between `qa.mjs`, judgment and a person. See [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).

No-duplicates rule: **what `qa.mjs` measures on the initial screen and on the `#/…` routes it visits is not reviewed by hand.** The states it doesn't visit (open menu, accordion or dialog, error states) are. If `qa.mjs` can't run, do a minimal manual checklist and mark the rest [P] (pending). Judgment cites it from the QA (quality assurance) report and doesn't count it again. If the same problem shows up in two sources, it is **one finding** with all its sources in the "Source" column.

| Topic | Measured by `qa.mjs` | Checked by judgment (Claude) | Left to a person |
|---|---|---|---|
| Color contrast | axe (`color-contrast`) at rest | only states axe can't see: hover, focus, dark mode, text over image or gradient | — |
| Labels, alt text, roles, button vs. `div` | axe | whether the **text** of the alt or label is good and says what it does | — |
| Touch target size (WCAG (Web Content Accessibility Guidelines) success criterion 2.5.8) | axe (`target-size`): only the 24×24 minimum | 24 to 43 pixels by hand against the 44×44 house rule (S3) | — |
| Headings and a single `h1` | axe + `h1` count | whether headings describe each section well | — |
| "Skip to content" link | first Tab | — | — |
| Focus order, traps, visible focus, focus hidden by a sticky header | — | yes: Tab walkthrough and screenshots | — |
| Screen reader and `aria-live` announcements | — | check they exist in the code | real VoiceOver [P] |
| Narrow width and zoom | overflow at 640 px width (not zoom) | reflow at 320 px and text enlarged to 200 % with worst-case data | — |
| Reduced motion | animations that keep running (first 5 `#/…` routes; without routes, only the initial one) | whether the alternative keeps the meaning of the change | — |
| Horizontal overflow and responsive layout | 10 devices × routes, with demo data | with worst-case data (step 3) | physical iPhone and Android device [P] |
| Performance | Lighthouse (full run only) | causes in the code only if Lighthouse warns | — |
| Code security | eslint, patterns, retire.js | logic the patterns miss: a security-review subagent | — |
| JavaScript errors | yes, per device | — (`ver.mjs` only as an early warning) | — |
| Browser compatibility | yes | — | real Firefox [P] (note whether it started in this run) |
| Valid HTML (HyperText Markup Language) | html-validate | — | — |
| Fine typography, copy, forms, regional formatting, dark mode | — | **yes** (`criteria.md`) | — |
| Hierarchy, specificity, heuristics, cognitive load | — | **yes** (`heuristics.md`) | — |
| Extreme, empty, single and huge data | — | **yes** (`worst-case.md`) | — |
| Server security headers: CSP (Content Security Policy) and HSTS (HTTP Strict Transport Security) | — | — | HTTP (HyperText Transfer Protocol) header audit on the published page, with a dedicated skill if you have one [P] |

Lighthouse accessibility is reported only as a number: its findings are not counted separately from axe's.

## How to merge a repeated finding

1. Same element and same cause = same finding, even if each source words it differently.
2. It keeps the **highest severity** of its sources (equivalence table in [`SKILL.md`](../SKILL.md)).
3. "Source" lists every source joined by "+" (for example `Script·axe + Judgment`) and "Evidence" lists the path for each.
