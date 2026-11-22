# UI UX Pro Max catalog queries (optional integration)

> Adapted from `SKILL.md` (UI UX Pro Max (UI: user interface; UX: user experience), MIT License (Massachusetts Institute of Technology); "Query Contract" and "If a search returns 0 results" sections and the domains table). Modified (2026): translated; the script and its data are not copied, they are run from wherever the user has them installed; its palettes, fonts, styles, motion dial and GSAP (GreenSock Animation Platform, an animation library) snippets are dropped.

Labels: [V] verified, [H] hypothesis, [P] pending.

**This step is optional.** It only applies if you have UI UX Pro Max installed (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). If you don't, skip step 5 and use `quality-floor.md`; this skill works fully without it.

The catalog is a local search engine in Python 3 with no network access and no external dependencies. Don't copy it (it weighs about 3 MB (megabytes)) or modify its data: run it from wherever it is installed.

## Command

Replace `<path-to-ui-ux-pro-max>` with the folder where that skill is installed:

```bash
python3 -I <path-to-ui-ux-pro-max>/scripts/search.py "<query in English>" --domain ux -n 3
python3 -I <path-to-ui-ux-pro-max>/scripts/search.py "<query in English>" --stack html-tailwind -n 2
```

- Use `python3`: on some systems the `python` command doesn't exist.
- `-I` (Python's isolated mode) works with `search.py` [V]; with `validate_data.py` it fails, don't use it that way.
- `-n` is the maximum number of results (1 to 20). The output is short Markdown; read all of it before deciding.
- Full help: `python3 -I <path-to-ui-ux-pro-max>/scripts/search.py --help`.

Test run on 2026-11-06 [V]:
- `"form error accessible message" --domain ux -n 2` → 2 results: announce errors with `aria-live` or `role=alert`, and show loading and then success or error on submit.
- `"touch target mobile" --stack html-tailwind -n 1` → 44-pixel touch targets (`min-h-11 min-w-11`).
- `"credit trend comparison" --domain chart -n 1` → line chart for trends over time; don't use it with fewer than 4 points or more than 6 series.
- `"banco cooperativa crédito" --domain product` (a query in Spanish) → **0 results**: the catalog only understands English.

## Query rules

1. **Always in English**: if the conversation is in another language, translate only the query; the reply to the user stays in their language. An odd word in another language may match by chance (for example "error"); don't rely on it.
2. **One intent per query**, 2 to 5 meaningful words and one useful constraint (product, platform or interaction).
3. **Accessibility**: search for one observable outcome at a time (`"error summary validation" --domain ux`), then the component if needed.
4. **Overflow and compact components**: first the usability outcome (`"badge chip label wraps" --domain ux`), then the code (`--stack html-tailwind`).
5. **Check** the returned domain, the first result and whether it fits the product and the platform.
6. **A single retry** with a narrower query or an explicit domain. If it is still 0, say so: "the catalog has no match; I'm using the skill's quality floor". Never present an empty search as if it had returned data.
7. **Never private data**: no customer names or real personal data (customers, payroll, biometrics) in queries.
8. Results are recommendations, not orders: they don't override the brand, the request or the project rules.

## Useful domains

| Domain | What it's for here | Example |
|---|---|---|
| `ux` | Usability and accessibility best practices | `"keyboard focus modal" --domain ux` |
| `chart` | Which chart to use for the data (before drawing, if you have the `dataviz` skill installed, read it too) | `"part to whole comparison" --domain chart` |
| `landing` | Structure of a landing page | `"hero social-proof" --domain landing` |
| `icons` | Correct use of icons | `"decorative icon aria hidden" --domain icons` |
| `web` | Application interface guidelines | `"safe areas touch" --domain web` |
| `--stack html-tailwind` | Concrete code for HTML (HyperText Markup Language) with Tailwind (a CSS utility-class library; CSS: Cascading Style Sheets) | `"responsive grid breakpoints" --stack html-tailwind` |

Only as inspiration, and never with a defined brand: `style`, `color`, `typography`, `google-fonts`, `product` and `--design-system`. If you use them in white label without a direction, check the result against `ai-tells.md`: the engine recommends IBM Plex for finance (an overused font) and glass with dark mode and purple for fintech, while also saying "avoid AI purples (AI: artificial intelligence)" [V].

Don't use `--persist` or `--force` (they write files into the project) without the user's authorization, nor the `gsap` domain (an external dependency) without their approval.
