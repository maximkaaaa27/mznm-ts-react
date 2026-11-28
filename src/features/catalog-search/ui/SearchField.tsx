import { Icon } from '@/shared/ui';
import './search.css';

export function SearchField({
  query,
  onChange,
  autoFocus,
}: {
  query: string;
  onChange: (query: string) => void;
  autoFocus?: boolean;
}) {
  return (
    <div className="search-field">
      <Icon name="search" size={19} />
      <input
        type="search"
        aria-label="Поиск по названию"
        placeholder="Поиск по названию"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        autoFocus={autoFocus}
      />
      {query && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Очистить поиск"
        >
          <Icon name="close" size={17} />
        </button>
      )}
    </div>
  );
}
