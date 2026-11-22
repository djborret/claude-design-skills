# Motion accessibility

> Adapted from `director/context-adaptation.md` (`motion-design` 1.0.0, by LottieFiles, MIT license), from Emil Kowalski's rules (`animate` and `review-animations`, MIT license) and from the loop rule in `reference/animate.md` (impeccable 4.8.0, by Paul Bakaus, Apache 2.0 license). Modified: summarized and combined into a single rule.

Durations in milliseconds. [V] = verified against the cited source.

## Reduced motion (`prefers-reduced-motion: reduce`)

Single rule for the three skills (`SKILL.md`, `page-review` and `art-direction` point here). "Less and softer, not zero": displacements, rotations, scales and springs are removed; opacity and color that explain a state are kept; no automatic loops.

**Duration:** every remaining fade lasts `var(--motion-reduced)` (60 % of `--motion-standard`: 120 in the institutional profile), entry and exit alike; nothing longer. It is derived from the variable, not written by hand.

| Original motion | Replacement |
|---|---|
| Slide in | Fade only |
| Spring or overshoot | Simple fade with `var(--motion-out)` |
| Parallax | Static |
| Automatic loop | Paused; only if the person starts it |
| Multi-element choreography | A single fade |
| Background motion | Static |
| Error shake | No shake: border and message |
| Smooth scroll | Direct jump (`behavior: 'auto'`) |

Also: never hide the focus ring.

```css
@media (prefers-reduced-motion: reduce) {
  .menu, .toast, .modal { transform: none !important; transition-property: opacity; transition-duration: var(--motion-reduced); }
}
```
```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// reduce.matches on every decision; if it changes while the page is open:
reduce.addEventListener?.('change', () => { /* update */ });
```

`MediaQueryList.addEventListener` exists since Safari 14 and iOS (the iPhone's system) 14 [V: `@mdn/browser-compat-data`]; the `?.` only protects older browsers.

## Motion-sickness (vestibular) triggers: avoid them or offer an alternative

Large zoom; full-screen position transitions; rotations of elements larger than 100 pixels; parallax with more than 2 layers; fast direction changes.

## Cognitive accessibility

- Same interaction = same animation, always.
- Pause button on any motion longer than 5 seconds.
- Critical information can't live only in the motion: always text (with `aria-live` when it changes).
- Older-adult audience (wellbeing): a bit slower within the ranges, no bounce, nothing that blinks.

## Pointer and touch

Hover goes inside `@media (hover: hover) and (pointer: fine)`: on touch, tapping triggers a false hover that gets stuck. `:active` does work on touch.

## Mobile

Duration ×0.8; 1 or 2 properties per animation; tap feedback in under 100; stagger 30 % smaller; no parallax.

## Performance

| Level | Properties | Maximum elements at once |
|---|---|---|
| Optimal | `transform`, `opacity` | up to 20 per screen (20 included) |
| Good | plus color and `clip-path` | 10–15 |
| Avoid | `box-shadow`, `border-radius`, `filter`, `width`, `height`, `margin` | 1–3 (in this skill, `width` and `margin` never; `height` only in the accordion exception in step 4 of `SKILL.md`) |

This table is the **technical budget** (single rule for the element limit; [loading-and-ambient.md](loading-and-ambient.md) points here). The **attention budget** (2–3 elements the person sees moving at once) serves another purpose and lives in [choreography.md](choreography.md). Target: 60 frames per second (16.7 per frame). `will-change` only during the known animation, never permanently on everything.
