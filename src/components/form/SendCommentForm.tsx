import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as yup from 'yup';
import { Alert, Button, FormControl, FormHelperText, Textarea } from '@mui/joy';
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
    <div className="tw:m-2 tw:flex tw:flex-col tw:justify-center tw:p-4">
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
        {({
          handleSubmit,
          handleChange,
          handleBlur,
          values,
          errors,
          touched,
          isSubmitting,
        }) => {
          const error = touched.textContent ? errors.textContent : undefined;
          return (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="tw:flex tw:flex-col tw:gap-2"
            >
              <div className="tw:flex tw:items-start tw:gap-2 tw:mobile:flex-col">
                <FormControl
                  className="tw:w-1/2 tw:mobile:w-full"
                  error={Boolean(error)}
                  disabled={isSubmitting}
                >
                  <Textarea
                    error={Boolean(error)}
                    minRows={3}
                    name="textContent"
                    placeholder="Leave a comment here"
                    value={values.textContent}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    slotProps={{ textarea: { 'aria-label': 'Комментарий' } }}
                  />
                  {error && <FormHelperText>{error}</FormHelperText>}
                </FormControl>
                <Button type="submit" loading={isSubmitting}>
                  Send
                </Button>
              </div>
              {failed && (
                <Alert color="danger" role="alert">
                  Не удалось отправить комментарий. Попробуйте ещё раз.
                </Alert>
              )}
            </form>
          );
        }}
      </Formik>
      <ThanksCommModal show={modalShow} onHide={() => setModalShow(false)} />
    </div>
  );
}
