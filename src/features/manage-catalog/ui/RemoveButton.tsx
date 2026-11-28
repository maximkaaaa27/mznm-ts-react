import { useState } from 'react';
import { Alert, Button, DialogActions, IconButton, Typography } from '@mui/joy';
import { AppDialog } from '@/shared/ui';
import { Trash } from '@/shared/ui';
import { removeFromRealtimeDB } from '../api/mutations';

export const RemoveButton = ({
  id,
  contentLink,
  recordName,
}: {
  id: string;
  contentLink: string;
  recordName: string;
}) => {
  const [show, setShow] = useState(false);

  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  const confirmRemoval = async () => {
    setFailed(false);
    setPending(true);
    try {
      await removeFromRealtimeDB(contentLink, id);
      setShow(false);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setFailed(false);
    setShow(true);
  };

  return (
    <>
      <IconButton
        type="button"
        color="danger"
        variant="plain"
        aria-label={`Удалить: ${recordName}`}
        onClick={handleShow}
      >
        <Trash />
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Удалить запись?">
        <Typography>
          Из каталога будет удалена запись «{recordName}».
        </Typography>
        {failed && (
          <Alert color="danger" role="alert">
            Не удалось удалить запись.
          </Alert>
        )}
        <DialogActions>
          <Button color="danger" onClick={confirmRemoval} loading={pending}>
            Удалить
          </Button>
          <Button color="neutral" variant="plain" onClick={handleClose}>
            Отмена
          </Button>
        </DialogActions>
      </AppDialog>
    </>
  );
};
