// QA (quality assurance) for static HTML pages.
// Usage (run from your project root; output goes under ./reports/):
//   node <tools>/qa/qa.mjs path/to/page.html [--quick]
// Report: reports/qa/<file>-<date>/report.md (+ screenshots/). Exits with code 1 if there are blocking failures.
// Optional env: BROWSER_PATH (Chromium-based browser instead of Playwright's Chromium), LOCALE (report date format, default en-US).
import { chromium, firefox, webkit, devices } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http';
import { fileURLToPath } from 'node:url';

const QA = path.dirname(fileURLToPath(import.meta.url));
const TOOLS = path.dirname(QA), ROOT = process.cwd(), BIN = path.join(TOOLS, 'node_modules/.bin');
const args = process.argv.slice(2), QUICK = args.includes('--quick') || args.includes('--rapido');
const file = args.find(a => !a.startsWith('--'));
if (!file) { console.error('Usage: node qa.mjs <file.html> [--quick]'); process.exit(2); }
if (!fs.existsSync(path.join(TOOLS, 'node_modules'))) { console.error(`Missing dependencies. Run once: npm install --prefix "${TOOLS}"`); process.exit(2); }
const ABS = path.resolve(ROOT, file), NAME = path.basename(ABS, '.html');
const d0 = new Date(), pad = n => String(n).padStart(2, '0');
const STAMP = `${d0.getFullYear()}-${pad(d0.getMonth() + 1)}-${pad(d0.getDate())}-${pad(d0.getHours())}-${pad(d0.getMinutes())}`; // local time
const OUT = path.join(ROOT, 'reports/qa', `${NAME}-${STAMP}`), SHOTS = path.join(OUT, 'screenshots'), TMP = path.join(OUT, '_tmp');
fs.mkdirSync(SHOTS, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });
// Minimum targets: iOS and Safari 15+, Chrome/Edge/Samsung from roughly the last 3 years, Firefox ESR. Edit to match your audience.
// Do not use 'and' in the list: in browserslist it intersects with EVERYTHING before it.
export const BROWSERS = 'iOS >= 15, Safari >= 15, Chrome >= 120, ChromeAndroid >= 120, Edge >= 120, Samsung >= 24, Firefox ESR';
const html = fs.readFileSync(ABS, 'utf8');
const R = []; // {area, level: 'ok'|'warn'|'fail', text}
const add = (area, level, text) => R.push({ area, level, text });
const run = (cmd, a, env = {}, cwd = TOOLS) => { // stdout to a file: through a pipe it gets cut at 64 KB
  const f = path.join(TMP, 'out-' + Math.random().toString(36).slice(2)); const fd = fs.openSync(f, 'w');
  const r = spawnSync(cmd, a, { encoding: 'utf8', cwd, env: { ...process.env, ...env }, stdio: ['ignore', fd, 'pipe'] });
  fs.closeSync(fd); r.stdout = fs.readFileSync(f, 'utf8'); fs.rmSync(f); return r; };
const launchOpts = name => (name === 'chromium' && process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {});

// ---------- 1. Static analysis ----------
const js = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join('\n;\n');
const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n');
fs.writeFileSync(path.join(TMP, 'code.js'), js); fs.writeFileSync(path.join(TMP, 'styles.css'), css);

// 1a. JS syntax
const sx = run('node', ['--check', path.join(TMP, 'code.js')]);
add('Code', sx.status === 0 ? 'ok' : 'fail', sx.status === 0 ? 'JavaScript syntax is valid' : 'Syntax error: ' + sx.stderr.split('\n').slice(0, 4).join(' '));

// 1b. Valid HTML
const hv = run(path.join(BIN, 'html-validate'), ['--config', path.join(QA, 'htmlvalidate.json'), '--formatter', 'json', ABS]);
try {
  const msgs = JSON.parse(hv.stdout || '[]').flatMap(f => f.messages);
  const err = msgs.filter(m => m.severity === 2), war = msgs.filter(m => m.severity === 1);
  const fmt = l => l.slice(0, 12).map(m => `line ${m.line}: ${m.ruleId} — ${m.message}`).join('\n  - ');
  add('HTML', err.length ? 'fail' : war.length ? 'warn' : 'ok', err.length || war.length ? `${err.length} errors, ${war.length} warnings from html-validate\n  - ${fmt([...err, ...war])}` : 'Valid HTML (html-validate, recommended rules)');
} catch { add('HTML', 'warn', 'html-validate did not return JSON: ' + (hv.stderr || '').slice(0, 300)); }

