import { useState } from 'react';
import { Alert, Button, DialogActions, IconButton, Typography } from '@mui/joy';
import { AppDialog } from '../modals/AppDialog';
import { Trash } from '../icons/trash';
import { removeFromRealtimeDB } from '../../redux/firebase/firebase';

export const RemoveButton = ({
  id,
  contentLink,
}: {
  id: string;
  contentLink: string;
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
        aria-label="Удалить запись"
        onClick={handleShow}
      >
        <Trash />
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Warning">
        <Typography>Are you sure?</Typography>
        {failed && (
          <Alert color="danger" role="alert">
            Не удалось удалить запись.
          </Alert>
        )}
        <DialogActions>
          <Button color="danger" onClick={confirmRemoval} loading={pending}>
            Yes
          </Button>
          <Button color="neutral" variant="plain" onClick={handleClose}>
            No
          </Button>
        </DialogActions>
      </AppDialog>
    </>
  );
};
