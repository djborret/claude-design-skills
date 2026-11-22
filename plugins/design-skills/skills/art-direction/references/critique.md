# Design critique

> Adapted from `reference/critique.md`, lines 403 to 819 (Impeccable 4.8.0, Apache 2.0). Modified (2026): translated and condensed; without Impeccable's automatic detector or closing reviewer, which depend on its launcher; screenshots come from the `ver.mjs` tool bundled with the plugin; an example persona for older audiences is added.

Labels: [V] verified, [H] hypothesis, [P] pending.

Critique is done on real desktop and mobile screenshots, never from memory. If there are no screenshots, take them first (step 7 of the skill: `node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" <page>.html` and the same with `--mobile`).

## 1. Nielsen's heuristics (score 0 to 4)

| No. | Heuristic | What to check |
|---|---|---|
| 1 | Visibility of system status | Loading indicators, confirmation of actions, progress through steps, current location, inline validation |
| 2 | Match with the real world | The client's words and not the system's, natural order, familiar icons and metaphors |
| 3 | User control and freedom | Undo, cancel, go back, leave a flow without losing what was done |
| 4 | Consistency and standards | Same name and look for the same thing; web conventions |
| 5 | Error prevention | Constraints, sensible defaults, confirmation for destructive actions |
| 6 | Recognition rather than recall | Visible options, previous data in view, nothing to memorize between screens |
| 7 | Flexibility and efficiency | Shortcuts for experts without getting in the way of newcomers |
| 8 | Aesthetic and minimalist design | Every element competes for attention: whatever doesn't serve goes |
| 9 | Recognize, diagnose and recover from errors | Clear messages with the way out (see `ui-copy.md`) |
| 10 | Help and documentation | Help in context, searchable and concrete |

Scale per heuristic:

| Score | Criterion |
|---|---|
| 0 | Absent: the person guesses |
| 1 | Rarely met |
| 2 | Partial: there are important gaps |
| 3 | Good: minor gaps |
| 4 | Excellent: always met |

Total out of 40 (or a percentage if some heuristic doesn't apply): 36 to 40 (90 % or more) excellent; 28 to 35 (70 %) good; 20 to 27 (50 %) acceptable; 12 to 19 (30 %) poor; lower, critical.

## 2. Severity of each finding

Use the single S1 to S4 scale (blocker, major, minor, polish) of the `page-review` skill ("Common severity" section), by impact on the person; don't copy it here.

## 3. Personas (choose 2 or 3)

Walk through the main action as each persona and note concrete signals, not generic concerns.

- **Andrew, impatient expert**: skips instructions, looks for shortcuts and bulk actions, gives up if something is slow or condescending.
- **Rose, first time and confused**: doesn't know the terms, needs to know what comes next and where she is; gets lost with jargon or too many options.
- **Samuel, uses a screen reader or keyboard only**: needs visible focus, logical order, accessible names, contrast and nothing that depends on color alone.
- **Valerie, tests the limits**: types very long names, leaves fields empty, pastes odd text, double-clicks; for extreme data, if you have the `break-ui` skill installed, use it; otherwise, apply the cases in `robustness.md`.
- **Charles, on the phone and distracted**: one hand, slow connection, interruptions; needs large targets, little text and to resume where he left off.
- **Gloria, a 68-year-old retiree** (example persona for older audiences [H], hypothesis; adjust it to the audience the brief states): reads with glasses, distrusts clutter and anything that looks like advertising, wants to see the installment and whom to call; gets scared by red alerts without an explanation.

| Page type | Suggested personas |
|---|---|
| Landing page or sales demo | Rose, Charles, Gloria |
| Dashboard or admin | Andrew, Samuel |
| Form or multi-step process | Rose, Samuel, Charles |
| Loan simulator | Gloria, Charles, Valerie |

## 4. Report

1. Total score and a table of the 10 heuristics with one line of evidence each (screenshot path).
2. Specificity verdict: can the design be guessed from the category alone? (see `ai-tells.md`).
3. What works (2 or 3 points).
4. Prioritized findings from S1 to S4, each with the proposed fix.
5. Signals per persona.
6. Ask the user what to fix (with `AskUserQuestion`; if you can't ask, leave the list in the report); don't edit without their answer.
