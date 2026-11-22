# Robustness of text, figures and dates

> Adapted from `reference/harden.md`, "Text Overflow & Wrapping" and "Internationalization" sections (Impeccable 4.8.0, Apache 2.0). Modified (2026): translated, reduced to what applies to pages in Latin-script languages; right-to-left writing and Arabic scripts are left out; regional formats with a configurable locale are added. What the optional `break-ui` skill covers (extreme data) is not repeated here.

Labels: [V] verified, [H] hypothesis, [P] pending.

## Overflow

```css
/* One line with an ellipsis */
.truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Several lines */
.truncate-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
/* Let long words break (emails, compound names) */
.break { overflow-wrap: anywhere; hyphens: auto; }
/* Flex or grid children that must not push the container */
.child { min-width: 0; }
```

- Text containers without a fixed width; buttons grow with their text (padding, not width).
- Use `clamp()` for fluid sizes, with a 16-pixel floor for base text.
- Test with 200 % zoom and confirm the container grows.
- Translations usually take more room than English (Spanish or German, for example): leave 20 to 30 % slack in buttons and labels [H] (a common estimate, not measured).
- Declare the language on `<html>` (`lang="en"` or, if the audience is in a specific country, its variant, for example `lang="en-GB"`) so that hyphenation and screen readers use the right language.

## Regional formats (configurable locale)

Adapt the regional format to the audience's country with `Intl.NumberFormat` and `Intl.DateTimeFormat`. Set the locale, the currency and the time zone in a single place:

```javascript
// EXAMPLE: change these three values to the audience's country (another example: 'de-DE', 'EUR', 'Europe/Berlin')
const locale = 'en-US';
const currency = 'USD';
const timeZone = 'America/New_York';

// Currency (add maximumFractionDigits: 0 if the currency is shown without decimals)
new Intl.NumberFormat(locale, { style: 'currency', currency }).format(1234567);
// Numeric date (the order of day, month and year depends on the locale)
new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone }).format(date);
// Long date
new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone }).format(date);
// timeZone pins instants (without it, the machine's zone can change the day). A civil date without a time
// (a birth date, "2026-11-06") is not an instant: format it from its parts, without a zone.
// Percentage
new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 1 }).format(0.018);
```

- Results of the examples checked in Node.js (a JavaScript runtime outside the browser) [V]: with `en-US`/USD, `$1,234,567.00`, `11/06/2026`, `November 6, 2026`, `1.8%`; with `en-GB`/GBP, `£1,234,567.00`, `06/11/2026`, `6 November 2026`, `1.8%`; with `de-DE`/EUR, `1.234.567,00 €`, `06.11.2026`, `6. November 2026`, `1,8 %`. Each country changes separators, the symbol's position, spaces and the order of the date: don't write them by hand. In the browser the space next to the symbol can vary by engine [H]: if the brand asks for a fixed format, pin it and use it the same way across the page.
- Figures in tables with `font-variant-numeric: tabular-nums` and right-aligned.
- Times: the 12- or 24-hour format depends on the locale (`en-US` gives "9:05 PM", `en-GB` gives "21:05") [V] with Node.js; use the locale's format unless the client says otherwise.

## Names and documents

- Full names are often long: several given names, particles and double or hyphenated surnames ("Anna-Katharina Wilhelmina von Hohenzollern-Sigmaringen"). Design for 40 characters or more and for diacritics ("Nguyễn Thị Minh Khai").
- Long identity document numbers (test with 10 to 12 digits or more, depending on the country); show them with thousands separators only if the client uses them that way.
- Phone numbers in the audience's country format; use `inputmode="numeric"` and `autocomplete="tel"`.
- Addresses with irregular formats (for example "Flat 3B, 45-10 Central Ave, Building 7"): a single free-text field, not split fields.

## Errors and states

- Offline, timeout and empty response each have their own message and a way out (see `ui-copy.md`).
- Submit buttons: a "loading" state that prevents double submission and is re-enabled if it fails.
- Lists: empty state, a single item, many items (pagination or "See more").
- Photos that don't load: a placeholder with the brand's background color and a useful `alt`.
