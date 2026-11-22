# Quality floor

> Adapted from `reference/craft-floor.md` (Impeccable 4.8.0, Apache 2.0) and from the priority table of UI UX Pro Max (UI: user interface; UX: user experience) (MIT License (Massachusetts Institute of Technology)). Modified (2026): translated, without references to Impeccable's hook or detector, the ban on the label above the heading softened to "by default", UI UX Pro Max thresholds added.

Read it right before editing code and build without announcing the list. The client's request or the brand override everything here, except what is marked as **forbidden** and the required accessibility (contrast, sizes, touch, focus, reduced motion), which comes first in the precedence of `SKILL.md`.

## Verify (on the render, not as an intention)

Check everything in the same round of screenshots, not one screenshot per rule.

- **Contrast**: text and placeholders at least 4.5 to 1; large text 3 to 1; meaningful icons 3 to 1. On colored backgrounds, secondary text is tinted with the same hue or with the text color; never neutral gray.
- **Sizes**: 16-pixel base text with 1.5 line height; nothing below 12 pixels; form fields at 16 pixels or more (on iPhone, Safari zooms the screen when focusing smaller fields).
- **Touch**: 44 by 44 pixels is the house rule, with 8 of spacing; 24×24 is the minimum of WCAG (Web Content Accessibility Guidelines) 2.2 AA (level double A), criterion 2.5.8. Under 24 is S1 (blocker); 24 to 43 is S3 (minor) and is checked by hand.
- **Depth**: shadows have an offset and a soft blur. A colored glow with no offset is decoration.
- **Space**: tight groups, generous separation between groups and more space above a heading than below it. Look at the computed values.
- **Typography**: running-text measure between 65 and 75 characters; large headings up to 6rem (a unit relative to the root font size); letter spacing no tighter than -0.04em; balanced headings (`text-wrap: balance`, an optional enhancement only; support in the compatibility matrix of the `web-motion` skill); obvious steps in size and weight. Try the real text at every width and fix whatever overflows.
- **Motion**: one signature moment at most (none is also fine), not effects sprinkled around or the same entrance on every section. Smooth exponential exit (ease-out); what may start hidden and what may not: rule 4 of the `web-motion` skill (text never). Content never depends on the animation to appear. Respect `prefers-reduced-motion` (the reduced-motion preference).
- **States**: hover (pointer over), focus, disabled, loading, error and empty. Also: real content, controls that work and visible keyboard focus.
- **Browser surfaces**: theme with the palette the text cursor (`caret-color`), focus rings, underline offset (`text-underline-offset`) and tabular figures in numbers (`font-variant-numeric: tabular-nums`). A fallback `:focus` next to `:focus-visible`; `::selection` and `scrollbar-color` are optional enhancements (support in Safari and iOS, the iPhone's system, in the compatibility matrix of the `web-motion` skill). It is the cheapest sign that the page was built and not just assembled.
- **Responsive design**: no horizontal scrolling; tests at 375, 768, 1024 and 1440 pixels wide; never `user-scalable=no` or `maximum-scale=1`.
- **Stability**: reserve space for images and fonts (width and height, or `aspect-ratio`) so nothing jumps on load; the CLS (Cumulative Layout Shift) target is under 0.1. With Google Fonts: `display=swap` and a fallback font with adjusted metrics (a local `@font-face` with `size-adjust`, `ascent-override` and `descent-override`) so the swap doesn't move the text; or `display=optional` on headings, which keep the fallback if the font is slow.
- **Copy**: the client's language. Controls say their action; errors say the problem and the way out (see `ui-copy.md`).
- **Coverage**: everything requested is present and can be found in seconds.

## Reject by default

These are the usual shortcuts, not bans: the client's request can justify any of them. If you use one with the axis open, you didn't decide: rewrite the element, don't soften it.

Page structure:
- Identical "icon + title + text" cards as the structure of the whole page. Cards are the lazy container.
- **Forbidden**: cards inside cards.
- The "giant metric" template: a big number, a small label, supporting figures and a color accent. The big figure is allowed when the figure is the offer itself ("20 %" off), without gradients or decorative figures.
- A small label above the heading (eyebrow or kicker), especially in letter-spaced ALL CAPS. By default, delete it and let the heading speak. It is allowed only if it says something the heading doesn't (for example, the name of the partner program in a banking demo) and is in sentence case.
- Numbering 01 / 02 / 03 when the content isn't a real sequence (steps or a timeline).
- A modal window for a task that doesn't need to interrupt or to trap focus.

Surface habits:
- **Forbidden**: gradient text. Emphasis comes from weight or size.
- Glass and blur as decoration rather than as a purposeful effect.
- A colored left or right border thicker than 1 pixel on cards, lists, notices or alerts.
- Hard offset shadows (`box-shadow: 4px 4px 0`) outside a neobrutalist style that was genuinely chosen.
- Mini charts, progress rings and shadowed rounded rectangles taking the place of content.
- Monospace as a "technical" disguise rather than for code, data or measurements.
- A system font (Arial, Impact, the operating system's) as the heading face of a page with its own identity.
- **Forbidden**: emojis or text symbols instead of icons. Icons are drawn (a real library or your own SVG (Scalable Vector Graphics)) with the same stroke and weight.
- Geometric masks (circles, polygons) imitating the outline of a photo. Better a real cutout or nothing.
- Light or dark chosen by category ("fintech = dark"). Choose it by the usage scene.

The floor takes care of the mechanics; it never chooses the direction. With everything green, if the plan has a memorable element, invest there; if it doesn't, the restrained page is already finished.
