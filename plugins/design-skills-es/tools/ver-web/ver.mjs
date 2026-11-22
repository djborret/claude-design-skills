// See a whole web page: screenshots, a video of the scroll-through and contact sheets to review motion.
// Usage (run from your project root; output goes under ./reports/):
//   node <tools>/ver-web/ver.mjs <url or file.html> [--mobile] [--size 1440x900] [--fps 4] [--click "selector"] [--no-menu]
// Output: reports/ver-web/<name>-<date>/ with video.webm, video.mp4, screenshots/, sheets/ and summary.md
// Optional env: BROWSER_PATH (Chromium-based browser instead of Playwright's Chromium), PYTHON (interpreter with Pillow), LOCALE (default en-US).
// Rule: on sites you don't own or aren't authorized to test, review passively only. This tool only browses like a person.
import { chromium } from 'playwright-core';
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.cwd();
const PY = process.env.PYTHON || 'python3';
const a = process.argv.slice(2);
const has = (...k) => k.some(x => a.includes(x));
const opt = (...k) => { for (const x of k) { const i = a.indexOf(x); if (i >= 0) return a[i + 1]; } return null; };
const WITH_VALUE = ['--size', '--ancho', '--fps', '--click', '--clic'];
const target = a.find((x, i) => !x.startsWith('--') && !WITH_VALUE.includes(a[i - 1]));
if (!target) { console.error('Usage: node ver.mjs <url or file> [--mobile] [--size 1440x900] [--fps 4] [--click "selector"] [--no-menu]'); process.exit(2); }
const url = /^https?:|^file:/.test(target) ? target : 'file://' + path.resolve(target);
const mobile = has('--mobile', '--celular');
const [W, H] = (opt('--size', '--ancho') || (mobile ? '390x844' : '1440x900')).split('x').map(Number);
const FPS = Number(opt('--fps') || 4);
const name = (url.replace(/^file:\/\/.*\//, '').replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'site').slice(0, 40);
const d = new Date(); const pad = n => String(n).padStart(2, '0');
const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}-${pad(d.getMinutes())}`; // local time
const OUT = path.join(ROOT, 'reports/ver-web', `${name}${mobile ? '-mobile' : ''}-${stamp}`);
const SHOTS = path.join(OUT, 'screenshots'); fs.mkdirSync(SHOTS, { recursive: true });
const t0 = Date.now(); const marks = []; const mark = txt => marks.push([((Date.now() - t0) / 1000).toFixed(1), txt]);
let n = 0; const shot = async (p, txt) => { const f = `${String(++n).padStart(2, '0')}-${txt.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.png`; await p.screenshot({ path: path.join(SHOTS, f) }); mark('screenshot ' + f); return f; };

const b = await chromium.launch(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {});
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, locale: process.env.LOCALE || 'en-US',
  recordVideo: { dir: OUT, size: { width: W, height: H } } });
const p = await ctx.newPage(); const errors = [];
p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
mark('open ' + url);
await p.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(e => errors.push('load: ' + e.message.split('\n')[0]));
await shot(p, 'on-load-0s'); // load moment: entrance animations at their start
await p.waitForTimeout(1200); await shot(p, 'loading');
await p.waitForTimeout(4500);

// Cookies: decline if there is a banner (never accept tracking)
for (const t of ['Decline', 'Reject all', 'Reject', 'Only necessary', 'Necessary only', 'Rechazar', 'Rechazar todo', 'Solo necesarias']) {
  const btn = p.getByRole('button', { name: t, exact: true }).first();
  if (await btn.isVisible().catch(() => false)) { await btn.click().catch(() => {}); mark('cookies: ' + t); await p.waitForTimeout(600); break; } }
await shot(p, 'first-screen');

// How it is built: fonts, colors, fixed elements, animations, navigation
const info = await p.evaluate(() => {
  const count = new Map(); const add = (k) => count.set(k, (count.get(k) || 0) + 1);
  const fonts = new Map(); const fixed = [];
  for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (e.childNodes[0]?.nodeType === 3 && e.textContent.trim()) { const f = s.fontFamily.split(',')[0].replace(/"/g, ''); fonts.set(f, 1 + (fonts.get(f) || 0)); add('text ' + s.color); }
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') add('background ' + s.backgroundColor);
    if ((s.position === 'fixed' || s.position === 'sticky') && r.width * r.height > 400) fixed.push(`${s.position} ${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}.${String(e.className).split(' ')[0]} ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}×${Math.round(r.height)}`); }
  const anim = document.getAnimations().map(x => `${x.animationName || x.transitionProperty || x.constructor.name} (${x.effect?.target?.tagName?.toLowerCase()}.${String(x.effect?.target?.className || '').split(' ')[0]}) ${x.effect?.getTiming?.().duration}ms ${x.effect?.getTiming?.().iterations === Infinity ? 'infinite' : ''}`);
  const libs = ['gsap', 'ScrollTrigger', 'Lenis', 'lenis', 'THREE', 'barba', 'Swiper', 'locomotiveScroll', 'anime', 'Lottie', 'lottie'].filter(k => k in window);
  return { title: document.title, height: document.documentElement.scrollHeight,
    fonts: [...fonts].sort((x, y) => y[1] - x[1]).slice(0, 6).map(x => x[0]), colors: [...count].sort((x, y) => y[1] - x[1]).slice(0, 12).map(x => x[0]),
    fixed: [...new Set(fixed)].slice(0, 10), animations: [...new Set(anim)].slice(0, 15), libs,
    links: [...new Set([...document.querySelectorAll('nav a, header a')].map(x => x.textContent.trim()).filter(Boolean))].slice(0, 20) }; });

// Scroll-through with the mouse wheel (triggers scroll animations), one screenshot per screen
mark('scroll start'); let last = -1, still = 0, next = H;
while (still < 12 && Date.now() - t0 < 150000) {
  if (mobile) await p.evaluate(dy => scrollBy(0, dy), 110); else await p.mouse.wheel(0, 110);
  await p.waitForTimeout(110); const y = await p.evaluate(() => Math.round(scrollY));
  still = y === last ? still + 1 : 0; last = y;
  if (y >= next) { await shot(p, `scroll-${y}px`); next += H; } }
mark('scroll end (' + last + ' px)'); await p.waitForTimeout(800); await shot(p, 'end');
await p.evaluate(() => scrollTo(0, 0)); await p.mouse.wheel(0, -50000).catch(() => {}); await p.waitForTimeout(2000);

// Menu: open, screenshot mid-animation and at the end, then close
const clicks = [opt('--click', '--clic')].filter(Boolean);
if (!has('--no-menu', '--sin-menu') && !clicks.length) {
  const sel = await p.evaluate(() => { const c = [...document.querySelectorAll('button, a, [role=button], div, span')].filter(e => { const r = e.getBoundingClientRect(); const t = (e.getAttribute('aria-label') || '') + ' ' + e.className + ' ' + e.id + ' ' + (e.textContent || '').trim().slice(0, 12);
    return r.width > 10 && r.width < 140 && r.height > 10 && r.height < 140 && /burger|hamburg|menu|men[uú]|toggle|nav-?btn/i.test(t) && getComputedStyle(e).visibility !== 'hidden'; });
    const e = c[0]; if (!e) return null; e.setAttribute('data-ver-web', 'menu'); return '[data-ver-web=menu]'; });
  if (sel) clicks.push(sel); }
for (const s of clicks) {
  mark('click ' + s); await p.click(s, { timeout: 4000 }).catch(e => errors.push('click ' + s + ': ' + e.message.split('\n')[0]));
  await p.waitForTimeout(250); await shot(p, 'menu-opening'); await p.waitForTimeout(1600); await shot(p, 'menu-open');
  info.menu = await p.evaluate(() => [...document.querySelectorAll('a')].filter(x => { const r = x.getBoundingClientRect(); return r.width && r.top >= 0 && r.top < innerHeight && getComputedStyle(x).visibility !== 'hidden'; }).map(x => x.textContent.trim()).filter(Boolean).slice(0, 25));
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); await p.click(s, { timeout: 1500 }).catch(() => {}); await p.waitForTimeout(1500); mark('menu closed'); }
const video = p.video(); await ctx.close(); await b.close();
const vid = path.join(OUT, 'video.webm'); fs.renameSync(await video.path(), vid);

// Contact sheets: the video as images labelled with their second, to see the motion
// Needs ffmpeg and Python 3 with Pillow; if either is missing, the rest of the review is still written.
const FR = path.join(OUT, '.frames'); fs.mkdirSync(FR); let sheetsNote = '';
try {
  execFileSync('ffmpeg', ['-v', 'error', '-i', vid, '-vf', `fps=${FPS},scale=480:-2`, path.join(FR, '%04d.png')], { stdio: ['ignore', 'ignore', 'pipe'] });
  execFileSync(PY, ['-I', path.join(HERE, 'sheets.py'), FR, path.join(OUT, 'sheets'), String(FPS)], { stdio: ['ignore', 'ignore', 'pipe'] });
} catch (e) { sheetsNote = ' (skipped: ' + (String(e.stderr || e.message).trim().split('\n').pop()).slice(0, 160) + '; needs ffmpeg and Python 3 with Pillow, or set PYTHON)'; console.error('Contact sheets' + sheetsNote); }
fs.rmSync(FR, { recursive: true, force: true });
try { execFileSync('ffmpeg', ['-v', 'error', '-i', vid, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(OUT, 'video.mp4')], { stdio: 'ignore' }); } catch {}
const sheets = fs.existsSync(path.join(OUT, 'sheets')) ? fs.readdirSync(path.join(OUT, 'sheets')).sort() : [];

const md = `# Visual review: ${info.title || url}

- **Page:** ${url}
- **Viewport:** ${W}×${H}${mobile ? ' (mobile, touch)' : ''} · full page height ${info.height} px
- **Video:** \`video.webm\`${fs.existsSync(path.join(OUT, 'video.mp4')) ? ' and `video.mp4`' : ''} · ${((Date.now() - t0) / 1000).toFixed(0)} s
- **Contact sheets:** ${sheets.length} in \`sheets/\`, at ${FPS} frames per second; each frame shows its second${sheetsNote}
- **Screenshots:** ${fs.readdirSync(SHOTS).length} in \`screenshots/\`

## How it is built
- **Fonts:** ${info.fonts.join(', ') || '—'}
- **Most used colors:** ${info.colors.join(' · ')}
- **Fixed elements while scrolling:** ${info.fixed.length ? '\n' + info.fixed.map(x => '  - ' + x).join('\n') : 'none'}
- **Animation libraries detected:** ${info.libs.join(', ') || 'none visible'}
- **Animations running on load:** ${info.animations.length ? '\n' + info.animations.map(x => '  - ' + x).join('\n') : 'none'}
- **Navigation:** ${info.links.join(' | ') || '—'}
${info.menu ? '- **Open menu shows:** ' + info.menu.join(' | ') : '- **Menu:** no menu button found (use --click "selector")'}

## Video timeline
${marks.map(([s, t]) => `- ${s} s · ${t}`).join('\n')}

## Page errors
${errors.length ? errors.slice(0, 15).map(e => '- ' + e).join('\n') : '- None'}
`;
fs.writeFileSync(path.join(OUT, 'summary.md'), md);
console.log(OUT); console.log(`sheets: ${sheets.length} · screenshots: ${fs.readdirSync(SHOTS).length} · errors: ${errors.length}`);
