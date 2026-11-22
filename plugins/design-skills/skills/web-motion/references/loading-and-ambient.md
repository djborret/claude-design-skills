# Loading and background motion (with limits)

> Adapted from `patterns/ambient-continuous.md` (`motion-design` 1.0.0, by LottieFiles, MIT license). Modified: summarized and with our own limits (background motion banned by default).

Durations in milliseconds.

**This skill's rule:** decorative background motion (blobs, moving gradients, particles, floating elements, parallax) is **banned by default** (anti-AI, artificial intelligence, rule in [SKILL.md](../SKILL.md)). This reference covers what does have a function: showing that something is loading, active or waiting.

## Allowed with a function

| Use | Values |
|---|---|
| Loading skeleton | Shimmer sweep from left to right every 1500–2000; opacity 0 % → 30 % → 0 % |
| Spinner | `linear`, 800–1200 per turn |
| "Active" indicator (for example, recording or online) | Opacity pulse 0.6–1 every 2000; scale at most 0.95–1.05 |
| Long wait | Pulse 0.98–1.02 every 3000, or better a text that says what is happening |

More than ±5 % scale in a pulse demands attention: use it only if people really need to look there.

## Skeleton without a library

```css
.skeleton { background: #e8ecef; border-radius: 6px; position: relative; overflow: hidden; }
.skeleton::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent);
  transform: translateX(-100%); animation: sweep 1600ms linear infinite; }
@keyframes sweep { to { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .skeleton::after { animation: none; } }
```

## Loops: they always stop

- With reduced motion: paused or static (rule in [accessibility.md](accessibility.md)).
- Off-screen: an `IntersectionObserver` that sets `animation-play-state: paused`.
- Hidden tab: `document.addEventListener('visibilitychange', ...)` with `document.hidden`.
- More than 5 seconds of motion: a visible pause button.

## If the user approves a moving background

Hard limits: the maximum number of elements from the "Performance" table in [accessibility.md](accessibility.md); only `transform` and `opacity`; parallax with total displacement under 100 pixels, never over text and off on mobile; total energy under 20 % of the main motion; in dark mode, 10–20 % less intensity.
