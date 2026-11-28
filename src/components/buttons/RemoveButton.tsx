import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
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
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={handleShow}
      ></button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure?
          {failed && (
            <p role="alert" className="text-danger">
              Не удалось удалить запись.
            </p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={confirmRemoval} disabled={pending}>
            Yes
          </Button>
          <Button variant="secondary" onClick={handleClose}>
            No
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
