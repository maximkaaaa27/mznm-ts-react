import { useState } from 'react';
import { Button } from '@mui/joy';
import { addToRealtimeDB } from '../api/mutations';
import { Formik } from 'formik';
import { AppDialog } from '@/shared/ui';
import { CatalogForm } from './CatalogForm';
import { FormInput } from '@/shared/ui';
import * as yup from 'yup';
import { IContent } from '@/entities/catalog';

export const AddButton = ({ contentLink }: { contentLink: string }) => {
  const [show, setShow] = useState(false);
  const [writeError, setWriteError] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setWriteError('');
    setShow(true);
  };
  const initialValues: IContent = {
    id: '',
    name: '',
    nameEng: '',
    year: '',
    about: '',
    linkPic: '',
    linkVideo: '',
    comments: {},
  };

  const addToDatabase = async (values: IContent) => {
    setWriteError('');
    try {
      await addToRealtimeDB({
        content: {
          id: '', //not use
          name: values.name,
          nameEng: values.nameEng,
          year: values.year,
          about: values.about,
          linkPic: values.linkPic,
          linkVideo: values.linkVideo,
          comments: initialValues.comments,
        },
        to: {
          contentId: '', //not use
          contentLink,
        },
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
  const engRegex = /^[A-z]+$/;

  const schema = yup.object().shape({
    name: yup.string().required('Укажите название'),
    nameEng: yup.string().matches(engRegex, 'Используйте латинские буквы'),
    year: yup.string(),
    about: yup
      .string()
      .required('Добавьте описание')
      .min(15, 'меньше 15 символов'),
    linkPic: yup.string().required('Укажите ссылку на обложку'),
    linkVideo: yup.string().required('Укажите ссылку на видео'),
  });

  return (
    <>
      <Button type="button" onClick={handleShow}>
        Добавить фильм
      </Button>

      <AppDialog open={show} onClose={handleClose} title="Добавить фильм">
        <Formik
          validationSchema={schema}
          onSubmit={addToDatabase}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Добавить">
            <FormInput label="Название" name="name" />
            <FormInput label="Оригинальное название" name="nameEng" />
            <FormInput label="Год" name="year" />
            <FormInput label="Информация" name="about" />
            <FormInput
              label="Ссылка на видео"
              name="linkVideo"
              placeholder="videoOkId"
            />
            <FormInput
              label="Ссылка на обложку"
              name="linkPic"
              placeholder="linkPic"
            />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};
