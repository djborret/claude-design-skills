# Advanced techniques without libraries

> Adapted from `SKILL.md` (`emil-design-eng`, by Emil Kowalski, MIT license). Modified: condensed and moved to HTML (HyperText Markup Language), CSS (Cascading Style Sheets) and JavaScript without React or Motion.

Durations in milliseconds.

## Perceived performance

- A faster spinner makes loading feel faster (same real time).
- A 180 select feels snappier than a 400 one.
- After the first tooltip, neighboring ones appear with no delay or animation.
- With the deceleration curve, 200 feels faster than 200 with `ease-in`: the motion starts right away.

## `clip-path` as a tool

`clip-path: inset(top right bottom left)` "eats" the element from each side. `inset(0 100% 0 0)` = hidden from the right; `inset(0)` = visible. It animates with a transition and doesn't affect layout.

- **Reveal an image on scroll:** recipe in [recipes.md](recipes.md).
- **Hold to delete:** recipe in [recipes.md](recipes.md).
- **Tabs with perfect color:** recipe in [recipes.md](recipes.md).
- **Sliding image comparison** (before and after):

```html
<div class="compare">
  <img src="before.jpg" alt="Before"><img class="after" src="after.jpg" alt="After">
  <input type="range" min="0" max="100" value="50" aria-label="Compare before and after">
</div>
```
```css
.compare { position: relative; } .compare img { display: block; width: 100%; }
.after { position: absolute; inset: 0; clip-path: inset(0 50% 0 0); }
.compare input { position: absolute; inset: auto 0 8px; width: 100%; }
```
```js
range.addEventListener('input', () => { after.style.clipPath = `inset(0 ${100 - range.value}% 0 0)`; });
```

Using an `<input type="range">` gives you keyboard and screen reader support for free.

## 3D (three dimensions) with `preserve-3d` (flipping a card, a coin)

```css
.card { transform-style: preserve-3d; transition: transform var(--motion-focal) var(--motion-in-out); }
.card.flipped { transform: rotateY(180deg); }
.front, .back { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.back { transform: rotateY(180deg); }
.scene { perspective: 1000px; }
@media (prefers-reduced-motion: reduce) { .card { transition: none; } }
```

In Safari also use the `-webkit-backface-visibility` prefix. Use it as a focal moment, once.

## Drag to dismiss (gesture)

```js
let start = null, t0 = 0, id = null;
sheet.addEventListener('pointerdown', (e) => {
  if (id !== null) return;                   // multitouch guard: ignore a second finger
  id = e.pointerId; start = e.clientY; t0 = performance.now();
  sheet.setPointerCapture(id);               // keeps tracking even if the finger leaves the element
  sheet.style.transition = 'none';
});
sheet.addEventListener('pointermove', (e) => {
  if (e.pointerId !== id) return;
  let d = e.clientY - start;
  if (d < 0) d = d / 4;                      // friction upward instead of a wall
  sheet.style.transform = `translateY(${d}px)`; // on the element, not on a parent variable
});
function release(e, cancelled) {
  if (e.pointerId !== id) return;            // another finger's pointerup doesn't count
  const d = e.clientY - start, v = d / (performance.now() - t0); // signed: upward is negative
  id = start = null; sheet.style.transition = ''; sheet.style.transform = ''; // back in place before closing
  if (!cancelled && d > 0 && (d > 120 || v > 0.11)) close(sheet); // downward only, by distance or velocity (px/ms)
}
sheet.addEventListener('pointerup', (e) => release(e, false));
sheet.addEventListener('pointercancel', (e) => release(e, true));        // the system stole the gesture
sheet.addEventListener('lostpointercapture', (e) => release(e, true));
```

Add `touch-action: none` to the drag handle and a "Close" button as an alternative. Motion's springs aren't used here; the transition with `var(--motion-drawer)` does the settling.

## FLIP (First, Last, Invert, Play: animating a position change with `transform`)

First (measure), Last (apply the change and measure), Invert (`transform` with the difference), Play (remove the `transform` with a transition).

```js
const standard = toMs(getComputedStyle(document.documentElement).getPropertyValue('--motion-standard')); // toMs in recipes.md
const a = el.getBoundingClientRect();
changeList();
const b = el.getBoundingClientRect();
el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }],
  { duration: standard, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
```

## Performance rules

- Only `transform` and `opacity`; `width`, `height`, `margin`, `padding`, `top`, `left` recompute layout, paint and composite on every frame.
- CSS variables are inherited: changing `--x` on a parent recomputes the style of all children. Put the `transform` directly on the element.
- CSS animations of `transform` and `opacity` usually run off the main thread; `requestAnimationFrame` ones drop frames while the page loads. Fixed motion → CSS; dynamic → `element.animate()` or JavaScript.
- Blur under 20 pixels; it is expensive in Safari.

## Debugging

- **Slow motion:** multiply the duration ×2 to ×5. Check whether colors cross cleanly, whether the easing starts or stops abruptly, whether the origin is right and whether opacity, transform and color are in sync.
- **Frame by frame:** the animations panel in the browser's developer tools.
- **Real device:** gestures are tested on a real iPhone (Safari with the remote inspector over cable).
- **The next day:** fresh eyes see imperfections you missed in the moment.
