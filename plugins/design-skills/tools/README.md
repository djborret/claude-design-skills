# Tools

Local, offline-friendly tools the skills call. They only browse pages like a normal visitor (no scanners).

| Tool | What it does | Output (under the current directory) |
|---|---|---|
| `qa/qa.mjs <page.html> [--quick]` | HTML validation, JS/CSS compatibility, security patterns, retire.js, Playwright on Chromium/Firefox/WebKit across devices, axe, Lighthouse (skipped with `--quick`) | `reports/qa/<name>-<date>/report.md`, `screenshots/` |
| `ver-web/ver.mjs <page|url> [--mobile] [--size WxH] [--fps 4] [--click "sel"] [--no-menu]` | Screenshots, scroll-through video and contact sheets to review motion | `reports/ver-web/<name>-<date>/summary.md`, `screenshots/01-on-load-0s.png`…, `video.webm`, `video.mp4`, `sheets/` |
| `ver-web/links.mjs <url>…` | Quick link check (status, final URL, title, h1) | console |

Spanish flag aliases also work: `--rapido`, `--celular`, `--ancho`, `--clic`, `--sin-menu`.

## Setup (once)

Requirements: Node.js 20+; for `ver.mjs` also `ffmpeg` and Python 3 with Pillow (`python3 -m pip install pillow`).

```bash
cd <this tools folder>                  # inside a skill: "${CLAUDE_PLUGIN_ROOT}/tools"
npm install                             # exact versions pinned in package.json
npx playwright-core install chromium firefox webkit
```

Run the tools from your project root, so `reports/` is created there:

```bash
node "${CLAUDE_PLUGIN_ROOT}/tools/qa/qa.mjs" pages/demo.html --quick
node "${CLAUDE_PLUGIN_ROOT}/tools/ver-web/ver.mjs" pages/demo.html --mobile
```

Note: when the plugin is installed from a marketplace, Claude Code keeps it in a versioned cache folder; after a plugin update, run the setup again.

## Optional environment variables

| Variable | Effect |
|---|---|
| `BROWSER_PATH` | Use this Chromium-based browser executable instead of Playwright's Chromium (also used by Lighthouse) |
| `PYTHON` | Python interpreter with Pillow for the contact sheets (default `python3`) |
| `LOCALE` | Browser locale for `ver.mjs` and date format in reports (default `en-US`) |

Edit the `BROWSERS` browserslist query at the top of `qa/qa.mjs` to match your audience (default: iOS and Safari 15+, Chrome/Edge 120+, Samsung 24+, Firefox ESR).
