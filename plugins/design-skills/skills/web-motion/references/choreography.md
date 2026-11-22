# Choreography (several elements and the focal moment)

> Adapted from `director/choreography.md`, `director/core-philosophy.md` and `patterns/multi-element.md` (`motion-design` 1.0.0, by LottieFiles, MIT license). Modified: trimmed; counter-motion, the "always three layers" rule and the landing overshoot were removed, because they push toward over-animating.

Durations in milliseconds.

## Attention budget

- **A single focal moment per screen.** Everything else is support, subtler in distance, time and easing.
- At most 2–3 elements moving at once, per screen (attention budget; the technical performance budget is in [accessibility.md](accessibility.md)). Example with 3: element 1 enters at 0, element 2 at 50 and element 3 at 100; when 3 starts, 1 has almost settled. With `filter`, at most 3 elements: don't stagger 5 lines with blur.
- Stagger instead of synchronizing.
- Leave 100–200 of stillness at the end before any other motion.

## Rule of thirds

No motion travels more than a third of the screen. In the interface, displacements are 4 to 24 pixels; drawers use their own height (`translateY(100%)`).

## Shared origin

- All elements enter from the same direction or the same point. Mixed directions = chaos.
- When one trigger moves several things: they all start within 50 of each other; the closest to the trigger first.
- Same easing family across the group; only the start time changes.

## Stagger

| Type | Between elements | Total |
|---|---|---|
| List | 30–50 | under 500 |
| Cards in a grid | 50–80, reading order | under 500 |
| Navigation menu | 30–50 | under 300 |

On mobile, 30 % less stagger. If the list is long, stagger only the first 5–6 and the rest enter together.

## Duration by distance

100 pixels = base; 200 pixels = ×1.3; 400 pixels = ×1.6. Mobile ×0.8; tablet ×0.9.

## Sequence recipes (restrained version)

**Dashboard loading**
1. Skeletons visible from the start (no entry animation).
2. The main figure (the focal moment) appears in `var(--motion-standard)` with `var(--motion-out)`.
3. The other cards: no animation, or a single fade in `var(--motion-fast)` all together.
4. Charts are **not** drawn for style: data people read doesn't move.

**Modal window with content**
Backdrop in `var(--motion-standard)` → window scales 0.96 → 1 in `var(--motion-standard)`, at 50. The content comes inside the window, not staggered separately.

**Adding an item to a list**
Existing items shift in `var(--motion-standard)` with `var(--motion-in-out)` (with `transform`, FLIP technique (First, Last, Invert, Play) in [advanced-techniques.md](advanced-techniques.md)); the new one enters with opacity + 8 pixels in `var(--motion-standard)`, at 50. No overshoot.

**Switching tabs**
The indicator slides in `var(--motion-standard)` with `var(--motion-in-out)`; the old content leaves in `var(--motion-fast)` and the new one enters in `var(--motion-standard)` from the tab's side.

## How to choose the focal moment (anti-AI: so it doesn't look made by artificial intelligence)

Ask yourself what is unique about this product. Illustrative examples for a financial product or a white-label brand:
- Loan simulator: the installment recalculated with a short transition of the numbers (not a counter running from zero).
- Approved application: the checkmark drawing itself.
- Digital member card: the card flipping in 3D (three dimensions) once (see [advanced-techniques.md](advanced-techniques.md)).

If no moment deserves it, there is no focal moment. That's fine.
