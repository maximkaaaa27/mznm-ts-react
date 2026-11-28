import { Alert, Spinner } from 'react-bootstrap';
import { BadPath } from '../../pages/BadPath';

export function CatalogStatus({ status, missing = false }: {
  status: 'loading' | 'ready' | 'error';
  missing?: boolean;
}) {
  if (status === 'loading') {
    return <Spinner animation="grow" variant="secondary" role="status" aria-label="Загрузка" />;
  }
  if (status === 'error') {
    return <Alert variant="danger">Не удалось загрузить каталог. Обновите страницу и попробуйте снова.</Alert>;
  }
  return missing ? <BadPath /> : null;
}
