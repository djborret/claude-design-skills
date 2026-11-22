// CSS compatibility against MDN's data (@mdn/browser-compat-data), which knows modern CSS.
// Usage: node css-compat.mjs <file.css> "<browserslist query>"  → JSON [{feature, missing, inSupports}]
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const bcd = require('@mdn/browser-compat-data'), browserslist = require('browserslist');
const [, , file, query] = process.argv;
const css = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// Minimum version per browser for the query (browserslist names → MDN keys)
const MAP = { ios_saf: 'safari_ios', safari: 'safari', chrome: 'chrome', and_chr: 'chrome_android', samsung: 'samsunginternet_android', firefox: 'firefox', edge: 'edge', and_ff: 'firefox_android' };
const min = {};
for (const e of browserslist(query)) { const [n, v] = e.split(' '); const k = MAP[n]; if (!k) continue; const x = parseFloat(v.split('-')[0]); if (!(k in min) || x < min[k]) min[k] = x; }
const ver = s => (s === true ? 0 : s === false || s == null ? Infinity : parseFloat(String(s).replace('≤', '')) || 0);
function missing(compat) {
  const out = [];
  for (const [nav, m] of Object.entries(min)) {
    let s = compat?.support?.[nav]; if (!s) continue; s = Array.isArray(s) ? s : [s];
    const ok = s.filter(x => !x.flags && !x.prefix && !x.alternative_name && !x.partial_implementation).map(x => ver(x.version_added));
    const since = ok.length ? Math.min(...ok) : Infinity;
    if (since > m) out.push(`${nav.replace('_', ' ')} ${m} (${since === Infinity ? 'not supported' : 'since ' + since})`);
  }
  return out;
}
const inSupports = (pat) => [...css.matchAll(/@supports[^{]*\{/g)].some(m => { let d = 1, i = m.index + m[0].length; while (d && i < css.length) { if (css[i] === '{') d++; else if (css[i] === '}') d--; i++; } return pat.test(css.slice(m.index, i)); });
const res = [], seen = new Set();
const check = (feature, compat, pat) => { if (!compat || seen.has(feature)) return; seen.add(feature); const f = missing(compat); if (f.length) res.push({ feature, missing: f, inSupports: inSupports(pat) }); };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Properties
for (const m of css.matchAll(/(?:^|[;{\s])(-?[a-z][a-z-]+)\s*:(?!:)/g)) { const p = m[1]; if (p.startsWith('-')) continue; check(p, bcd.css.properties[p]?.__compat, new RegExp(`\\b${esc(p)}\\s*:`)); }
// Value functions (color-mix, clamp, min…) and types
const types = Object.entries(bcd.css.types);
for (const m of css.matchAll(/([a-z][a-z-]+)\(/g)) { const fn = m[1]; for (const [t, d] of types) { const c = d[fn]?.__compat || (t === fn ? d.__compat : null); if (c) { check(fn + '()', c, new RegExp(`${esc(fn)}\\(`)); break; } } }
// Newer units
for (const u of ['dvh', 'svh', 'lvh', 'dvw', 'cqi', 'cqw', 'cqh', 'lh', 'rlh']) if (new RegExp(`\\d${u}\\b`).test(css)) check(u, bcd.css.types.length?.[u]?.__compat || bcd.css.types.length?.[`viewport_percentage_units_dynamic`]?.__compat, new RegExp(`\\d${u}\\b`));
// At-rules and selectors
for (const m of css.matchAll(/@([a-z-]+)/g)) check('@' + m[1], bcd.css['at-rules'][m[1]]?.__compat, new RegExp('@' + esc(m[1])));
for (const m of css.matchAll(/::?([a-z-]+)(?=[\s(,{:.)\[>+~]|$)/g)) check(':' + m[1], bcd.css.selectors[m[1]]?.__compat, new RegExp(':' + esc(m[1])));
// Property values with their own support data (e.g. text-wrap: balance)
for (const m of css.matchAll(/([a-z-]+)\s*:\s*([a-z-]+)/g)) check(`${m[1]}: ${m[2]}`, bcd.css.properties[m[1]]?.[m[2]]?.__compat, new RegExp(`${esc(m[1])}\\s*:\\s*${esc(m[2])}`));
console.log(JSON.stringify(res));
