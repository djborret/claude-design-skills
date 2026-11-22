# Worst-case catalog

> Adapted from break-ui's `CATALOG.md` (Emil Kowalski, MIT). Modified: test values changed to long international names, long identifiers and large amounts with a configurable currency. See [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).

Use only the rows that apply to the fields from phase 1. Emails and URLs always with `example.com`, `example.org` or `.test` domains: test data never points to a real mailbox or site. **Never use real personal data.** Emails here are written in two parts, `user` + `domain`: join them with an at sign when you use them.

## People and names

| Value | What it breaks |
|---|---|
| `Anna-Katharina Wilhelmina von Hohenzollern-Sigmaringen` | compound name, particle and double surname: wraps to two lines, initials "AH" or "Av" |
| `José Gregorio Hernández-Valderrama Ospina` | hyphenated compound surname: the hyphen is a break point |
| `Ñuño Ángel Øvergård` | "Ñ", accent and non-English letters as capitals: sorting, capitalization, vertical clipping |
| `Mohammed Abdul-Rahman bin Khalid Al-Hashimi` | common long name: overflows single-line rows |
| `Jo` / `A` | two letters or one: nearly empty column, initials "J", tiny click target if the name is the link |
| `maría josé lópez` | all lowercase: initials must come out capitalized |
| `  Carlos   Pérez ` | leading, trailing and repeated spaces: empty initials, odd gaps |
| `Ana O'Neill Ángel` | apostrophe: escaping, initials, search |
| `Nguyễn Thị Minh Khai` | stacked diacritics and a different name order: the system must not "fix" or split it |
| `🌻 Rosa` | emoji first: `.charAt(0)` returns half a character (`�`) |
| *(missing)* | no name, only an ID or email: the interface must show something |

## IDs, emails and identifiers

| Value | What it breaks |
|---|---|
| `notifications.collections.payroll.regional-office` + `department-of-education.example.org` | the classic very long institutional email: pushes everything in the row without `overflow-wrap: anywhere` |
| `a` + `example.com` | the shortest: a layout designed for long emails looks empty |
| `jane.doe+payroll-october` + `example.com` | "+" sign: validations that reject it |
| `1234567890123456` / `123456` | a long 16-digit national ID and an old 6-digit one: widths and format |
| `98-7654321-0` | tax identifier with a check digit: the hyphen breaks |
| `EXP-2026-000123456-REGIONAL` | case number: candidate for middle truncation |
| `Employment certificate - FINAL (revised) v12 [signed].pdf` | file name: truncating at the end hides the version and extension |
| `https://example.com/agreements/2026/regional-office/payroll/annexes?doc=78910&view=full` | long URL: overflow, and truncating at the end hides what changes |

## Labels and copy that come from data

| Value | What it breaks |
|---|---|
| `Senior Professional Grade 2044-11, Department of Finance` | long public-sector job title: three lines in a secondary slot |
| `Request pending approval by the payroll department` | long status in a badge |
| `Voluntary Retirement and Savings Fund Management Company` | long unabbreviated label |
| Twelve tags on one item | tag rows that become a wall: a "+8" is needed |
| `Untitled` / empty string / `   ` | missing title: collapsed heading, zero-height row |
| `<script>alert(1)</script>` / `&amp;` / `**bold**` | escaping: must come out as literal text |
| `Line one` + line break + `Line two` | line break in a single-line field: doubles the height or gets lost |
| A pasted 2,000-character description | clamping, "see more" and textarea growth |

## Figures and money (configurable currency)

Format with `Intl.NumberFormat(locale, {style: 'currency', currency})`, using the audience's `locale` and `currency` (for example `es-MX`/`MXN` or `de-DE`/`EUR`, only as an example).

| Value | What it breaks |
|---|---|
| `0` | zero states: "0 installments", empty bar, division by zero in percentages |
| `1` | plurals: "1 installments", "1 days ago" |
| `1284` | missing thousands separator |
| `185000000` (for example `$185,000,000.00` or `185.000.000,00 €`) | large amount: overflows total columns |
| The minimum wage or the most common amount in the audience's country | frequent value in simulators |
| `-42500` | negative: sign, red color, accounting parentheses |
| `0.1 + 0.2` | `0.30000000000000004` rendered raw |
| `142 %` / `-3 %` | progress bars that overflow |
| `null` / `undefined` / `NaN` | rendered literally |
| `1.284` in `de-DE` versus `1,284` in `en-US` | hand-written separators |
| A value that changes live (`99` → `100`) | width jump without `tabular-nums` |

## Collections

| Value | What it breaks |
|---|---|
| 0 items | the empty state, and whether it exists |
| 1 item | grids that look broken with one card; "1 of 1" |
| Exactly the page size, and one more | "Showing 40 of 40", empty page 2 |
| 1,000 or more without pagination | scrolling, render time, memory |
| One item 10 times larger | stretched grid rows |
| Items with the same name | lists where the name is the only distinguishing feature |

## Time

| Value | What it breaks |
|---|---|
| Now | "0 seconds ago" instead of "just now" |
| 12 days, 11 months, 3 years ago | relative thresholds: switch to an absolute date after a week |
| A future date (next installment) | "in 3 days" versus "-3 days ago" |
| `1970-01-01` | zero date shown as real |
| `2026-12-31T23:30:00-05:00` | a different day in UTC (Coordinated Universal Time) than in the audience's local time |
| A 120-month term | durations never converted to years |

Use `Intl.RelativeTimeFormat(locale)` for relative dates; for instants and civil dates, the single regional-format rule in `art-direction/references/robustness.md`.

## Images

| Value | What it breaks |
|---|---|
| Avatar whose URL returns 404 (not found) | broken-image icon instead of the initials |
| No avatar | the fallback: initials, color, same size |
| 4000×200 panorama or 200×4000 portrait | distortion without `object-fit: cover`; cards that grow |
| Dark PNG (image format with transparency) logo in dark mode | invisible |
| Slow image | layout shift without dimensions or `aspect-ratio` |

## States

| Value | What it breaks |
|---|---|
| Loading | skeletons different from the result, indicators that shift content |
| Server error | no error state, or a raw error (`TypeError: Cannot read properties of undefined`) |
| Partial data | misaligned rows because some have the optional value and others don't |
| All states at once | `approved`, `under review`, `rejected`, `disbursed`, `overdue`: badges of different widths |
| No permission | disabled actions: does the row keep its shape? |

## Environment

| Condition | What it breaks |
|---|---|
| 320 px wide | all the overflows above at once |
| 280 px sidebar | components designed for full width |
| 2560 px wide | unreadable line lengths, content stranded on one side |
| 200 % zoom or large text | fixed heights that clip text |
| Dark mode | hard-coded colors, invisible borders and logos |
| Touchscreen | hover-only actions become unreachable |
