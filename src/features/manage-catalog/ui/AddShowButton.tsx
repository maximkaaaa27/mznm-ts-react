import { useState } from 'react';
import { Button } from '@mui/joy';
import { addShowToRealtimeDB } from '../api/mutations';
import { IContentShows } from '@/entities/catalog';
import { Formik } from 'formik';
import { AppDialog } from '@/shared/ui';
import { CatalogForm } from './CatalogForm';
import { FormInput } from '@/shared/ui';
import * as yup from 'yup';

export const AddShowButton = () => {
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
    about: '',
    totalSeasons: 0,
    linkPic: '',
    link: '',
  };

  const addToDatabase = async (values: IContentShows) => {
    setWriteError('');
    try {
      await addShowToRealtimeDB({
        content: { ...values },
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

  const lowEngRegex = /^[a-z]+$/;

  const schema = yup.object().shape({
    name: yup.string().required('Укажите название'),
    nameEng: yup.string(),
    about: yup.string().required('Добавьте описание'),
    linkPic: yup.string().required('Укажите ссылку на обложку'),
    link: yup
      .string()
      .required('Укажите адрес сериала')
      .matches(lowEngRegex, 'Используйте строчные латинские буквы')
      .min(4)
      .max(12),
    totalSeasons: yup.number().integer().min(0),
  });

  return (
    <>
      <Button type="button" onClick={handleShow}>
        Добавить сериал
      </Button>

      <AppDialog open={show} onClose={handleClose} title="Добавить сериал">
        <Formik
          validationSchema={schema}
          onSubmit={(values) => addToDatabase({ ...values, seasons: null })}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Добавить">
            <FormInput label="Название" name="name" />
            <FormInput label="Оригинальное название" name="nameEng" />
            <FormInput label="Информация" name="about" />
            <FormInput
              label="Количество сезонов"
              name="totalSeasons"
              type="number"
            />
            <FormInput
              label="Ссылка на обложку"
              name="linkPic"
              placeholder="linkPic"
            />
            <FormInput
              label="Адрес сериала (4–12 строчных латинских букв)"
              name="link"
              placeholder="link"
            />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};
