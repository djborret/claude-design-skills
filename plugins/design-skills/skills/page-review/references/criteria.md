# Design and copy criteria

> Adapted from the `web-interface-guidelines` rules (Vercel Web Interface Guidelines, version 434b7f9, MIT) and from `reference/audit.md` and `reference/harden.md` (impeccable 4.8.0, Apache 2.0). Modified: condensed, without the rules that `qa.mjs` measures or the React and Next ones, with configurable regional formatting. See [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).

Rules from Vercel's Web Interface Guidelines (pinned copy, version 434b7f9) and from impeccable's audit and harden modes, **already adapted**. Only the ones that `qa.mjs` does **not** measure are here (see [`division-of-labor.md`](division-of-labor.md)). Do not download rules from the internet.

Review against the `ver.mjs` screenshots and the code. In large files, grep per rule (for example `grep -n "transition: all\|outline: none\|\.\.\.\"" file.html`). Every finding carries `file:line`.

## 1. Keyboard and focus

- Walk the page with Tab from start to end: the order follows reading order, there are no traps (you can always leave a menu or a modal) and Escape closes whatever opens.
- Everything interactive has a visible focus: a `:focus` fallback and `:focus-visible` (support and fallback in the matrix at `web-motion/references/compatibility.md`). Never `outline: none` without a visible replacement.
- Fixed headers, footers or layers **do not cover** the focused element (`scroll-margin-top` on anchor targets).
- Composite controls group focus with `:focus-within`.
- Focus when opening and closing menus, dropdowns, modals, toasts and accordions: per the single "Focus by component type" table in `web-motion/references/recipes.md`. A failure is whatever departs from that table, not what it allows.
- What looks clickable is clickable; its hover, active and focus states are more distinct than the resting one.

## 2. Forms

- Fields with `autocomplete`, a meaningful `name`, the right `type` (`email`, `tel`, `number`) and `inputmode`.
- Pasting is never blocked (`onpaste` with `preventDefault`).
- No spellcheck on emails, codes and usernames (`spellcheck="false"`).
- On mobile, field text is at least 16 px (otherwise iOS, the iPhone's system, zooms in).
- Checkboxes and radio buttons: label and control share the same touch area.
- The submit button stays enabled until the request starts; during it, a loading indicator and the same label.
- Errors next to the field, with the fix ("Enter the number without dots"), and focus moves to the first error on submit. What the person typed is kept.
- Warn before leaving if there are unsaved changes.
- Destructive actions: confirmation or an undo window, never immediate.

## 3. States `qa.mjs` doesn't see

`qa.mjs` only walks the initial screen and the `#/…` routes, with demo data; it does not open menus, accordions or dialogs. Check by hand (including their contrast and names):

- **Loading**: skeletons resemble the final result and do not shift content when they finish.
- **Error**: there is a useful message and a retry button; never a raw technical error (`TypeError…`, "404 Not Found").
- **Empty**: it exists and says what to do; it doesn't leave the screen broken.
- **No permission**: disabled actions look disabled and explain why.
- Asynchronous messages (toasts, validation) with `aria-live="polite"`.

## 4. Motion

- Animate `transform` and `opacity`; never `transition: all` (list the properties). Accordion: the single exception in step 4 of the `web-motion` skill; what it allows is not a failure.
- Animations can be interrupted and the `transform-origin` is correct.
- Automatic motion longer than 5 seconds next to other content: there is a way to pause it.
- With "reduce motion", the alternative **keeps the meaning** of the change (not a global `0.01ms` switch-off that erases feedback). If it still animates, `qa.mjs` says so; you judge whether the replacement makes sense.
- `will-change` only on known expensive animations, never at rest.

## 5. Typography and copy

- Consistent capitalization in titles and buttons, following the language's convention (in Spanish, sentence case only: "Solicitar crédito", not "Solicitar Crédito").
- **Form of address**: single rule in `art-direction/references/ui-copy.md`. A failure is whatever breaks it.
- Proper quotes (“ ” or « »); ellipsis `…`, not `...`; loading states end in `…` ("Loading…").
- Non-breaking space between a figure and its unit (`10&nbsp;MB`, megabytes) and inside brand names.
- Number columns with `font-variant-numeric: tabular-nums`.
- Titles with `text-wrap: balance` or `pretty`: optional enhancement, never a failure (matrix in `web-motion/references/compatibility.md`).
- Active voice; specific buttons ("Save changes", not "Continue"); quantities as digits ("8 installments").
- Brand names and codes with `translate="no"` so automatic translation doesn't damage them.

## 6. Regional formatting

- Regional formatting (`lang`, `Intl.NumberFormat`, `Intl.DateTimeFormat`) adapts to the audience's country. Dates, times, amounts and percentages: single regional-format rule in `art-direction/references/robustness.md`, with its exceptions (civil date with no time, format fixed by the brand). A failure is whatever departs from it.
- Never truncate figures, amounts or dates.

## 7. Images, themes and layout

- `<img>` with `width` and `height` (or `aspect-ratio`); below-the-fold ones with `loading="lazy"`; the main one with `fetchpriority="high"`.
- Colors in variables (tokens), not repeated by hand throughout the file.
- If there is dark mode: `color-scheme: dark` on `<html>`, `<meta name="theme-color">` matching the background, `<select>` with explicit background and text colors, logos visible on dark backgrounds.
- Full-bleed layouts with `env(safe-area-inset-*)` for the iPhone notch.
- Modals and panels with `overscroll-behavior: contain`; `touch-action: manipulation` on touch controls.
- Gestures (swipe, drag, pinch) with a tap and keyboard alternative. Drag surfaces with `touch-action` and state that clears if the gesture is cancelled.
- Layout with flex or grid, not by measuring with JavaScript; no reading of measurements (`getBoundingClientRect`, `offsetHeight`) inside drawing loops.
- Lists over 50 items: paginate (`content-visibility: auto` only as an optional enhancement, see the matrix).
- Critical fonts with `preload` and `font-display: swap`; `preconnect` to font or library domains.

## 8. Navigation and state

- The URL reflects state (tabs, filters, open panels) and Back restores it.
- To navigate, `<a>`; for actions, `<button>`. Never a clickable `div` for navigation.

## Not applicable to single-file HTML (HyperText Markup Language) demos

React and Next rules (hydration, `nuqs`, `priority`, `suppressHydrationWarning`) do not apply: skip them.
