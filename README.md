# bickhofe.de

Statische Website von Peter Bickhofe, gebaut mit [Astro](https://astro.build). Löst die bisherige WordPress/Elementor-Seite ab.

## Lokal starten

Voraussetzung: Node.js 22 oder neuer.

```bash
npm install
npm run import-media   # einmalig: Projektbilder von der alten Seite holen (siehe unten)
npm run dev            # http://localhost:4321
npm run build          # fertige Seite in dist/
```

## Aufbau

```
src/
  content/projekte/<slug>/index.md   ← ein Projekt (Text + Metadaten)
  content/projekte/<slug>/images/    ← Bilder des Projekts
  pages/index.astro                  ← Startseite (Intro + Projektraster)
  pages/[slug].astro                 ← Vorlage für alle Projektseiten
  pages/impressum.md, datenschutz.md, about.md
  styles/global.css                  ← Farben, Schrift, Abstände (Design-Tokens)
  config.ts                          ← Name, Mail, Social Links, Video-Speicherort
```

Die URLs sind dieselben wie auf der alten Seite (z. B. `/ninja-warrior-vr/`), es braucht also keine Weiterleitungen.

## Neues Projekt anlegen

1. Ordner `src/content/projekte/<url-name>/` anlegen, Bilder nach `images/` legen.
2. `index.md` anlegen:

```markdown
---
title: "ninja warrior vr"          # Name auf Kachel und im Browser-Tab
heading: "ninja warrior vr"        # optional: Überschrift auf der Projektseite
subtitle: "Ninja Warrior in VR"    # Kurzbeschreibung auf der Kachel
date: 2025-05-22
order: 5                           # Position auf der Startseite (klein = weiter oben)
tags: ["iOS", "android", "vr"]
cover: ./images/cover.webp         # Kachelbild
videos: []                         # optional: Video-URLs
youtube: []                        # optional: YouTube-IDs, z. B. ["dqmMUYWnLt0"]
draft: false                       # true = nicht veröffentlichen
---
Beschreibungstext …

![Beschreibung](./images/bild-1.webp)
```

Bilder werden beim Build automatisch verkleinert und in passenden Größen ausgeliefert.

## Bilder aus WordPress importieren (einmalig)

Die Bilder der 31 Projekte stehen in `scripts/media-manifest.json`. Zwei Wege:

- **GitHub:** Actions → „Bilder von WordPress importieren“ → *Run workflow*. Lädt alles, wandelt in WebP und committet ins Repo.
- **Lokal:** `npm run import-media`, danach die neuen Dateien committen.

## Videos

Die Videos sind zu groß fürs Repo (bis 231 MB). Bis der neue Speicherort feststeht, zeigen die Projekte auf die alten WordPress-URLs. Umstellen an einer Stelle: `VIDEO_BASE` in `src/config.ts`.

## Hosting

Eigener Server. `npm run build` erzeugt eine rein statische Seite in `dist/`; deren Inhalt auf den Webserver kopieren. Fehlerseite: `404.html`. Die Videos können später ebenfalls dort liegen (dann `VIDEO_BASE` in `src/config.ts` anpassen).
