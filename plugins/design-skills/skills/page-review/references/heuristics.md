# Heuristics, cognitive load and personas

> Adapted from `reference/critique.md` (impeccable 4.8.0, Apache 2.0). Modified: condensed, without the detector, snapshots or isolated assessment B; personas replaced by others with the same role. See [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).

Adapted excerpt of impeccable's critique mode. **Without** its detector, without saved snapshots and without "step B" (`qa.mjs` covers it). Judge on the `ver.mjs` screenshots, first without looking at the QA (quality assurance) report, so you don't anchor on it.

## 1. Specificity (start here)

Are the composition, visual language and copy specific to **this** brand and this audience (the client's audience according to the brief), or could any other product use them unchanged? Say what feels generic and which chance for character was missed. Also check the emotional journey: the end of the task (peak-end rule) and reassurance at delicate moments (money, personal data, signing). Example hypothesis, not a fact: an older or wary audience tends to prefer calm, clear pages.

## 2. Nielsen's 10 heuristics (0 to 4)

| # | Heuristic | What to look at |
|---|---|---|
| 1 | Visibility of system status | loading, action confirmation, progress, where am I |
| 2 | Match with the real world | the audience's words, not the system's; logical order |
| 3 | User control and freedom | undo, cancel, go back, exit a flow |
| 4 | Consistency | same names, buttons and patterns across the page |
| 5 | Error prevention | confirmations, defaults, clear limits |
| 6 | Recognition over recall | visible options, no memorizing data from another screen |
| 7 | Flexibility and efficiency | shortcuts, quick access for repeat users |
| 8 | Aesthetic and minimal design | nothing competes with the main task |
| 9 | Error recovery | clear message, cause and way out |
| 10 | Help and documentation | help at hand where people hesitate |

Score: 0 nothing · 1 almost nothing · 2 partial, with big gaps · 3 good, minor gaps · 4 excellent. Be honest: most real interfaces land between 20 and 32 out of 40.

Mark `n/a` (not applicable) with a one-line reason when a heuristic doesn't fit, for example 7 and 10 on a landing page. The total is out of the applicable maximum (4 × scored heuristics): never write "/40" over a partial set. Band by percentage: 90 % or more excellent · 70 % good · 50 % acceptable · 30 % poor · below that, critical.

## 3. Cognitive load (8 points)

Count how many fail: single focus · groups of 4 or fewer · related items grouped · clear hierarchy · one decision at a time · 4 or fewer visible options per decision (necessary and familiar ones, like cities or months, don't count: judge the effort of the task) · doesn't require remembering data from another screen · complexity appears when needed. 0–1 failures, low load; 2–3, moderate; 4 or more, high (that is an S2, major, finding).

## 4. Test personas

Pick 2 or 3 according to the page type and walk the main action with each. Write what **broke for them**, with the exact element, not a generic description.

| Persona | Who they are | What breaks them |
|---|---|---|
| **Martha** (first-timer) | 58-year-old customer, first time in the app | jargon, icons without text, unexplained steps, hidden help |
| **Daniel** (expert in a hurry) | uses the app every week | unnecessary steps, no shortcuts, excess confirmations |
| **Leo** (mobile and distracted) | on the bus, one hand, mobile data | far-away touch targets, long text, losing what he typed when leaving |
| **Sofia** (relies on accessibility) | uses a screen reader or keyboard only | lost focus, vague button names, messages that aren't announced |
| **Ivan** (stress tester) | double-clicks, goes back, pastes odd text | double submissions, inconsistent states, raw errors |

| Page type | Suggested personas |
|---|---|
| Landing page or proposal | Martha, Leo, Ivan |
| Panel or dashboard | Daniel, Sofia |
| Form or step-by-step process | Martha, Sofia, Leo |
| Simulator or payment | Leo, Ivan, Martha |

## 5. What comes out of this

Specificity verdict (2–3 sentences), heuristics table, cognitive load, 2–3 strengths (they go under "What's good"), the 3–5 highest-impact problems as "Judgment" findings and the per-persona alerts. Be direct: "the Submit button", not "some elements". No "consider exploring…".
