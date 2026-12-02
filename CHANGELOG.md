# Changelog

## 1.3.0 — 2026-12

- NECom signatures now start with the black logo (the light "Minimal" logo was barely visible on white
  email). People still on the old default are moved over once; choosing Minimal again sticks. The Custom
  brand also starts with the black NECom logo.
- Preview emails cleaned up: removed the leftover dog and joke-sender entries from the old preview concept,
  added a sign-off to the lunch email, and smoothed one Latvian sentence.

## 1.2.0 — 2026-12

Redesigned as a plain internal tool.

- Light, neutral interface with automatic dark mode. NECom gold is used only for focus and selection.
- One numbered page (Brand, Your details, Company details, Appearance) replaces the four tabs. Rarely used
  settings (visible rows, banner, custom logo URL) sit under "More options".
- The preview stays in view on desktop, with Copy buttons right under it and the install steps for Gmail,
  Outlook and Apple Mail as tabs. On phones a floating "Preview and copy" shortcut jumps to it.
- Native, keyboard-friendly controls: segmented buttons, switches, a native colour picker and a native select
  replace the custom dropdowns and the RGB popover.
- The guided tour is removed; the page now explains itself. Inline editing inside the preview is removed in
  favour of the form.
- The copy button confirms with a green "Copied" state.
- The preview shows you as the sender.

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
