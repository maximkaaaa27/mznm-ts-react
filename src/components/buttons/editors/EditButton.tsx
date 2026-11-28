import { useState } from 'react';
import { IconButton } from '@mui/joy';
import { changeCardDB } from '../../../redux/firebase/firebase';
import { Formik } from 'formik';
import { AppDialog } from '../../modals/AppDialog';
import { CatalogForm } from '../../form/CatalogForm';
import { FormInput } from '../../form/FormInput';
import * as yup from 'yup';
import { IContent } from '../../../redux/firebase/interfaces';

export const EditButton = ({
  item,
  contentLink,
}: {
  item: IContent;
  contentLink: string;
}) => {
  const [show, setShow] = useState(false);
  const [writeError, setWriteError] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setWriteError('');
    setShow(true);
  };

  const initialValues = { ...item };

  const editDatabase = async (values: IContent) => {
    setWriteError('');
    try {
      await changeCardDB({
        content: { ...values },
        to: {
          contentLink,
          contentId: item.id,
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

  const schema = yup.object().shape({
    name: yup.string().required(),
    linkPic: yup.string(),
    linkVideo: yup.string(),
    about: yup.string(),
  });

  return (
    <>
      <IconButton
        type="button"
        color="neutral"
        variant="soft"
        aria-label="Изменить"
        onClick={handleShow}
      >
        …
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Изменить">
        <Formik
          validationSchema={schema}
          onSubmit={editDatabase}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Сохранить">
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
