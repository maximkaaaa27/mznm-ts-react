import { useState } from 'react';
import { IconButton } from '@mui/joy';
import { addToRealtimeDB } from '../../../redux/firebase/firebase';
import { Formik } from 'formik';
import { AppDialog } from '../../modals/AppDialog';
import { CatalogForm } from '../../form/CatalogForm';
import { FormInput } from '../../form/FormInput';
import * as yup from 'yup';
import { IContent } from '../../../redux/firebase/interfaces';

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
    name: yup.string().required(),
    nameEng: yup.string().matches(engRegex, 'Only English letters'),
    year: yup.string(),
    about: yup.string().required().min(15, 'меньше 15 символов'),
    linkPic: yup.string().required(),
    linkVideo: yup.string().required(),
  });

  return (
    <>
      <IconButton
        type="button"
        color="neutral"
        variant="soft"
        aria-label="Добавить фильм"
        onClick={handleShow}
      >
        +
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Добавить фильм">
        <Formik
          validationSchema={schema}
          onSubmit={addToDatabase}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Добавить">
            <FormInput label="Название" name="name" />
            <FormInput label="Оригинальное название (eng)" name="nameEng" />
            <FormInput label="Год" name="year" />
            <FormInput label="Информация" name="about" />
            <FormInput
              label="videoOkID"
              name="linkVideo"
              placeholder="videoOkId"
            />
            <FormInput
              label="Link for image"
              name="linkPic"
              placeholder="linkPic"
            />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};
