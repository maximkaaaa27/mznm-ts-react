import { useState } from 'react';
import { addEpisodeToRealtimeDB } from '../api/mutations';
import * as yup from 'yup';
import { IconButton } from '@mui/joy';
import { Formik } from 'formik';
import { AppDialog } from '@/shared/ui';
import { CatalogForm } from './CatalogForm';
import { FormInput } from '@/shared/ui';
import { IContent } from '@/entities/catalog';
import { Plus } from '@/shared/ui';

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
    name: yup.string().required('Укажите название'),
    about: yup.string(),
    linkPic: yup.string(),
    linkVideo: yup.string(),
  });

  return (
    <>
      <IconButton
        type="button"
        color="neutral"
        variant="soft"
        aria-label="Добавить серию"
        onClick={handleShow}
      >
        <Plus />
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Добавить серию">
        <Formik
          validationSchema={schema}
          onSubmit={(values) => addToDatabase({ ...values, id: '' })}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Добавить">
            <FormInput label="Название серии" name="name" />
            <FormInput label="Описание" name="about" />
            <FormInput label="Ссылка на обложку" name="linkPic" />
            <FormInput label="Ссылка на видео" name="linkVideo" />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};
