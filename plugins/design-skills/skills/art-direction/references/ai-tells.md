# AI (artificial intelligence) tells, color strategy and fonts

> Adapted from `SKILL.md` (Frontend Design 1.1.1, Apache 2.0; "Design principles" and "Process" sections) and from `reference/new-work.md` §4 (Impeccable 4.8.0, Apache 2.0). Modified (2026): translated, merged, subordinated to the precedence of the client's brand.

Labels: [V] verified, [H] hypothesis, [P] pending.

Use it in the second pass of the plan and in the self-critique over the screenshots. Guiding question: if someone could guess your aesthetic from the category alone ("fintech", "health"), rewrite it.

## The five AI (artificial intelligence) "looks": calibration

All of them are valid if the request asks for them. If the axis is open, falling into one means you didn't decide.

1. Warm cream background (around `#F4F1EA`) with high-contrast serif headings and a terracotta accent (around `#D97757`, Claude's own accent: in a client's request it gives away the authorship).
2. Near-black background with a single bright accent (acid green or vermilion) and glowing borders.
3. Newspaper layout: thin rules, unrounded corners, dense columns, italic serif and small monospaced labels.
4. The SaaS (software as a service) card kit: everything cut into identical rounded cards, one radius for everything, the same soft gray shadow (`rgba(0,0,0,.1)`) and gradient washes as decoration.
5. Template chrome, whatever the topic: a letter-spaced ALL-CAPS label above every heading; data joined with middle dots ("A · B · C"); labels like "WORD — fragment"; near-black (`#0B0B0B`, `#111`) instead of black; monospace for data labels; an "→" arrow at the end of buttons and links.

## Typographic treatments that give it away

- Emphasizing a single word of the headline with italics, bold or color.
- ALL-CAPS labels.
- Unnecessary labels above the content.
- Numbers 01 / 02 / 03 without a real sequence.
- The giant metric with a small label and a gradient accent as the first screen (if the figure is the offer, it is allowed without the gradient or decorative figures).

## Motion that gives it away

- A "fade in and slide up" entrance on every section.
- Animated hover (pointer over) on every card.
- Better: a single orchestrated moment (a load sequence or a reveal). Motion that responds to an action of the person (open, expand, confirm) is welcome when it shows what changed.

## Color strategy (decide it before the colors)

| Strategy | What it is | When |
|---|---|---|
| Restrained | Brand-tinted neutrals and one accent | Operate and Read; any mode if the audience or the brief calls for sobriety |
| Committed | One saturated brand color covers 30 to 60 % of the surface | Persuade with a strong brand |
| Full palette | 3 or 4 named roles | Persuade with several product lines |
| Drenched | The whole surface is the color | Campaigns, a closing section |

Color commits at page scale: fields that take up whole regions, not accents sprinkled over a neutral background. With a brand, the strategy is applied to the colors in its guide (for example primary, secondary, accent and alert colors); no hues outside the brand are added except tinted neutrals.

## Fonts

- With a brand: the brand's fonts. If you use the optional UI UX Pro Max catalog (UI: user interface; UX: user experience), don't swap them for the pairing it suggests.
- White label without a font: choose faces as objects from the client's world, in the register of the mode. In Operate and Read, working fonts do the job; in Persuade, look for one with a point of view. One or two families; if two, clearly different. Scale following *The Elements of Typographic Style* (Bringhurst). Measure under 80 characters; if the text is serif, a little more line height.
- **A warning, not a ban.** Overused fonts in Persuade (they usually mean you stopped looking): Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter as a heading face, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans. They can be used with a legibility or audience reason written in the plan; the association with the topic ("finance = IBM Plex") is not a reason.
- **Legible ones already reviewed** (Google Fonts, OFL license, SIL Open Font License by SIL International, checked on 2026-11-06 [V]): Source Sans 3, Public Sans, Lexend and Atkinson Hyperlegible (or Next), the latter **for body text only**: it draws the zero with a slash and a large "20 %" reads as "2Ø %"; for large figures use another one (for example Source Sans 3). Look at 0, 1, 7 and % at large size in the chosen font.
- Google fonts or self-hosted. License: look for `OFL.txt` at `github.com/google/fonts/tree/main/ofl/<family>` and note the link in the plan.

## Restraint

- Spend the boldness in one place only: one memorable element at most (none is also fine) and everything else restrained.
- Before delivering, remove one accessory if there is one too many.
- Energy isn't the enemy of trust: "no gimmicks or exaggeration" rules out those devices, not vitality.
- No loaded symbols (militaristic, hate or supremacist insignia) as decoration, even if they come from the client's world.
