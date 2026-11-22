# States and feedback (forms, applications, loading)

> Adapted from `patterns/state-feedback.md` and `patterns/entrance-exit.md` (`motion-design` 1.0.0, by LottieFiles, MIT license). Modified: **corrected** against the original: nothing appears from `scale(0)` (appearing out of nowhere feels fake), exits use the same deceleration curve and not `ease-in` (it starts slow right when people are watching), and bounce is out except for a slight overshoot on success (it undermines seriousness in financial content).

Durations in milliseconds. Useful for application, sign-up and process forms.

## Press

Scale 0.97 in 100–160; returns in 160 without overshoot. Optional: darken the background 10 %. No "bounce on release".

## Hover (only with `@media (hover: hover) and (pointer: fine)`)

| Element | Effect | Duration |
|---|---|---|
| Button | Background color change | enter under 100, exit 150–200 |
| Link | Color + underline | under 100 |
| Image inside a frame | Scale 1.03 with `overflow: hidden` | 150 |
| Card | Border or color; **not** "float with a shadow" (anti-AI rule: artificial intelligence) | under 100 |

## Switch

The knob slides in 120–180 with `var(--motion-in-out)` and the track color changes at the same time. No squash or bounce.

## Application success (the only place where overshoot is allowed)

1. Container: scale 0.9 → 1 in 200 with `var(--motion-out)`; overshoot at most 5 % and only if it is the focal moment.
2. Checkmark drawing itself: the stroke's `stroke-dasharray` and `stroke-dashoffset`, 150–250, starting 100 later.
3. Color to green in 200. No confetti or particles in financial content.
4. Total 400–500. With reduced motion: the checkmark appears complete with a 150 fade.

## Confirmation badge

Scale 0.9 → 1 plus opacity in 200 (never from 0). The text appears 50 later in 150. No background pulse.

## Error

- **Shake:** horizontal ±8–12 pixels, 2–3 decaying cycles, 300–400 in total, ending at the origin, no overshoot. Once per attempt. With reduced motion: no shake, only border and message.
- **Inline validation:** the message appears with opacity + 4 pixels downward in 200; the border turns red in 150; the icon scales 0.9 → 1 in 150, 50 later. The message carries `aria-live="polite"`: information can't depend only on motion.
- **Submit error:** the button returns to normal in 200; the general message enters in 250; fields are marked with a 30 stagger; scrolling to the first error with `scrollIntoView({ behavior: 'smooth', block: 'center' })` (under reduced motion, `behavior: 'auto'`) and then `focus()` on the field.

## Warning

Amber border in 150; icon scales 0.9 → 1 in 150; the text 50 later in 200. No continuous pulse.

## Loading

| Type | Values |
|---|---|
| Spinner | Continuous `linear` rotation, 800–1200 per turn (faster is perceived as faster loading) |
| Skeleton | Shimmer sweep 1500–2000, base 10–20 % opacity, peak 30–40 % |
| Progress bar | `transform: scaleX()` with `transform-origin: left`, not `width` |
| Indeterminate | Oscillates in 1500–2500 with `var(--motion-in-out)`, never frantic |

With reduced motion: the spinner is replaced by static text ("Loading…"), no pulse or loop; the skeleton stays static.

## Disable and enable

Opacity to 50–60 % in 200 when disabling; back to 100 % in 200. No scale pulse.

## Focus

The focus ring appears in under 100 or without animation. **Never** hide or delay it under reduced motion: keyboard focus must always be visible.

## Pieces entering and leaving

- Enter: opacity + 8 pixels or scale 0.95–0.97, with `var(--motion-out)`.
- Exit: the same way, at 65–75 % of the entry duration, with the same easing.
- View change: the old view fades out in 150; the new one enters in 250–300 from the direction of navigation (forward from the right, back from the left).
