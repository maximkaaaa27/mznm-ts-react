import {
  beavisMovieArtwork,
  beavisSeriesArtwork,
  heroArtwork,
  officeArtwork,
} from '@/shared/assets';
import { paths } from '@/shared/config';
import type { IContent, IContentShows } from './types';

type EntryBase = {
  id: string;
  title: string;
  originalTitle?: string;
  detail?: string;
  image?: string;
  fallbackImage?: string;
  to: string;
};

export type CatalogEntry = EntryBase &
  (
    | { kind: 'movies'; record: IContent }
    | { kind: 'shows'; record: IContentShows }
  );

function artwork(record: IContent | IContentShows, kind: 'movies' | 'shows') {
  const title =
    `${record.name ?? ''} ${record.nameEng ?? ''}`.toLocaleLowerCase('ru');
  if (kind === 'movies' && /trainspotting|на игле/.test(title))
    return heroArtwork;
  if (/beavis|бивис/.test(title))
    return kind === 'movies' ? beavisMovieArtwork : beavisSeriesArtwork;
  if (kind === 'shows' && /the office|офис/.test(title)) return officeArtwork;
  return undefined;
}

export function movieEntry(record: IContent): CatalogEntry {
  return {
    id: record.id,
    kind: 'movies',
    title: record.name,
    originalTitle: record.nameEng,
    detail: record.year || undefined,
    image: record.linkPic,
    fallbackImage: artwork(record, 'movies'),
    to: paths.movie(record.id),
    record,
  };
}

export function showEntry(record: IContentShows): CatalogEntry {
  const seasons =
    Object.keys(record.seasons ?? {}).length || Number(record.totalSeasons);
  const plural = new Intl.PluralRules('ru').select(seasons);
  const label =
    plural === 'one' ? 'сезон' : plural === 'few' ? 'сезона' : 'сезонов';

  return {
    id: record.link,
    kind: 'shows',
    title: record.name,
    originalTitle: record.nameEng,
    detail: seasons > 0 ? `${seasons} ${label}` : undefined,
    image: record.linkPic,
    fallbackImage: artwork(record, 'shows'),
    to: paths.show(record.link),
    record,
  };
}
