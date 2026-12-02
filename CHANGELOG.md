# Changelog

## 1.1.0 — 2026-12

- Moved to Vercel at an unlisted path on necom.lv, behind a password, with `noindex` everywhere.
- Fixed: the default NECom logo used a relative path (`/necom-1.png`) and showed as a broken image once pasted.
  All logo URLs are now absolute, and saved settings with old or relative logo URLs are migrated automatically.
- Team-ready defaults: name, title, phone and email start empty with placeholders. Reset keeps your own details.
- Copy is blocked until a name is filled in.
- Outlook: fixed `width` attribute on the signature table and borders moved onto a cell.
- "Copy for Gmail" is now "Copy signature", with paste steps for Gmail, Outlook and Apple Mail (EN/LV).
- Checkboxes and other native controls render in light style inside the white panels.
- Added `npm run check` and a GitHub Actions workflow. Removed the unused `favicon.svg`.

## 1.0.x

- v10: cleaner guided tour copy and highlight styling.
- v9: guided product tour over the real interface, EN/LV.
- v8: first-visit intro overlay and help button.
- v7: layout polish, wider editor, responsive preview.
- Earlier: brand presets, custom brand, colour palettes and picker, row presets, banner, desktop/mobile preview,
  stacked or one-line contacts, table-based inline-CSS signature HTML.
