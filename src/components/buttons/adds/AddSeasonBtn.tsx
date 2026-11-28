import React, { useState } from 'react';
import { addSeasonToRealtimeDB } from '../../../redux/firebase/firebase';
import * as yup from 'yup';
import { Plus } from '../../icons/plus';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { Formik } from 'formik';

export const AddSeasonBtn = ({
  id,
  totalSeasons,
}: {
  id: string;
  totalSeasons: number;
}) => {
  const [show, setShow] = useState(false);
  const [writeError, setWriteError] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setWriteError('');
    setShow(true);
  };
  const initialValues = {
    seasonNumber: 0,
    year: '',
  };

  const addToDatabase = async ({
    ...values
  }: {
    seasonNumber: number;
    year: string;
  }) => {
    setWriteError('');
    try {
      await addSeasonToRealtimeDB({
        content: { ...values, seasonId: '' },
        id,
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
    seasonNumber: yup.number().integer().positive().required(),
    year: yup.string(),
  });

  return (
    <>
      <div className="btn" onClick={handleShow}>
        <Plus />
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title> Добавить сезон</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Formik
            validationSchema={schema}
            onSubmit={(values) => addToDatabase({ ...values })}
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
                    <Form.Label> № сезона: </Form.Label>
                    {!totalSeasons ? (
                      <Form.Control
                        type="number"
                        name="seasonNumber"
                        value={values.seasonNumber}
                        onChange={handleChange}
                        isValid={touched.seasonNumber && !errors.seasonNumber}
                      />
                    ) : (
                      <Form.Select
                        aria-label="Select season"
                        name="seasonNumber"
                        value={values.seasonNumber}
                        onChange={handleChange}
                      >
                        <option value={0} disabled>
                          Seasons
                        </option>
                        {Array(Number(totalSeasons))
                          .fill('Season')
                          .map((item, index) => (
                            <option key={item + index} value={++index}>
                              {item + ' ' + index++}
                            </option>
                          ))}
                      </Form.Select>
                    )}
                    <Form.Control.Feedback> Ништяк </Form.Control.Feedback>
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} controlId="validationFormik02">
                    <Form.Label> Год: </Form.Label>
                    <Form.Control
                      type="text"
                      name="year"
                      value={values.year}
                      onChange={handleChange}
                      isValid={touched.year && !errors.year}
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