// 1c. JS security and compatibility (eslint: Mozilla's no-unsanitized + compat)
const es = run(path.join(BIN, 'eslint'), ['--config', path.join(QA, 'eslint.config.mjs'), '--no-config-lookup', '--format', 'json', 'code.js'], { BROWSERSLIST: BROWSERS }, TMP);
try {
  const msgs = JSON.parse(es.stdout)[0].messages;
  const groups = {};
  for (const m of msgs) (groups[m.ruleId || 'parse'] ??= []).push(m);
  const sec = Object.entries(groups).filter(([k]) => !k.startsWith('compat'));
  const cmp = groups['compat/compat'] || [];
  add('JS security', sec.length ? 'warn' : 'ok', sec.length ? sec.map(([k, v]) => `${k}: ${v.length} cases (e.g. line ${v[0].line} of the extracted JS: ${v[0].message})`).join('\n  - ') : 'No unsanitized HTML insertion, eval or Function (eslint-plugin-no-unsanitized)');
  const uniq = [...new Set(cmp.map(m => m.message))];
  add('JS compatibility', uniq.length ? 'warn' : 'ok', uniq.length ? `APIs not supported by the minimum targets (${BROWSERS}):\n  - ${uniq.slice(0, 15).join('\n  - ')}` : `All JavaScript is available in: ${BROWSERS}`);
} catch { add('JS security', 'warn', 'eslint did not return JSON: ' + (es.stderr || es.stdout).slice(0, 400)); }

// 1d. CSS compatibility (MDN data; older tools do not know modern CSS)
{
  const cc = run('node', [path.join(QA, 'css-compat.mjs'), path.join(TMP, 'styles.css'), BROWSERS]);
  let lst = []; try { lst = JSON.parse(cc.stdout); } catch { add('CSS compatibility', 'warn', 'The CSS checker failed: ' + (cc.stderr || '').slice(0, 300)); }
  const bare = lst.filter(x => !x.inSupports), guarded = lst.filter(x => x.inSupports);
  add('CSS compatibility', bare.length ? 'warn' : 'ok', (bare.length ? `${bare.length} features unsupported by the minimum targets and outside @supports (confirm they have a fallback or that their absence breaks nothing):\n  - ` + bare.map(x => `${x.feature} → ${x.missing.join('; ')}`).join('\n  - ') : `All CSS outside @supports is available in: ${BROWSERS}`) + (guarded.length ? `\n  - Guarded by @supports: ${guarded.map(x => x.feature).join(', ')}` : ''));
}

