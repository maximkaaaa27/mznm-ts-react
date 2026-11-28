import { useState } from 'react';
import { addEpisodeToRealtimeDB } from '../../../redux/firebase/firebase';
import * as yup from 'yup';
import { IconButton } from '@mui/joy';
import { Formik } from 'formik';
import { AppDialog } from '../../modals/AppDialog';
import { CatalogForm } from '../../form/CatalogForm';
import { FormInput } from '../../form/FormInput';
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
            <FormInput label="linkPic" name="linkPic" />
            <FormInput label="linkVideo" name="linkVideo" />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};
