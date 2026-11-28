import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { movieEntry, selectCatalog, showEntry } from '@/entities/catalog';
import { AppDialog, Icon } from '@/shared/ui';
import { filterCatalog } from '../model/filterCatalog';
import { SearchField } from './SearchField';

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const { movies, shows, status } = useSelector(selectCatalog);
  const navigate = useNavigate();
  const matches = query.trim()
    ? filterCatalog([...movies.map(movieEntry), ...shows.map(showEntry)], query)
    : [];

  function close() {
    setQuery('');
    onClose();
  }

  return (
    <AppDialog open={open} onClose={close} title="Поиск по каталогу">
      <form
        className="search-dialog"
        onSubmit={(event) => {
          event.preventDefault();
          if (!query.trim()) return;
          navigate(`/?${new URLSearchParams({ q: query.trim() })}#catalog`);
          close();
        }}
      >
        <SearchField query={query} onChange={setQuery} autoFocus />
        {matches.length > 0 && (
          <ul className="search-results">
            {matches.slice(0, 5).map((entry) => (
              <li key={entry.to}>
                <Link to={entry.to} onClick={close}>
                  <span>
                    {entry.title}
                    <small>
                      {entry.kind === 'movies' ? 'Фильм' : 'Сериал'}
                    </small>
                  </span>
                  <Icon name="arrow" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {query.trim() && matches.length === 0 && (
          <p className="muted" role="status">
            {Object.values(status).includes('loading')
              ? 'Каталог загружается…'
              : Object.values(status).every((item) => item === 'error')
                ? 'Каталог временно недоступен.'
                : 'Ничего не найдено. Попробуйте другое название.'}
          </p>
        )}
        {query.trim() && (
          <button type="submit" className="action action--ink">
            Показать результаты <Icon name="arrow" size={18} />
          </button>
        )}
      </form>
    </AppDialog>
  );
}
