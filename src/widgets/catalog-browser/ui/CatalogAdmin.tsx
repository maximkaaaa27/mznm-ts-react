import type { Catalog, CatalogEntry } from '@/entities/catalog';
import {
  AddButton,
  AddShowButton,
  EditButton,
  EditShowBtn,
  RemoveButton,
} from '@/features/manage-catalog';

export function AddCatalogItem({ kind }: { kind: Catalog }) {
  return kind === 'movies' ? (
    <AddButton contentLink="movies/" />
  ) : (
    <AddShowButton />
  );
}

export function ManageCatalogItem({ entry }: { entry: CatalogEntry }) {
  const contentLink = `${entry.kind}/`;
  return (
    <>
      {entry.kind === 'movies' ? (
        <EditButton item={entry.record} contentLink={contentLink} />
      ) : (
        <EditShowBtn item={entry.record} contentLink={contentLink} />
      )}
      <RemoveButton
        id={entry.id}
        recordName={entry.title}
        contentLink={contentLink}
      />
    </>
  );
}
