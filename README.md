# NECom Email Signature Lab

Internal tool for building NECom and event-branded email signatures for Gmail, Outlook and Apple Mail.
Plain static files (`public/`), no build step.

- **App:** `https://www.necom.lv/lab-7k4q2/` (unlisted, password protected, `noindex`)
- **Password:** Vercel → project `signature-lab` → Settings → Environment Variables → `SIGNATURE_LAB_PASSWORD`.
  Changing it signs everyone out.

## How it is hosted

```text
www.necom.lv/lab-7k4q2/*  ──rewrite (necom.lv Vercel project routing rule)──▶  signature-lab Vercel project
                                                                                  ├─ middleware.js  password gate (app only)
                                                                                  └─ public/        static files
```

- `middleware.js` asks for the password before serving HTML, JS and CSS. **Images are never gated**: every pasted
  signature loads its logo from `https://www.necom.lv/lab-7k4q2/<file>.png`, so those URLs must stay public forever.
- `vercel.json` maps `/lab-7k4q2/*` to `public/`, adds `X-Robots-Tag: noindex` everywhere and caches PNGs.
- There is deliberately no `robots.txt` entry: listing the path there would advertise it.

### Old Cloudflare host

Signatures made before v1.1 load logos from `https://signature-lab.necom.workers.dev/<file>.png`.
Keep that Worker deployed (`npm run deploy:cloudflare`, config in `wrangler.toml`). On Cloudflare, `public/_redirects`
sends the old app page to the new address while the images keep working.

## Rules that keep signatures from breaking

1. Never rename or delete a PNG in `public/`. Add new files instead.
2. Logo URLs in `public/app.js` always go through `asset("file.png")`, which builds an absolute URL from `ASSET_BASE`.
3. If the app path ever changes, update `APP_PATH` in `public/app.js`, `middleware.js`, `vercel.json`,
   `public/index.html`, `public/_redirects` and the necom.lv routing rule, and keep the old path serving images.

`npm run check` (also run by GitHub Actions on every push) verifies the logo files exist, logo URLs are absolute,
and the path is consistent everywhere.

## Local development

```bash
npm install
npx vercel dev
```

Set `SIGNATURE_LAB_PASSWORD` in `.env.local` for `vercel dev`. Open `http://localhost:3000/lab-7k4q2/`.
Note that the preset logos load from production (`ASSET_BASE`).

## Files

```text
public/
  index.html      markup
  styles.css      app styles
  app.js          presets, translations (EN/LV), UI rendering, signature HTML builder, clipboard
  *.png           logos used by pasted signatures (never rename)
  _headers        Cloudflare headers (old host)
  _redirects      Cloudflare redirect to the new address (old host)
middleware.js     Vercel password gate
vercel.json       Vercel static hosting config
scripts/check.mjs guardrails
wrangler.toml     Cloudflare Worker for the old host
```

See `CHANGELOG.md` for history.
