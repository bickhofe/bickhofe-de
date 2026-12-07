import { getCollection } from 'astro:content';

/** Alle veröffentlichten Projekte, sortiert nach `order` (danach neueste zuerst). */
export async function getProjekte() {
  return (await getCollection('projekte', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

/** Anzahl Projekte je Kategorie, für die Filterleiste. */
export function countByCategory(projekte: Awaited<ReturnType<typeof getProjekte>>) {
  const counts: Record<string, number> = {};
  for (const p of projekte) for (const c of p.data.categories) counts[c] = (counts[c] ?? 0) + 1;
  return counts;
}
