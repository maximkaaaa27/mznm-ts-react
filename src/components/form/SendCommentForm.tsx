import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as yup from 'yup';
import { Button, Form } from 'react-bootstrap';
import { ThanksCommModal } from '../modals/ThanksCommModal';
import { addCommentToDB } from '../../redux/firebase/firebase';

const schema = yup.object({
  textContent: yup
    .string()
    .trim()
    .required('Введите комментарий')
    .max(2000, 'Максимум 2000 символов'),
});

export function SendCommentForm({
  userName,
  userPic,
  contentPath,
}: {
  userName: string;
  userPic: string;
  contentPath: string;
}) {
  const [modalShow, setModalShow] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!modalShow) return;
    const timer = setTimeout(() => setModalShow(false), 3000);
    return () => clearTimeout(timer);
  }, [modalShow]);

  return (
    <div className="comment_send">
      <Formik
        initialValues={{ textContent: '' }}
        validationSchema={schema}
        onSubmit={async ({ textContent }, { resetForm }) => {
          setFailed(false);
          try {
            await addCommentToDB(contentPath, {
              textContent: textContent.trim(),
              userName,
              userPic,
              date: Date.now(),
            });
            resetForm();
            setModalShow(true);
          } catch {
            setFailed(true);
          }
        }}
      >
        {({ handleSubmit, handleChange, values, errors, isSubmitting }) => (
          <Form noValidate onSubmit={handleSubmit}>
            <Form.Group
              className="comment_send__field"
              controlId="comment-text"
            >
              <Form.Control
                as="textarea"
                disabled={isSubmitting}
                aria-label="Комментарий"
                placeholder="Leave a comment here"
                name="textContent"
                value={values.textContent}
                onChange={handleChange}
                isInvalid={!!errors.textContent}
              />
              <Form.Control.Feedback type="invalid">
                {errors.textContent}
              </Form.Control.Feedback>
              {failed && (
                <p role="alert" className="text-danger">
                  Не удалось отправить комментарий. Попробуйте ещё раз.
                </p>
              )}
              <Button
                className="comment_send__field__submit-btn"
                type="submit"
                variant="info"
                disabled={isSubmitting}
              >
                Send
              </Button>
            </Form.Group>
          </Form>
        )}
      </Formik>
      <ThanksCommModal show={modalShow} onHide={() => setModalShow(false)} />
    </div>
  );
}
