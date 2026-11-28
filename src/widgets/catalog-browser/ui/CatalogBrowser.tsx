import { lazy, Suspense } from 'react';
import './catalog.css';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  MediaCard,
  movieEntry,
  selectCatalog,
  showEntry,
} from '@/entities/catalog';
import type { Catalog } from '@/entities/catalog';
import { selectUser } from '@/entities/session';
import { SearchField, filterCatalog } from '@/features/catalog-search';
import { EmptyState, Icon, LoadState } from '@/shared/ui';

const AddCatalogItem = lazy(() =>
  import('./CatalogAdmin').then((module) => ({
    default: module.AddCatalogItem,
  })),
);
const ManageCatalogItem = lazy(() =>
  import('./CatalogAdmin').then((module) => ({
    default: module.ManageCatalogItem,
  })),
);

const filters = [
  { value: 'all', label: 'Всё', icon: 'grid' },
  { value: 'movies', label: 'Фильмы', icon: 'film' },
  { value: 'shows', label: 'Сериалы', icon: 'tv' },
] as const;

export function CatalogBrowser({ kind }: { kind?: Catalog }) {
  const { movies, shows, status } = useSelector(selectCatalog);
  const { isAdmin } = useSelector(selectUser);
  const [params] = useSearchParams();
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const query = params.get('q') ?? '';
  const type = params.get('type');
  const selected =
    kind ?? (type === 'movies' || type === 'shows' ? type : 'all');
  const statuses =
    selected === 'all' ? [status.movies, status.shows] : [status[selected]];
  const unavailable = statuses.every((item) => item === 'error');
  const loading = statuses.includes('loading');

  const moviesToShow = selected === 'shows' ? [] : movies.map(movieEntry);
  const showsToShow = selected === 'movies' ? [] : shows.map(showEntry);
  const results = filterCatalog([...moviesToShow, ...showsToShow], query);
  const heading =
    kind === 'movies' ? 'Фильмы' : kind === 'shows' ? 'Сериалы' : 'Каталог';

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    navigate(
      { pathname, search: next.toString(), hash },
      { replace: true, preventScrollReset: true },
    );
  }

  const Heading = kind ? 'h1' : 'h2';

  return (
    <section
      id="catalog"
      tabIndex={-1}
      className={kind ? 'catalog route-catalog' : 'catalog'}
      aria-labelledby="catalog-title"
    >
      <div className="catalog__heading">
        <div>
          <Heading id="catalog-title">{heading}</Heading>
          {kind && <p className="muted">В авторской озвучке MZNM Studio</p>}
        </div>
        {kind && isAdmin && (
          <Suspense fallback={null}>
            <AddCatalogItem kind={kind} />
          </Suspense>
        )}
      </div>

      <div className="catalog__toolbar">
        {!kind && (
          <div className="catalog-filters" role="group" aria-label="Тип записи">
            {filters.map(({ value, label, icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={selected === value}
                onClick={() =>
                  updateParam('type', value === 'all' ? '' : value)
                }
              >
                <Icon name={icon} size={17} /> {label}
              </button>
            ))}
          </div>
        )}
        <SearchField
          query={query}
          onChange={(value) => updateParam('q', value)}
        />
      </div>

      {results.length > 0 ? (
        <>
          <span className="sr-only" role="status">
            Найдено записей: {results.length}
          </span>
          <div className="media-grid">
            {results.map((entry) => (
              <MediaCard
                key={entry.to}
                title={entry.title}
                image={entry.image}
                fallbackImage={entry.fallbackImage}
                to={entry.to}
                label={entry.kind === 'movies' ? 'Фильм' : 'Сериал'}
                detail={[entry.originalTitle, entry.detail]
                  .filter(Boolean)
                  .join(' · ')}
                actions={
                  kind &&
                  isAdmin && (
                    <Suspense fallback={null}>
                      <ManageCatalogItem entry={entry} />
                    </Suspense>
                  )
                }
              />
            ))}
          </div>
          {statuses.includes('error') && (
            <p className="muted catalog__notice" role="status">
              Часть каталога временно недоступна.
            </p>
          )}
        </>
      ) : loading ? (
        <LoadState status="loading" />
      ) : unavailable ? (
        <LoadState status="error" />
      ) : (
        <EmptyState
          title={query ? 'Ничего не найдено' : 'Здесь пока нет записей'}
          description={
            query
              ? 'Попробуйте другое название или очистите поиск.'
              : 'Новые записи появятся здесь после публикации.'
          }
          action={
            query && (
              <button
                type="button"
                className="action action--outline"
                onClick={() => updateParam('q', '')}
              >
                Очистить поиск
              </button>
            )
          }
        />
      )}
    </section>
  );
}
