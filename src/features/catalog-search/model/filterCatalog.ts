import type { CatalogEntry } from '@/entities/catalog';

const normalize = (text: string) =>
  text.toLocaleLowerCase('ru').replaceAll('ё', 'е');

export function filterCatalog(entries: CatalogEntry[], query: string) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);

  return entries.filter((entry) => {
    const text = normalize(
      [entry.title, entry.originalTitle, entry.detail]
        .filter(Boolean)
        .join(' '),
    );
    return terms.every((term) => text.includes(term));
  });
}
