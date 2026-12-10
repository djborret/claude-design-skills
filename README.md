# claude-design-skills

**Design skills for [Claude Code](https://code.claude.com) that make it work like a small design studio: art direction, restrained web motion, and a page review that checks its own work in a real browser.**

Adapted, integrated and translated into Spanish by **Dagoberto Borré**, PMP® ([how this was built](#how-this-was-built)).

English · [Español](README.es.md)

Most AI-generated pages look the same: purple gradients, a centered hero, three cards, a fade-in on everything. These skills give Claude a method instead of a style: brand first, few deliberate decisions, and evidence before saying "done".

| Skill | What it does |
|---|---|
| **`art-direction`** | Sets the brand first (yours, a client's or a white-label one), picks a surface mode, plans color, type and layout in two passes, builds on a quality floor, then looks at the result and removes the AI tells. |
| **`web-motion`** | Animations and transitions in plain HTML, CSS and JavaScript, no libraries. Every movement needs a purpose (feedback, location, state…), respects *reduce motion*, keeps content visible if JavaScript fails, and works on iPhone with Safari 15+. |
| **`page-review`** | One report, one severity scale: real-browser screenshots (desktop and mobile), design and copy heuristics, worst-case data, accessibility (WCAG AA), HTML validation, Lighthouse, CSS compatibility and keyboard checks. |

The three skills cross-reference each other and ship with two local tools:

- **`ver.mjs`**: opens the page in a real browser and saves screenshots (including the very first frame on load), a video and a summary.
- **`qa.mjs`**: automated QA with axe (accessibility), html-validate, ESLint, retire.js, Lighthouse and CSS compatibility for Safari 15, across Chromium, WebKit and Firefox.

Everything runs on your machine. Nothing is sent to external services.

<p align="center">
  <img src="docs/demo-desktop.png" alt="Motion recipes demo page on desktop: four cards with a button each" width="640">
  <img src="docs/demo-mobile.png" alt="The same demo page on a phone screen" width="200">
</p>
<p align="center"><sub>The <code>web-motion</code> demo (fictitious brand) as captured by <code>ver.mjs</code>: 0 console errors, 0 WCAG AA failures in <code>qa.mjs</code>.</sub></p>

## How this was built

I'm a project manager, not a developer. I built this by **directing AI agents** (Claude Code, Codex and Antigravity) and checking their work: I chose the sources, decided what to keep, cut and change, set the quality rules, and accepted nothing without screenshots and a QA report.

What that work produced:

- **Six open-source projects merged into three skills that work as one.** They cross-reference each other and share a single severity scale (S1 blocker → S4 polish), so design, motion and review speak the same language.
- **Animations rewritten in plain HTML, CSS and JavaScript.** The originals depended on React and animation libraries; the new recipes need none and work on iPhone with Safari 15+.
- **Corrections to the sources.** Nothing grows from zero, no `ease-in` on exit, no bounce, ambient motion off by default, and the "AI look" (generic fade-and-rise, purple gradients) flagged as a defect.
- **Rules of my own.** Never remove an animation without asking the user; never invent figures, awards or conditions the brief does not state; every delivery says what was verified and what was not.
- **Stress tests for real use.** Worst-case data with long international names, long job titles and large amounts in a configurable currency.
- **Verification built in.** The skills hand off to two local tools that capture the page in a real browser and run accessibility, HTML, JavaScript, Lighthouse and Safari-compatibility checks.
- **Two full languages.** Every skill, reference file and notice exists in English and in Spanish, as two installable plugins.

## Install

In Claude Code:

```text
/plugin marketplace add djborret/claude-design-skills
/plugin install design-skills@design-skills-marketplace
```

Prefer Spanish? Install `design-skills-es@design-skills-marketplace` instead: same skills, fully translated. Install only one of the two.

The tools need [Node.js](https://nodejs.org) 20 or later and a one-time setup, which the skills ask Claude to run the first time:

```bash
npm install --prefix "${CLAUDE_PLUGIN_ROOT}/tools"
npx --prefix "${CLAUDE_PLUGIN_ROOT}/tools" playwright-core install chromium firefox webkit
```

## Use

Just ask. The skills trigger on their own:

- *"Design a landing page for a dental clinic's savings plan."* → `art-direction`
- *"Add a subtle animation when the form is sent."* → `web-motion`
- *"Review this page before I send it to the client."* → `page-review`

Every delivery ends with what was verified (with screenshot and report paths), what was not, and what is pending. Pages are left as drafts for you to approve.

## Principles

1. **Brand before taste.** The client's brand and the brief win over the model's preferences.
2. **Fewer, deliberate decisions.** One memorable element per page, not ten effects.
3. **Content never depends on animation.** If a script fails, everything is still visible.
4. **Evidence, not claims.** Nothing is "done" without screenshots and a QA report.
5. **No invented facts.** No made-up figures, awards or conditions the brief does not state.

## Credits

These skills build on excellent open-source work by others, adapted under their licenses. Full license texts and the list of changes are in each skill's `THIRD-PARTY-NOTICES.md`:

- [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache 2.0)
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by Next Level Builder (MIT)
- [`frontend-design`](https://github.com/anthropics/claude-code) by Anthropic (Apache 2.0)
- Web Interface Guidelines by Vercel
- Animation and UI-stress skills by Emil Kowalski (MIT)
- Motion design skill by LottieFiles (MIT)

## License

[MIT](LICENSE). Third-party parts keep their own licenses, listed above.

Issues and contributions are welcome, especially new recipes and translations.
