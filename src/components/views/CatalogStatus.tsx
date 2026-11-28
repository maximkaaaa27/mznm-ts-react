import { Alert, CircularProgress } from '@mui/joy';
import { BadPath } from '../../pages/BadPath';

export function CatalogStatus({
  status,
  missing = false,
}: {
  status: 'loading' | 'ready' | 'error';
  missing?: boolean;
}) {
  if (status === 'loading') {
    return <CircularProgress size="sm" color="neutral" aria-label="Загрузка" />;
  }
  if (status === 'error') {
    return (
      <Alert color="danger" role="alert">
        Не удалось загрузить каталог. Обновите страницу и попробуйте снова.
      </Alert>
    );
  }
  return missing ? <BadPath /> : null;
}
