// Quick link check: opens each URL like a normal visitor and prints status, final URL, title and first h1.
// Usage: node links.mjs <url> [url…]   Optional env: BROWSER_PATH (Chromium-based browser executable).
import { chromium } from 'playwright-core';
const b = await chromium.launch(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {});
for (const u of process.argv.slice(2)) {
  const p = await b.newPage();
  try {
    const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await p.waitForTimeout(6000);
    const h1 = await p.$eval('h1', x => x.textContent.trim()).catch(() => '');
    console.log(r?.status(), '|', p.url().slice(0, 90), '|', (await p.title()).slice(0, 60), '| h1:', h1.slice(0, 60));
  } catch (e) { console.log('ERROR', u.slice(0, 80), e.message.split('\n')[0]); }
  await p.close();
}
await b.close();
