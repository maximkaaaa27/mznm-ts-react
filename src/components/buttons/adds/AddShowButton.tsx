import { useState } from 'react';
import { IconButton } from '@mui/joy';
import { addShowToRealtimeDB } from '../../../redux/firebase/firebase';
import { IContentShows } from '../../../redux/firebase/interfaces';
import { Formik } from 'formik';
import { AppDialog } from '../../modals/AppDialog';
import { CatalogForm } from '../../form/CatalogForm';
import { FormInput } from '../../form/FormInput';
import * as yup from 'yup';
import { Plus } from '../../icons/plus';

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
    name: yup.string().required(),
    nameEng: yup.string(),
    about: yup.string().required(),
    linkPic: yup.string().required(),
    link: yup
      .string()
      .required()
      .matches(lowEngRegex, 'Only low English letters')
      .min(4)
      .max(12),
    totalSeasons: yup.number().integer().min(0),
  });

  return (
    <>
      <IconButton
        type="button"
        color="neutral"
        variant="soft"
        aria-label="Добавить сериал"
        onClick={handleShow}
      >
        <Plus />
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Добавить сериал">
        <Formik
          validationSchema={schema}
          onSubmit={(values) => addToDatabase({ ...values, seasons: null })}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Добавить">
            <FormInput label="Название" name="name" />
            <FormInput label="Оригинальное название (eng)" name="nameEng" />
            <FormInput label="Информация" name="about" />
            <FormInput
              label="Количество сезонов"
              name="totalSeasons"
              type="number"
            />
            <FormInput
              label="Link for image"
              name="linkPic"
              placeholder="linkPic"
            />
            <FormInput
              label="Link (4–12 lowercase English letters)"
              name="link"
              placeholder="link"
            />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};
