# bickhofe.de – Hinweise für KI-Assistenten

- Astro-Seite, Inhalte auf Deutsch. Peter schreibt Deutsch.
- Projekte liegen als Content Collection in `src/content/projekte/<slug>/index.md` mit Bildern in `images/`. Schema: `src/content.config.ts`. Der Ordnername ist die URL (`/<slug>/`), daher bestehende Ordner nie umbenennen.
- Neues Projekt: Ordner anlegen, Bilder als WebP (max. 2000 px breit) nach `images/`, `index.md` nach dem Muster im README. `order` bestimmt die Position auf der Startseite.
- Titel und Überschriften sind bewusst kleingeschrieben (Stil der Seite).
- Keine großen Videos ins Repo: Videos als URL in `videos:` eintragen (siehe `videoUrl` in `src/config.ts`).
- Keine externen Schriften, Tracker oder Cookies einbauen, ohne die Datenschutzerklärung (`src/pages/datenschutz.md`) anzupassen.
- Vor dem Commit `npm run build` ausführen.
