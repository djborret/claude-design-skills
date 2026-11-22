# Compatibility: iOS (the iPhone's system) and Safari 15 or later

**Single Safari 15 matrix for the three skills** (`web-motion`, `art-direction` and `page-review` link to it; don't copy it). A feature unsupported in Safari 15 is only a failure if the page depends on it; if it is an enhancement that is ignored harmlessly, it is an optional enhancement.

This skill's minimum (the same one `qa.mjs` uses, the QA (quality assurance) tool bundled in the plugin, with the browserslist query `iOS >= 15, Safari >= 15, Chrome >= 120, ChromeAndroid >= 120, Edge >= 120, Samsung >= 24, Firefox ESR`): iOS and Safari 15 or later. Data queried on 2026-11-06 in `@mdn/browser-compat-data` 6.1.5 (Mozilla's browser compatibility data, CC0 public domain license), offline. After installing the tools, the local copy lives in `${CLAUDE_PLUGIN_ROOT}/tools/node_modules`.

[V] = checked in that data · [P] = pending a test on a real iPhone with Safari 15.

| Feature | Safari / iOS since | Works in Safari 15? | What to do |
|---|---|---|---|
| `@starting-style` (initial state on insert) | 17.5 / 17.5 | **No** [V] | Class pattern from [recipes.md](recipes.md) (remove `hidden`, force a paint, add `.open`). Don't combine both methods on the same element: pick the class one |
| `transition-behavior: allow-discrete` (animating `display`) | 17.4 / 17.4 | **No** [V] | Same class pattern with `hidden` and `transitionend` |
| `linear()` easing (simulated springs in CSS) | 17.2 / 17.2 | **No** [V] | Use the brand's `cubic-bezier` curves. If `linear()` is ever approved, put it on a second line so Safari 15 keeps the first: `transition-timing-function: var(--motion-out); transition-timing-function: linear(...);` |
| View transitions `document.startViewTransition()` | 18 / 18 | **No** [V] | Detection: `if (document.startViewTransition) document.startViewTransition(change); else change();` (the change still happens, without animation) |
| Cross-document view transitions `@view-transition` | 18.2 / 18.2 | **No** [V] | Harmlessly ignored by older browsers; don't depend on it |
| Scroll-driven animation `animation-timeline` and `view()` | 26 / 26 | **No** [V] | `IntersectionObserver` (Safari 12.1) with a class. If you use it as an extra: `@supports (animation-timeline: view()) { ... }` |
| `clip-path: inset()` | 9.1 (unprefixed) / 9.3 | Yes [V] | Free to use |
| `element.animate()` (Web Animations API) | 13.1 / 13.4 | Yes [V] | Free to use. The `rangeStart`, `rangeEnd` and `timeline` options are new: don't use them |
| `IntersectionObserver` | 12.1 / 12.2 | Yes [V] | Free to use |
| `prefers-reduced-motion` | 10.1 / 10.3 | Yes [V] | Mandatory |
| Independent `translate` property | 14.1 / 14.5 | Yes [V] | Free to use, although `transform` is safer |
| `inset` (position shorthand) | 14.1 / 14.5 | Yes [V] | Free to use |
| `:has()` selector | 15.4 / 15.4 | **Not in 15.0–15.3** [V] | Don't use it to show or hide with animation; use a class |
| `<dialog>` | 15.4 / 15.4 | **Not in 15.0–15.3** [V] | `<div role="dialog" aria-modal="true">` with focus management |
| `setPointerCapture` (dragging) | 13 / 13 | Yes [V] | Free to use |
| `:focus-visible` | 15.4 / 15.4 | **Not in 15.0–15.3** [V] | Fallback: `:focus { outline: … }` and then `:focus:not(:focus-visible) { outline: none; }` (Safari 15.0 drops the second rule and keeps the ring) |
| `text-wrap: balance` / `pretty` | 17.5 / 17.5 · 26 / 26 | **No** [V] | **Optional enhancement, never a failure**: the title wraps normally in Safari 15 |
| `content-visibility` | 18 / 18 | **No** [V] | Optional enhancement; the baseline is to paginate or shorten the list |
| `scrollbar-color` | unsupported | **No** [V] | Optional enhancement, style only |
| `::selection` | 1.1 / unsupported on iOS | **Not on iOS** [V] | Optional enhancement |
| Unprefixed `line-clamp` | 18.2 / 18.2 (`-webkit-line-clamp` since 5 / 4.2) | **Prefixed only** [V] | `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;` |
| `accent-color` | 15.4 / 15.4 | **Not in 15.0–15.3** [V] | Optional enhancement |

**Pending [P]:** that the visual behavior (not just support) looks the same on a real iPhone with Safari 15. This skill's tests were done with a Chromium-engine browser via `ver.mjs`; for WebKit (Safari's engine) run `qa.mjs` (commands in section 5 of [SKILL.md](../SKILL.md)).

## How to check again

After installing the plugin's tools (section 5 of `SKILL.md`):

```bash
cd "${CLAUDE_PLUGIN_ROOT}/tools" && node -e "
const b=require('./node_modules/@mdn/browser-compat-data/data.json');
const n='css.at-rules.starting-style'.split('.').reduce((o,k)=>o[k],b);
console.log(n.__compat.support.safari, n.__compat.support.safari_ios)"
```
