# CrownEarn

A task and rewards web app (installable PWA). Members finish tasks and offerwall offers, collect points,
invite friends, join lucky draws and withdraw money. The owner runs everything from an admin panel.

* **Frontend:** plain HTML, CSS and JavaScript, hosted as static files (GitHub Pages today). No build step.
* **Backend:** [Supabase](https://supabase.com) (PostgreSQL with row level security, Auth, Storage, two Edge Functions).
* **Live site:** https://crownearn.github.io/CrownEarn/  ·  **Admin:** https://crownearn.github.io/CrownEarn/admin.html

## Repository map

| Path | What it is |
|---|---|
| `index.html`, `themes.js`, `chat.js`, `sfx.js`, `core.js`, `lucky.js`, `home.js`, `lang.js`, `notify.js`, `branding.js`, `alerts-ui.js`, `terms-default.js`, `ui-patch.js`, `features.js`, `boot.js`, `offers.js`, `editor.js`, `theme.css` | The member app (one script per topic, see `docs/ARCHITECTURE.md`) |
| `admin.html`, `admin-*.js` | The admin panel (one script per topic; `admin-extras.js` = Report tab, offerwall partners, 2FA; it shares `themes.js` and `terms-default.js` with the app) |
| `sw.js`, `manifest.json`, `icon-*.png`, `logo-mark.svg` | PWA: offline shell, install icon |
| `supabase/security_fixes.sql` | The whole database: run it once in the Supabase SQL editor. Safe to run again |
| `supabase/functions/` | Source of the two Edge Functions (push notifications, offerwall postback) |
| `tests/` | Browser tests (Playwright). `npm install && npm test` |
| `.github/workflows/` | `tests.yml` (tests on every push) and `backup.yml` (encrypted nightly database backup) |
| `_headers` | Security headers for hosts that support them (Cloudflare Pages, Netlify) |
| `docs/` | Architecture, security notes, backup and hosting guides |

## Deploying a change

1. Upload the changed files to the repo (same folder structure).
2. If `supabase/security_fixes.sql` changed, paste the whole file into Supabase > SQL Editor and press Run.
3. Wait one minute, open the site, and reload once. The service worker updates itself.
4. Bump the version number of the changed file in its `<script src="….js?v=NN">` line in `index.html` (and in the `SHELL` list in `sw.js`) whenever a script file changes, so phones fetch the new file.

## Running the tests

```
npm install
npx playwright install chromium
npm test            # everything
npm test -- admin   # only the scenarios with "admin" in the file name
```

The tests open the real pages with a mocked Supabase, so they need no internet and touch no real data.
See `tests/README.md`.

## More

* How the code is organised: `docs/ARCHITECTURE.md`
* What protects the site and what to keep secret: `docs/SECURITY.md`
* Backups: `docs/BACKUP.md` · Free hosting with security headers: `docs/MOVE-TO-CLOUDFLARE-PAGES.md`
