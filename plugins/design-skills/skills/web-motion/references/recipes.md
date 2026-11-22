# Recipes in HTML (HyperText Markup Language), CSS and JavaScript without libraries

> Adapted from `RECIPES.md` (`animate`, by Emil Kowalski, MIT license). Modified: condensed and rewritten in HTML, CSS (Cascading Style Sheets) and JavaScript without libraries.

The React and Base UI (component library) dependencies were removed: you set the origin in CSS and the entry is done with a class added by JavaScript, which works on iOS (the iPhone's system) and Safari 15 or later. The easings are the `--motion-*` variables from [SKILL.md](../SKILL.md).

The recipes marked **[tested]** are in [examples/demo.html](../examples/demo.html) (tested on 2026-11-06 with `ver.mjs` in a Chromium-engine browser and `qa.mjs` in Chromium and WebKit). Every duration comes from the `--motion-*` variables; the remaining fixed milliseconds are in the exceptions table of `SKILL.md`.

---

## Base pattern: enter and exit with a class (works in Safari 15)

`@starting-style` doesn't work in Safari 15 (see [compatibility.md](compatibility.md)). This pattern does the same in every browser:

```js
function clearClose(el) {       // each cycle removes the previous close's listener and fallback
  clearTimeout(el.closeTimer);
  if (el.onEnd) el.removeEventListener('transitionend', el.onEnd);
  el.onEnd = null;
}

function open(el) {
  clearClose(el);
  el.hidden = false;
  el.offsetWidth;               // forces the browser to paint the initial state
  el.classList.add('open');     // the transition runs from the initial state to .open
}

function close(el) {
  el.classList.remove('open');
  clearClose(el);
  const done = () => { clearClose(el); if (!el.classList.contains('open')) el.hidden = true; };
  // Only the element's own fade counts: ignore children and other properties (color, transform)
  el.onEnd = (e) => { if (e.target === el && e.propertyName === 'opacity') done(); };
  el.addEventListener('transitionend', el.onEnd);
  el.closeTimer = setTimeout(done, 400); // fallback if transitionend never arrives; longer than any close
}
```

If the close is defined by another property (for example `transform` on a drawer), change `'opacity'` to that one. If it closes halfway through opening, the transition resumes from where it is (which is why `@keyframes` are not used here).

---

## Focus by component type (single rule for the three skills)

`page-review` and `art-direction` point here; don't copy it.

| Component | On open | Inside | On close |
|---|---|---|---|
| Simple dropdown (button with `aria-expanded` that shows a list of buttons or links; the menu in `examples/demo.html`) | Focus **stays** on the button | Tab walks the options | On choosing, with Escape or on clicking outside, focus returns to the button |
| Action menu (`role="menu"` with `role="menuitem"`) | Focus **moves into** the first option | Up and down arrows; Tab leaves and closes | Escape or choosing: focus returns to the button |
| Modal window, drawer or bottom sheet | Focus **moves into** the first control (or the safe button, like "No") | Tab doesn't leave the window | Escape closes; focus returns to the button that opened it |
| Inline confirmation (the demo's cancel) | Focus moves into the safe button ("No") | Normal Tab | "No" or Escape: focus returns to the original button |
| Toast (`role="status"`) | Doesn't steal focus | If it has a button ("Undo"), it is reachable with Tab | Escape closes it if it has a button |
| Accordion | Focus stays on the header button (`aria-expanded`) | — | — |

---

## Pressing a button [tested]

```css
.button { transition: transform var(--motion-fast) var(--motion-out); }
.button:active { transform: scale(0.97); }
```

`scale()` also scales the text and icons: that's why it feels like a physical press. `:active` works the same on touch; hover is handled separately.

---

## Dropdown menu or small popover [tested]

It grows from the button that opens it, not out of thin air.

```css
.menu {
  transform-origin: top left;   /* the corner attached to the button; change it if the menu opens upward or to the right */
  opacity: 0;
  transform: scale(0.95);
  transition: opacity var(--motion-standard) var(--motion-out), transform var(--motion-standard) var(--motion-out);
}
.menu.open { opacity: 1; transform: none; }
```

Open and close it with `open()` and `close()`, with `aria-expanded` on the button. Focus: by its type ("Focus by component type" table).

---

## Tooltip

Same as the menu, faster (`--motion-fast`) and with `scale(0.97)`. A detail almost nobody does: when one is already open, neighboring ones appear with no delay or animation.

```css
.tip { transform-origin: bottom center; transition: transform var(--motion-fast) var(--motion-out), opacity var(--motion-fast) var(--motion-out); }
.tip.instant { transition-duration: 0ms; }
```

---

## Modal window

The only window that stays centered. The backdrop fades at the same time so they read as a single surface.

```css
.modal { transform-origin: center; opacity: 0; transform: scale(0.96);
  transition: opacity var(--motion-standard) var(--motion-out), transform var(--motion-standard) var(--motion-out); }
.modal.open { opacity: 1; transform: none; }
.backdrop { opacity: 0; transition: opacity var(--motion-standard) var(--motion-out); }
.backdrop.open { opacity: 1; }
```

`<dialog>` doesn't exist in all of Safari 15 (see [compatibility.md](compatibility.md)): in that case use a `<div role="dialog" aria-modal="true">`. Focus: "Focus by component type" table.

---

## Drawer or bottom sheet

```css
.drawer { transform: translateY(100%); transition: transform calc(var(--motion-standard) * 2) var(--motion-drawer); } /* exception: drawer up to 500 ms */
.drawer.open { transform: translateY(0); }
```

Focus: as in the modal window ("Focus by component type" table). If it can also be dragged, see "Drag to dismiss" in [advanced-techniques.md](advanced-techniques.md).

---

## Toast [tested]

Transition, not `@keyframes`: if two toasts arrive in a row, the second doesn't restart the first. It enters from the bottom and leaves through the bottom, faster.

```css
.toast { opacity: 0; transform: translateY(100%);
  transition: opacity calc(var(--motion-standard) * 0.7) var(--motion-out),
              transform calc(var(--motion-standard) * 0.7) var(--motion-out); }        /* exit: 70 % */
.toast.open { opacity: 1; transform: none; transition-duration: var(--motion-standard); } /* entry */
```

Pause the dismiss timer if the tab is hidden (`document.hidden`) or the pointer is over it. Focus: "Focus by component type" table.

---

## Accordion

When it is animated: the accordion exception in step 4 of `SKILL.md`. If it applies, the height is measured with JavaScript because Safari 15 doesn't animate to `auto`.

```css
.content { overflow: hidden; transition: height var(--motion-standard) var(--motion-out), opacity var(--motion-standard) var(--motion-out); }
.content.closing { transition-duration: calc(var(--motion-standard) * 0.7); } /* the exit lasts 70 % */
```
```js
content.classList.toggle('closing', !isOpen);
content.style.height = isOpen ? content.scrollHeight + 'px' : '0px';
```

Focus: "Focus by component type" table; closed content gets `hidden` when it finishes so it leaves the Tab order.

---

## Staggered list (only if it appears as a list)

For a list the person sees now and then, never for every section of a page or for marketing copy (rule 4 of `SKILL.md`: that copy never starts hidden).

```css
.js-motion .item { opacity: 0; transform: translateY(8px); }
.js-motion .list.visible .item { opacity: 1; transform: none;
  transition: opacity var(--motion-standard) var(--motion-out), transform var(--motion-standard) var(--motion-out); }
.list.visible .item:nth-child(2) { transition-delay: 50ms; }
.list.visible .item:nth-child(3) { transition-delay: 100ms; }
.list.visible .item:nth-child(4) { transition-delay: 150ms; }
```

Total under 500 milliseconds. The stagger never blocks clicks while it runs. Put `.js-motion` on `<html>` at the **end** of initialization: if the script fails earlier, nothing stays hidden.

---

## Cancel with confirmation and a press-and-hold shortcut [tested]

For actions that can't be undone (cancelling an application). **The main path is a normal confirmation:** click, tap or Enter open "Cancel the application?" with "Yes, cancel" and "No" (focus moves into "No"; Escape or "No" close it and focus returns to the button). Press and hold is only a pointer shortcut; never require holding a key (WCAG, Web Content Accessibility Guidelines: success criteria 2.1.1 keyboard and 2.5.2 pointer cancellation).

```css
.confirm { position: relative; overflow: hidden; transition: transform var(--motion-fast) var(--motion-out); }
.confirm .fill { position: absolute; inset: 0; background: var(--color-danger);
  clip-path: inset(0 100% 0 0); transition: clip-path var(--motion-standard) var(--motion-out); }   /* release */
.confirm.pressed .fill { clip-path: inset(0 0 0 0); transition: clip-path 2s linear; }             /* press */
.confirm.ready .fill { clip-path: inset(0 0 0 0); }
.confirm.pressed { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) {
  /* includes .pressed .fill: with lower specificity, the 2 s transition would stay alive */
  .confirm, .confirm .fill, .confirm.pressed .fill { transition: none; }
  .confirm.pressed { transform: none; }                          /* without the 0.97 scale */
  .confirm.pressed .fill { clip-path: inset(0 100% 0 0); }       /* no bar: progress as text ("Hold… 2 s") */
}
```

- Confirm with **its own 2 s timer** from `pointerdown`, not with `transitionend` (under reduced motion the transition doesn't exist and the event never arrives). When it fires, add `.ready` and write "Release to cancel".
- The action runs on `pointerup` only if it is `.ready` and the release point is inside the button (`getBoundingClientRect`). Store `e.pointerId` and ignore other pointers.
- Cancel on `pointerleave`, on `pointercancel` and on the **first `pointermove` outside the rectangle** (on touch the browser captures the finger and doesn't fire `pointerleave`). Re-entering doesn't reactivate: a new `pointerdown` is needed. Each `pointerdown` clears the previous gesture's timers.
- If the page has an automatic demonstration, it must use its own state (never `press()` with a fake pointer) and must stop and cancel all its timers on the first real `pointerdown`, key or focus (as in `examples/demo.html`).
- `linear` is correct: it is a progress bar. The danger color must reach 4.5 to 1 against white (the demo's red `#B42318` gives 6.57 to 1; `#E0564A` doesn't work: 3.75 to 1).

---

## Tab indicator with perfect color

Duplicate the tab list, give the copy the "active" style and clip it so only the active tab shows; animate the clip. The copy carries `aria-hidden="true"` and `inert`: screen readers don't read it and it isn't in the Tab order. Focus moves with the arrows in the original list.

```css
.tabs-copy { clip-path: inset(0 60% 0 20%); transition: clip-path var(--motion-standard) var(--motion-in-out); }
```

Text and background change together because it is a single element being revealed.

---

## Reveal an image on scroll (once, marketing only)

At most one intentional reveal per screen. Never on screens used daily. Images only: text follows rule 4 of `SKILL.md`.

```css
.js-motion .reveal { clip-path: inset(0 0 100% 0); transition: clip-path var(--motion-focal) var(--motion-in-out); }
.js-motion .reveal.visible { clip-path: inset(0 0 0 0); }
```
```js
try {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -100px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} catch (err) {
  document.documentElement.classList.remove('js-motion'); // recovery path: if the observer fails, everything is visible
}
```

The `.js-motion` class goes on `<html>` and the script adds it at the end of its initialization (rule 4 of `SKILL.md`). For an image visible on load (without scrolling), don't use the observer: add `.visible` on the next frame, `requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')))`, so the transition starts.

`unobserve` = it fires once. Re-animating every time it scrolls past is an interface fighting with the reader.

---

## Masking a crossfade that doesn't line up

When two states look superimposed and no easing tweak fixes it, blur the seam (under 20 pixels; blur is expensive in Safari).

```css
.content { transition: filter var(--motion-standard) ease, opacity var(--motion-standard) ease; }
.content.changing { filter: blur(2px); opacity: 0.7; }
```

---

## From JavaScript, without a library

`element.animate()` (the browser's Web Animations API; support in [compatibility.md](compatibility.md)) gives CSS performance with control from code:

```js
// Converts '550ms' or '0.55s' to milliseconds; parseFloat alone on '0.55s' would give 0.55 ms.
const toMs = (v) => { v = v.trim(); return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000; };
const focal = toMs(getComputedStyle(document.documentElement).getPropertyValue('--motion-focal')); // the same variable
if (!reduce.matches) {
  el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
    { duration: focal, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
}
```
