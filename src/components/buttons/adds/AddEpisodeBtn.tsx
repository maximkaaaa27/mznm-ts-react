import React, { useState } from 'react';
import { addEpisodeToRealtimeDB } from '../../../redux/firebase/firebase';
import * as yup from 'yup';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { Formik } from 'formik';
import { IContent } from '../../../redux/firebase/interfaces';
import { Plus } from '../../icons/plus';

export const AddEpisodeBtn = ({
  link,
  season,
}: {
  link: string;
  season: string;
}) => {
  const [show, setShow] = useState(false);
  const [writeError, setWriteError] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setWriteError('');
    setShow(true);
  };

  const initialValues = {
    name: '',
    nameEng: '',
    year: '',
    about: '',
    linkPic: '',
    linkVideo: '',
  };

  const addToDatabase = async ({ ...values }: IContent) => {
    setWriteError('');
    try {
      await addEpisodeToRealtimeDB({
        content: { ...values },
        link,
        season,
      });

      handleClose();
    } catch (error) {
      setWriteError(
        error instanceof Error
          ? error.message
          : 'Не удалось сохранить изменения.',
      );
    }
  };

  const schema = yup.object().shape({
    name: yup.string().required(),
    about: yup.string(),
    linkPic: yup.string(),
    linkVideo: yup.string(),
  });

  return (
    <>
      <div style={{ cursor: 'pointer' }} onClick={handleShow}>
        <Plus />
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title> Добавить серию</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Formik
            validationSchema={schema}
            onSubmit={(values) => addToDatabase({ ...values, id: '' })}
            initialValues={initialValues}
          >
            {({
              isSubmitting,
              handleSubmit,
              handleChange,
              handleBlur,
              values,
              touched,
              isValid,
              errors,
            }) => (
              <Form noValidate onSubmit={handleSubmit}>
                {writeError && (
                  <p role="alert" className="text-danger">
                    {writeError}
                  </p>
                )}

                <Row className="mb-3">
                  <Form.Group as={Col} controlId="validationFormik01">
                    <Form.Label> Название серии: </Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      isValid={touched.name && !errors.name}
                    />
                    <Form.Control.Feedback> Ништяк </Form.Control.Feedback>
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} controlId="validationFormik02">
                    <Form.Label> Описание: </Form.Label>
                    <Form.Control
                      type="text"
                      name="about"
                      value={values.about}
                      onChange={handleChange}
                      isValid={touched.about && !errors.about}
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} controlId="validationFormik02">
                    <Form.Label> linkPic: </Form.Label>
                    <Form.Control
                      type="text"
                      name="linkPic"
                      value={values.linkPic}
                      onChange={handleChange}
                      isValid={touched.linkPic && !errors.linkPic}
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} controlId="validationFormik02">
                    <Form.Label> linkVideo: </Form.Label>
                    <Form.Control
                      type="text"
                      name="linkVideo"
                      value={values.linkVideo}
                      onChange={handleChange}
                      isValid={touched.linkVideo && !errors.linkVideo}
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                </Row>

                <Button type="submit" disabled={isSubmitting} variant="info">
                  {' '}
                  Добавить
                </Button>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>
    </>
  );
};
