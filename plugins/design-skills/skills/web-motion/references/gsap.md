# GSAP (GreenSock Animation Platform, external library): only with prior approval

**Not used by default.** GSAP (GreenSock Animation Platform) is an external dependency: adding it to a demo requires the user's approval first (don't add dependencies without asking). If it is loaded from an external library server, the demo stops animating without internet and gets heavier; if approved, keep a local copy inside the project instead of linking it from the internet. [P] (pending) Check GSAP's current license before using it in anything for clients.

Almost everything demos need is solved with CSS transitions and `element.animate()` (see [recipes.md](recipes.md) and [advanced-techniques.md](advanced-techniques.md)).

## Where the 17 presets are (optional integration)

If you have UI UX Pro Max installed (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill, MIT license from the Massachusetts Institute of Technology, by Next Level Builder), its GSAP presets are in its `data/motion.csv` file. Run its search script from wherever it is installed (queries in English; only if the user approved GSAP):

```bash
python3 -I <path-to-ui-ux-pro-max>/scripts/search.py "carousel" --domain gsap -n 3
```

Don't copy those presets into this skill; only query them. If you don't have it installed, skip this step. The numbers in the tables below are the ones from that catalog.

## Which ones might be worth it (if GSAP is approved)

| No. | Preset | Why |
|---|---|---|
| 17 | Auto-rotating carousel | Already stops with reduced motion, off-screen and with the tab hidden |
| 15 | Loading skeleton | Useful, although [loading-and-ambient.md](loading-and-ambient.md) does it without a library |
| 12 | Complex page transition (shared image with Flip) | Real continuity between views; Safari 15 has no native view transitions |

## Which ones not to use by default

| No. | Preset | Reason |
|---|---|---|
| 4 and 5 | Subtle and standard reveal-on-scroll | They are the generic "fade and rise"; 4 re-animates when scrolling up and down |
| 8 | Standard staggered list | `back.out(1.4)` bounce |
| 9 | Complex staggered list | Too much motion for financial content |
| 13 and 14 | Parallax | Decorative parallax, banned by default |
| 2 | Card that lifts on hover | Generic "AI-made (artificial intelligence)" tic |

Even with GSAP approved, all the rules in [SKILL.md](../SKILL.md) apply: brand easings, the 300-millisecond ceiling in interface, reduced motion and not removing animations without asking.
