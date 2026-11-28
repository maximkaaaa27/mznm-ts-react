import { Link } from 'react-router-dom';
import { paths } from '@/shared/config';
import { EmptyState, Icon } from '@/shared/ui';

export function NotFoundPage() {
  return (
    <div className="standalone-state">
      <h1>Страница не найдена</h1>
      <EmptyState
        title="Этот адрес больше не доступен"
        description="В каталоге можно найти другие фильмы и сериалы."
        action={
          <Link className="action action--ink" to={paths.home}>
            <Icon name="back" size={18} /> На главную
          </Link>
        }
      />
    </div>
  );
}
