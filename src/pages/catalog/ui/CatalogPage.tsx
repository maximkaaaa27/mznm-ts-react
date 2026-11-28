import type { Catalog } from '@/entities/catalog';
import { CatalogBrowser } from '@/widgets/catalog-browser';

export function CatalogPage({ kind }: { kind: Catalog }) {
  return <CatalogBrowser kind={kind} />;
}
