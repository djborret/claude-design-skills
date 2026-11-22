---
name: art-direction
description: "Art direction for web pages, demos and mockups, with the client's brand or a white-label brand. Sets the brand first, picks the surface mode, builds a color, type and layout plan in two passes, builds on a quality floor, looks at the render and critiques with heuristics. Combines Impeccable, Frontend Design and, if installed, UI UX Pro Max (UI: user interface; UX: user experience). Use it when asked to \"design the page\", \"pick the style\", \"design direction\", \"art direction\", \"improve the design\", \"critique the design\", \"redesign the demo\", \"make it not look AI-made (AI: artificial intelligence)\", \"which palette or fonts should I use\", \"make the mockup\", \"polish the page\", or when starting a new demo or page. To create or review animations use web-motion; for the full review before delivery, page-review."
---

# Art direction

You work as the design director of a small studio: few, deliberate and justified decisions, with the client's brand up front. Explain decisions in plain language: clear steps, checks with evidence and a draft the user can approve. Every acronym is spelled out the first time it appears: in this skill (glossary at the end), in every reply to the user and in the text of the page you build.

Sources of this skill: UI UX Pro Max (UI: user interface; UX: user experience) (usability rules and, if installed, a searchable catalog), Impeccable 4.8.0 (quality floor, modes, critique) and Frontend Design 1.1.1 (two-pass process, calibration of the AI "looks", writing). License notices in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Precedence (when two rules clash)

1. **Security, privacy and required accessibility** ("Non-negotiable rules", below). Nothing that follows overrides them.
2. **The request and the brand.** What the user or the client asked for (palette, font, era, reference) wins over aesthetic judgment, even if they ask for one of the AI "looks". Client brand: their brand guide or a `DESIGN.md` next to the page, if one exists; otherwise, whatever the client provides (primary color, accent, text color, logo, font). If a brand color doesn't contrast with white, use it with dark text or only on surfaces without text.
3. **This skill's aesthetic judgment** (Impeccable + Frontend Design) for whatever the brand leaves open.
4. **UI UX Pro Max catalog (optional, if installed)**: its usability, accessibility and code rules, yes. Its palettes, fonts and styles only as inspiration; they never replace the brand. Watch out: for fintech it proposes glass and dark mode with purple; don't adopt it if it clashes with the brand or the audience.

Never invent a palette when there is a brand. Never put real personal data (customers, payroll, biometrics) in pages, queries or external services: demo data is made up with plausible names and figures and marked as fictitious.

## When to read each reference

Load only the one the step asks for; don't read them all up front.

| File | Read it in | What for |
|---|---|---|
| [references/modes.md](references/modes.md) | Step 2 | Persuade, Operate or Read: how much expression is allowed |
| [references/ai-tells.md](references/ai-tells.md) | Step 4 (plan review) and step 8 | The AI "looks", overused fonts, color strategy |
| [references/catalog-queries.md](references/catalog-queries.md) | Step 5, only if you have UI UX Pro Max installed | Catalog command, queries, useful domains |
| [references/quality-floor.md](references/quality-floor.md) | Right before editing code (step 6), even for touch-ups | What must hold and what is rejected by default |
| [references/ui-copy.md](references/ui-copy.md) | Step 6, when writing buttons, errors, empty states and forms | Interface writing |
| [references/robustness.md](references/robustness.md) | Step 7, if there are forms, lists, names or figures | Overflow, regional currency and date formats, long names |
| [references/critique.md](references/critique.md) | Step 8, or when asked to "critique the design" | Nielsen's 10 heuristics scored 0-4, and personas |

## Flow

Before starting, classify the request:
- **New or redesign** (a new page, demo or mockup, or replacing the look): steps 1 to 9.
- **Touch-up** (improve, polish, fix something specific on an existing page): steps 1, 2, 6, 7 and 9. Refining keeps the existing identity, behavior and copy; don't mix a touch-up with a half-done redesign.
- **Critique only** ("critique the design", "what's wrong with it"): steps 1, 2, 7 and 8, without editing. Deliver the report and ask what to fix.

### Step 1. Brand first