// 1e. Pattern-based security review
{
  const found = [];
  const external = [...new Set([...html.matchAll(/(?:src|href)=["'](https?:\/\/[^"'/]+)/gi)].map(m => m[1]))];
  const extScripts = [...html.matchAll(/<script[^>]*\bsrc=["']([^"']+)/gi)].map(m => m[1]);
  if (/(?:src|href)=["']http:\/\//i.test(html)) found.push(['fail', 'Resources loaded over unencrypted http://']);
  if (/\beval\s*\(|new\s+Function\s*\(/.test(js)) found.push(['fail', 'Use of eval or new Function']);
  if (/document\.write\s*\(/.test(js)) found.push(['warn', 'Use of document.write']);
  if (/href=["']javascript:/i.test(html)) found.push(['warn', 'javascript: links']);
  const blank = [...html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)].filter(m => !/rel=["'][^"']*noopener/i.test(m[0])).length;
  if (blank) found.push(['warn', `${blank} target=_blank links without rel="noopener" (current browsers apply it anyway; better to set it)`]);
  for (const s of extScripts) if (!/integrity=/.test(html.slice(html.indexOf(s) - 200, html.indexOf(s) + 300))) found.push(['warn', `External script without integrity (SRI, Subresource Integrity): ${s}`]);
  const secrets = html.match(/(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|ghp_[A-Za-z0-9]{36}|-----BEGIN [A-Z ]*PRIVATE KEY)/g);
  if (secrets) found.push(['fail', `Possible keys or secrets in the code: ${secrets.length}`]);
  if (!/http-equiv=["']Content-Security-Policy/i.test(html)) found.push(['warn', 'No Content Security Policy (CSP). In production it should be sent as a server header']);
  const ls = [...new Set([...js.matchAll(/localStorage\.(?:setItem|getItem)\(\s*['"]([^'"]+)/g)].map(m => m[1]))];
  if (ls.length) found.push(['warn', `Stores data in the browser (localStorage): ${ls.join(', ')}. It must never hold real personal data`]);
  const inl = (html.match(/<[a-z]+[^>]*\son[a-z]+=["']/gi) || []).length;
  if (inl) found.push(['warn', `${inl} inline event handlers (onload=, onclick=…): they prevent a strict CSP`]);
  add('Security', found.some(h => h[0] === 'fail') ? 'fail' : found.length ? 'warn' : 'ok',
    `External domains: ${external.join(', ') || 'none'}` + (found.length ? '\n  - ' + found.map(h => (h[0] === 'fail' ? '❌ ' : '') + h[1]).join('\n  - ') : ''));
}

// 1f. Vulnerable libraries (retire.js)
const rt = run(path.join(BIN, 'retire'), ['--path', TMP, '--outputformat', 'json', '--exitwith', '0']);
try { const r = JSON.parse(rt.stdout || rt.stderr || '{}'); const v = (r.data || []).flatMap(d => d.results || []).filter(x => x.vulnerabilities?.length);
  add('Libraries', v.length ? 'fail' : 'ok', v.length ? v.map(x => `${x.component} ${x.version}`).join(', ') : 'No libraries with known vulnerabilities (retire.js)'); }
catch { add('Libraries', 'warn', 'retire.js did not return JSON (no connection to its database?)'); }

// ---------- 2. Browser tests ----------
// Server root: the current project root if the file is inside it (so paths like ../assets/… resolve); otherwise the file's folder.
const WEB = ABS.startsWith(ROOT + path.sep) ? ROOT : path.dirname(ABS);
const MIME = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { const f = path.join(WEB, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(WEB)) { s.writeHead(403); s.end(); return; } fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' }); s.end(d); }); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${srv.address().port}/${path.relative(WEB, ABS).split(path.sep).map(encodeURIComponent).join('/')}`;

const DEV = QUICK ? ['iPhone SE (3rd gen)', 'Desktop Chrome'] : ['iPhone SE', 'iPhone SE (3rd gen)', 'iPhone 15 Pro Max', 'Galaxy S24', 'Pixel 7', 'Galaxy A55', 'iPad Mini', 'iPad Pro 11', 'Desktop Chrome', 'Desktop 1920'];
const profile = (n, engine) => { const d = n === 'Desktop 1920' ? { viewport: { width: 1920, height: 1080 } } : { ...devices[n] }; delete d.defaultBrowserType; if (engine === 'firefox') { delete d.isMobile; delete d.hasTouch; } return d; };
const ENGINES = { chromium, firefox, webkit };
const navFails = [], navWarns = [], axeF = new Map(), notStarted = [], tested = [];
let routes = [''];
for (const [en, engine] of Object.entries(ENGINES)) {
  let b; try { b = await engine.launch(launchOpts(en)); } catch (e) { const det = (e.message.match(/\[err\] (?!\*\*\*)(.+)/) || [, e.message.split('\n')[0]])[1]; notStarted.push(`${en} (${det})`); continue; }
  tested.push(en);
  for (const dn of DEV) {
    const ctx = await b.newContext(profile(dn, en)); const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push('JS: ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) errs.push('console: ' + m.text().slice(0, 160)); });
    await p.goto(URL0, { waitUntil: 'load' }); await p.waitForTimeout(400);
    if (en === 'chromium' && dn === DEV[0]) { // hash routes (#/…) found on the page are tested as separate views
      const hs = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="#/"]')].map(a => a.getAttribute('href')))]);
      routes = ['', ...hs].slice(0, QUICK ? 12 : 45);
    }
    await p.screenshot({ path: path.join(SHOTS, `${en}-${dn.replace(/[^\w]+/g, '_')}.png`) });
    for (const r of routes) {
      if (r) { await p.evaluate(h => { location.hash = h; }, r); await p.waitForTimeout(350); }
      const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, h1: document.querySelectorAll('h1').length }));
      if (m.sw > m.w + 1) navFails.push(`${en} · ${dn} · ${r || 'home'}: overflows the width (${m.sw} px of content in ${m.w} px)`);
      if (m.h1 !== 1) navWarns.push(`${en} · ${dn} · ${r || 'home'}: ${m.h1} h1 headings (there should be 1)`);
      const axeHere = en === 'chromium' ? ['iPhone SE (3rd gen)', 'Desktop Chrome', 'iPad Mini'].includes(dn) : dn === DEV[0]; // WebKit: every route on the first device
      if (axeHere) { // Wait for finite animations to end: mid-fade, axe measures false contrast failures
        await p.evaluate(() => Promise.race([Promise.all(document.getAnimations().filter(x => x.effect?.getComputedTiming().endTime !== Infinity).map(x => x.finished.catch(() => {}))), new Promise(r => setTimeout(r, 2500))]));
        const a = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        a.violations.forEach(v => { // group by rule, no cap, so no failure is hidden
          const g = axeF.get(v.id) || { impact: v.impact, help: v.help, routes: new Set(), dev: new Set(), nodes: new Set() };
          g.routes.add(r || 'home'); g.dev.add(`${en} · ${dn}`); v.nodes.forEach(n => g.nodes.add(n.target.join(' ')));
          axeF.set(v.id, g); }); }
    }
    [...new Set(errs)].forEach(e => navFails.push(`${en} · ${dn}: ${e}`));
    await ctx.close();
  }
  // Special checks, once per engine
  const ctx = await b.newContext({ viewport: { width: 640, height: 400 } }); const p = await ctx.newPage(); // ≈ 200 % zoom at 1280 px
  await p.goto(URL0); await p.waitForTimeout(300);
  const z = await p.evaluate(() => document.documentElement.scrollWidth); if (z > 641) navFails.push(`${en} · 200 % zoom: overflows the width (${z} px)`);
  await p.keyboard.press('Tab'); const t1 = await p.evaluate(() => ({ t: document.activeElement.textContent.trim().slice(0, 40), h: document.activeElement.getAttribute('href') }));
  const skip = /skip|main content|saltar|contenido/i.test(t1.t);
  if (en === 'chromium') add('Keyboard', skip ? 'ok' : 'warn', `First Tab: "${t1.t}"${skip ? '' : ' (expected a "Skip to content" link)'}`);
  await ctx.close();
  const c2 = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } }); const p2 = await c2.newPage();
  await p2.goto(URL0); await p2.waitForTimeout(200);
  const anim = [];
  for (const r of routes.slice(1, 6)) { await p2.evaluate(h => { location.hash = h; }, r); await p2.waitForTimeout(60);
    anim.push(await p2.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && (a.effect?.getTiming().duration || 0) > 20).length)); }
  const tot = anim.reduce((a, b) => a + b, 0);
  if (tot) navWarns.push(`${en} · reduced motion on: ${tot} animations keep running`);
  await c2.close(); await b.close();
}
if (!navWarns.some(a => a.includes('reduced motion'))) add('Motion', 'ok', `With "reduce motion" no animation runs (${tested.join(', ')})`);
add('Browsers', navFails.length ? 'fail' : navWarns.length || notStarted.length ? 'warn' : 'ok',
  `${tested.join(' + ')}: ${tested.length} engines × ${DEV.length} devices × ${routes.length} routes` + (notStarted.length ? `\n  - Did not start: ${notStarted.join('; ')}. Covered only by the compatibility analysis` : '') + (navFails.length ? '\n  - ❌ ' + [...new Set(navFails)].slice(0, 25).join('\n  - ❌ ') : '') + (navWarns.length ? '\n  - ' + [...new Set(navWarns)].slice(0, 15).join('\n  - ') : ''));
add('Accessibility', axeF.size ? 'fail' : 'ok', axeF.size ? `${axeF.size} rules fail (grouped):\n  - ` + [...axeF].map(([id, g]) => `${id} (${g.impact}) — ${g.help}\n    · routes (${g.routes.size}): ${[...g.routes].join(', ')}\n    · devices: ${[...g.dev].join('; ')}\n    · elements (${g.nodes.size}): ${[...g.nodes].slice(0, 6).join(' | ')}`).join('\n  - ') : 'axe: 0 WCAG 2.1 and 2.2 level AA failures on every route (Chromium at 3 sizes and WebKit on the first device)');

// ---------- 3. Lighthouse ----------
if (!QUICK) for (const mode of ['mobile', 'desktop']) {
  const j = path.join(TMP, `lh-${mode}.json`);
  const a = [URL0, '--quiet', '--chrome-flags=--headless=new', '--only-categories=performance,accessibility,best-practices,seo', '--output=json', `--output-path=${j}`];
  if (mode === 'desktop') a.push('--preset=desktop');
  // Async on purpose: with spawnSync this process's local server is blocked and Lighthouse never gets the page.
  await new Promise(ok => { const p = spawn(path.join(BIN, 'lighthouse'), a, { cwd: TOOLS, env: { ...process.env, CHROME_PATH: process.env.BROWSER_PATH || chromium.executablePath() }, stdio: 'ignore' });
    const t = setTimeout(() => p.kill('SIGKILL'), 180000); p.on('exit', () => { clearTimeout(t); ok(); }); });
  try { const d = JSON.parse(fs.readFileSync(j, 'utf8')); const s = Object.fromEntries(Object.entries(d.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
    const weak = Object.values(d.audits).filter(x => x.score !== null && x.score < 0.9 && ['binary', 'numeric', 'metricSavings'].includes(x.scoreDisplayMode)).map(x => x.id);
    add('Lighthouse ' + mode, Math.min(...Object.values(s)) >= 90 ? 'ok' : 'warn', `performance ${s.performance} · accessibility ${s.accessibility} · best practices ${s['best-practices']} · SEO ${s.seo} · first contentful paint ${d.audits['first-contentful-paint'].displayValue} · CLS ${d.audits['cumulative-layout-shift'].displayValue}` + (weak.length ? `\n  - to improve: ${weak.slice(0, 8).join(', ')}` : ''));
  } catch { add('Lighthouse ' + mode, 'warn', 'Lighthouse produced no result'); }
}
srv.close();

// ---------- 4. Report ----------
const icon = { ok: '✅', warn: '⚠️', fail: '❌' };
const ver = l => { try { return JSON.parse(fs.readFileSync(path.join(TOOLS, 'node_modules', l, 'package.json'))).version; } catch { return '?'; } };
const md = `# QA report · ${path.basename(ABS)}

Date: ${new Date().toLocaleString(process.env.LOCALE || 'en-US')} · Mode: ${QUICK ? 'quick' : 'full'} · File: \`${file}\`

| Area | Result |
|---|---|
${R.map(r => `| ${r.area} | ${icon[r.level]} ${r.text.split('\n')[0].replace(/\|/g, '/')} |`).join('\n')}

## Details
${R.map(r => `### ${icon[r.level]} ${r.area}\n${r.text}`).join('\n\n')}

## Coverage
- **Real engines:** Chromium (the engine of Chrome, Edge, Samsung Internet and other Chromium-based browsers)${process.env.BROWSER_PATH ? ` via ${path.basename(process.env.BROWSER_PATH)}` : ''}, Firefox and WebKit (Safari's engine), Playwright builds ${ver('playwright-core')}.
- **Emulated devices:** ${DEV.join(', ')} (screen, pixel density, touch and user agent; Firefox without touch).
- **Older versions:** by static analysis against \`${BROWSERS}\`.
- **Tools:** axe ${ver('@axe-core/playwright')}, Lighthouse ${ver('lighthouse')}, html-validate ${ver('html-validate')}, eslint ${ver('eslint')} + no-unsanitized ${ver('eslint-plugin-no-unsanitized')} + compat ${ver('eslint-plugin-compat')}, MDN browser-compat-data ${ver('@mdn/browser-compat-data')}, retire.js ${ver('retire')}.

## Not covered (check by hand)
- Real iPhone Safari and real Android Chrome (virtual keyboard, notch, gestures): needs the Xcode simulator, Android Studio or a physical device.
- Real screen readers (VoiceOver, TalkBack, NVDA): axe finds roughly half of accessibility failures.
- Server security headers (CSP, HSTS): can only be checked once the page is published.
- Visual judgment: look at the screenshots in \`screenshots/\`.
`;
fs.writeFileSync(path.join(OUT, 'report.md'), md); fs.rmSync(TMP, { recursive: true, force: true });
console.log(R.map(r => `${icon[r.level]} ${r.area}: ${r.text.split('\n')[0]}`).join('\n'));
console.log('\nReport: ' + path.relative(ROOT, path.join(OUT, 'report.md')));
process.exit(R.some(r => r.level === 'fail') ? 1 : 0);
