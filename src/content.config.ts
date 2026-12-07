import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './config';

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

// Ein Projekt = ein Ordner unter src/content/projekte/<slug>/ mit index.md und images/.
// Der Ordnername ist die URL: src/content/projekte/ninja-warrior-vr/ -> /ninja-warrior-vr/
const projekte = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projekte',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // Name in Übersicht und Browser-Tab
      heading: z.string().optional(), // Überschrift auf der Projektseite (Standard: title)
      subtitle: z.string(), // Kurzbeschreibung auf der Kachel
      date: z.coerce.date(),
      order: z.number().default(999), // Reihenfolge auf der Startseite (klein = weiter oben)
      categories: z.array(z.enum(categorySlugs)).min(1), // visuals, motion, games, web, installationen, vr-ar
      tags: z.array(z.string()).default([]),
      cover: image().optional(), // Kachelbild
      videos: z.array(z.string()).default([]), // Video-URLs (siehe src/config.ts: videoUrl)
      youtube: z.array(z.string()).default([]), // YouTube-IDs
      codepen: z.string().url().optional(),
      draft: z.boolean().default(false), // true = wird nicht veröffentlicht
    }),
});

export const collections = { projekte };
