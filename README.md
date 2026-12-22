# Reading shelf

A reading tracker that installs on a phone from the browser, with a wider layout for laptops. It looks like an early Macintosh desktop. Each book is a moon that lights up as you read, and your notes are pinned to it.

It is plain HTML, CSS and JavaScript with no build step, served by GitHub Pages from the root of `main`.

- `program.js`: the reading program. This is the file to edit for books, dates and questions. `GUIDE.md` explains how.
- `app.js`: the screens and saving. Changes are written to the device first and then sent to Supabase, so the app works offline.
- `config.js`: the Supabase address and its publishable key. The key is public by design. Never put a secret or service-role key here.
- `sw.js`: keeps a copy of the app for offline use. Raise the number in `CACHE` when files are added or removed.
- `supabase.sql`: the one table that the app uses. Row security lets each account read and change only its own rows.

When the same note or book is edited on two devices, the device that syncs last wins. For essays, the other version is kept as a second copy.

The fonts are Literata, under the SIL Open Font License (`fonts/LICENSE-Literata.txt`), and ChicagoFLF, a public-domain typeface by Robin Casady.
