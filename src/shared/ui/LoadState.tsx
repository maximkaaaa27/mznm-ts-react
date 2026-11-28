import { CircularProgress } from '@mui/joy';
import type { ReactNode } from 'react';
import { Icon } from './Icon';

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <Icon name="film" size={24} />
      </span>
      <strong>{title}</strong>
      <p>{description}</p>
      {action}
    </div>
  );
}

export function LoadState({ status }: { status: 'loading' | 'error' }) {
  if (status === 'loading') {
    return (
      <div className="load-state" role="status">
        <CircularProgress size="sm" /> Загрузка каталога…
      </div>
    );
  }
  return (
    <div role="alert">
      <EmptyState
        title="Не удалось загрузить каталог"
        description="Проверьте подключение и попробуйте ещё раз."
        action={
          <button
            className="action action--outline"
            type="button"
            onClick={() => window.location.reload()}
          >
            Повторить
          </button>
        }
      />
    </div>
  );
}