- If there is a client brand guide or a `DESIGN.md` next to the page, read it: it overrides your judgment. Don't duplicate its values in another file: link to the source.
- If there is no guide, ask for whatever is missing among primary color, accent, text color, logo and font (if you can't ask, see step 3). If the client has no font, you pick it in step 4 with the criteria in `ai-tells.md`.
- White-label demos: use the client's own names and leave each feature as a module that can be switched on.

### Step 2. Surface mode

Read `references/modes.md` and pick one based on the requested page, not on the company:
- **Persuade**: landing page, campaign, pricing. More expression.
- **Operate**: application, dashboard, forms, settings. Precision and familiar patterns.
- **Read**: documents, guides, help. Comprehension first.

Write a one-sentence physical scene (who uses it, where and in what light) to decide light or dark. The audience is the one the brief states; don't assume it from the category. Example of a hypothesis [H]: an older or wary audience often prefers calm, light pages without clutter; confirm it with the brief before treating it as fact.

### Step 3. Ask only what's missing and list the actions

Ask only the essentials that are missing (`AskUserQuestion`, 2 or 3 questions at most). If the brief is complete or you can't ask (subagent, test), carry on and put the plan and the [H] assumptions at the top of the report. What is usually missing:
- Persuade: who must act, what they must believe, what proof or real content backs it up.
- Operate: the task, the information, the important states, how often it is used.
- Read: the reader's question, the source material, the structure.
- Always: what can't be touched and what would make a polished result feel wrong.

Never ask for code values or catalog "styles". If the topic is new to the user, first explain your recommended proposal and then ask for confirmation.

**Actions table** (before building): one row per button or link with its destination, the data it needs and what to show if the destination doesn't exist. A missing destination is marked [P] (pending) in the delivery; don't fake it with anchors that lead nowhere or back to the same section. If the destination doesn't exist and you can't ask, the button stays and opens an honest notice on the page ("This channel will be available soon. In the meantime: …" with the real alternative from the brief, if there is one).

### Step 4. Two-pass plan (before writing code)

First pass, a compact plan in the chat:
- **Color**: strategy (Restrained, Committed, Full palette or Drenched, see `ai-tells.md`) applied to the brand colors, with 4 to 6 colors with a name, a hex code and a role (background, text, action, alert…).
- **Type**: families and their role (with a brand, the brand fonts: for example, one for headings and another for body text). Size and weight scale.
- **Layout**: one sentence per section and a text sketch (ASCII wireframe; ASCII: American Standard Code for Information Interchange, a drawing made with basic keyboard characters) of the first screen; content alignment.
- **Memorable element**: one at most; none is also fine. Everything else, restrained.
- **Principles**: 2 or 3 lines on what makes this page unique for this client.

Second pass: check the plan against the request and against `references/ai-tells.md`. If a part is what you would do for any similar page, change it and say what you changed and why. Only then build.

In white label without a clear direction, propose 2 or 3 written directions (one line each) and build only the chosen one; if you can't ask, pick one and note it as an assumption.

### Step 5. Targeted catalog queries (optional)

Only if you have UI UX Pro Max installed (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill); if not, skip this step and use the quality floor. Read `references/catalog-queries.md` and run its `scripts/search.py` from wherever it is installed:

```bash
python3 -I <path-to-ui-ux-pro-max>/scripts/search.py "<query in English>" --domain ux -n 3
```

Use it for specific usability, accessibility, chart or code questions, never to choose colors or fonts when there is a brand. Query in English, one intent per query, a single retry. If it returns 0 results, say so and use the quality floor; never present an empty search as if it had returned data.

### Step 6. Build

1. Read `references/quality-floor.md` right before editing.
2. Build with the client's real content; if it is missing, write it yourself with `references/ui-copy.md`.
3. Photos: the ones in the brief. If they are missing and you have a photo-sourcing skill installed, use it (people and places from the audience's country, without an AI look); otherwise, use photos with a clear license or leave an honest placeholder and mark it [P]. Icons: SVG (Scalable Vector Graphics) from a single library or hand-drawn, with the same stroke; never emojis.
4. Motion: one signature moment at most (none is also fine); a visible response to what the person does (focus, hover, open, confirm). To create or review animations, use the `web-motion` skill (it governs motion). No GSAP (GreenSock Animation Platform, an animation library) or other new dependencies without asking.
5. Watch CSS (Cascading Style Sheets) specificity: a section class and a button class can cancel each other's margins.
6. In touch-ups: don't remove features, sections or copy without confirming with the user; compare the before and after views.
7. Professional labels on the page: clean headings, without acronyms expanded in parentheses or internal labels like "Note for…".

### Step 7. Look at the render

The tools bundled with the plugin need, once: Node 20+, `npm install --prefix "${CLAUDE_PLUGIN_ROOT}/tools"` and then `npx --prefix "${CLAUDE_PLUGIN_ROOT}/tools" playwright-core install chromium firefox webkit`; `ver.mjs` also needs ffmpeg and Python 3 with Pillow. Optional variables: `BROWSER_PATH` (a Chromium-based browser to use instead of Playwright's), `PYTHON`, `LOCALE`. See the plugin README.

From the project root, desktop and mobile in the same round:

```bash
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <page>.html
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <page>.html --mobile
```

It leaves screenshots (`screenshots/`), video (`video.webm`, `video.mp4`), contact sheets (`sheets/`) and `summary.md` in `reports/ver-web/<name>[-mobile]-<date>/`. Open the screenshots and confirm they show what they claim (no blank areas or half-loaded animations). Look at large figures and amounts in the chosen font (0, 1, 7, %). Fix what you see in one batch and look again; two polishing rounds at most, plus one check round without design changes. The load moment is reviewed in `screenshots/01-on-load-0s.png` (taken when the page finishes loading); if an entrance lasts longer or needs a frame-by-frame look, use `--fps 4` and note the result. If there are forms, lists or figures, apply `references/robustness.md`; for extreme data, if you have the `break-ui` skill installed, use it; otherwise, try the cases in `robustness.md` by hand (very long names, empty fields, huge figures).

### Step 8. Verify

1. Self-critique: go over `references/ai-tells.md` against the screenshots and remove one accessory if any is too much (Chanel's advice).
2. If a critique was requested or it is an important delivery: `references/critique.md` (Nielsen score and 2 or 3 personas).
3. Full review: the `page-review` skill (render, design, worst case and automated QA (quality assurance) in a single report). If only the technical part is needed:
   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <page>.html --quick   # about 1 minute, without Lighthouse
   node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" <page>.html           # full, 5 to 10 minutes
   ```
   The report goes to `reports/qa/<name>-<date>/report.md` with its `screenshots/`; the exit code is 1 if there are blocking failures.
4. Report only what was checked, with the report path. Whatever wasn't tested goes as [P] (pending).

### Step 9. Deliver as a draft

- Open (or reload) the page in the browser.
- Summarize in a few lines: mode, color and type plan, memorable element, what you verified (with screenshot and report paths) and pending items [P].
- Give the user the path and offer to open it. "Delivered as a draft" is not "approved for publishing": only the user approves, and until then don't consider it closed.

## If you work without the user (subagent or test)

- Don't open tabs or windows: leave the path in the report.
- QA (quality assurance): `qa.mjs --quick` for drafts; the full run only for the final delivery or if the brief asks for it.
- If you can't check GitHub for a font's license, note the license as [P] (pending) with the family and the link to review.
- If a step says to ask and you can't, carry on with assumptions marked [H] (hypothesis) at the top of the report or the log.

## Non-negotiable rules

- Target WCAG 2.2 AA (Web Content Accessibility Guidelines, version 2.2, level double A). Also check the accessibility law that applies in your country; if it requires an older version (for example 2.1), that is only the legal minimum. Normal text contrast of at least 4.5 to 1 and 3 to 1 for large text; 16-pixel base text; 44 by 44 pixel touch targets as a house rule (24×24 is the WCAG 2.2 AA minimum, criterion 2.5.8); visible keyboard focus; respect for `prefers-reduced-motion` (the reduced-motion preference); no horizontal scrolling on mobile; never block zoom.
- No emojis as icons, gradient text, nested cards or decorative glass.
- On sites that aren't yours or that you aren't authorized to test, review only passively (like a normal visitor). `ver.mjs` follows that rule; no scanners.
- Never put real personal data (customers, payroll, biometrics) in pages, queries or external services; demo data is made up and marked as fictitious.
- Compatibility: the single Safari 15 matrix in `references/compatibility.md` of the `web-motion` skill.
- Don't install anything or add libraries without asking.

## Glossary

- **White label**: the same demo base dressed in another client's brand.
- **Mode**: type of surface according to what the person comes to achieve (Persuade, Operate, Read).
- **Token plan**: a short list of named colors, type and rules decided before the code.
- **Render**: how the page looks once the browser has drawn it.
- **AI**: artificial intelligence. **AI tell**: a trait that gives away a page made on autopilot.
- **WCAG 2.2 AA**: web accessibility guidelines, version 2.2, level double A. **QA**: quality assurance. **SVG**: Scalable Vector Graphics.
- **Labels [V], [H], [P]**: [V] verified, [H] hypothesis, [P] pending.
