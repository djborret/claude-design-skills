# Motion personality by brand (two profiles)

> Adapted from `director/motion-personality.md` (`motion-design` 1.0.0, by LottieFiles, MIT license). Modified: simplified from four archetypes to two, so as not to force extra decisions.

Durations in milliseconds.

Each white-label brand picks a profile and **replaces only the three duration lines** of the `--motion-*` block in [SKILL.md](../SKILL.md); the easings (`--motion-out`, `--motion-in-out`, `--motion-drawer`) are shared. The recipes use those variables, so the change reaches all of them. **Tie-breaker:** if they clash, the audience described in the brief wins; for example, an older-adult audience will probably fit the friendly profile better (hypothesis: confirm it with the user).

## Restrained institutional profile (default: lending, insurance, partnerships)

```css
--motion-fast: 150ms; --motion-standard: 200ms; --motion-focal: 550ms; /* same as the SKILL.md block */
```
Entry: opacity + 8 pixels upward (or scale 0.97 in windows). Low motion density. No bounce.

## Friendly profile (wellbeing, older audiences)

```css
--motion-fast: 160ms; --motion-standard: 250ms; --motion-focal: 650ms; /* 160: the press ceiling in SKILL.md */
```
A bit slower to give time to read, within the 300 ceiling for interface. Entry: only opacity + scale 0.97 (less displacement). Very low density. No bounce or blinking. A single slight overshoot (5 % at most) allowed on an application's confirmation.

## Cohesion

- Same interaction = same animation across the whole demo.
- If the page already has another personality approved by the user, it is respected: this table is not imposed without asking.
- In dark mode, 10–20 % less intensity (less distance or opacity).

Deliberately dropped: the "playful" and "energetic" archetypes, Disney's 12 principles, the 4-act narrative structure, materials and color psychology (designed for illustration and characters, they push toward over-animating).
