import { useState } from 'react';
import { IconButton } from '@mui/joy';
import { changeShowCardDB } from '../../../redux/firebase/firebase';
import { Formik } from 'formik';
import { AppDialog } from '../../modals/AppDialog';
import { CatalogForm } from '../../form/CatalogForm';
import { FormInput } from '../../form/FormInput';
import * as yup from 'yup';
import { IContentShows } from '../../../redux/firebase/interfaces';

export const EditShowBtn = ({
  item,
  contentLink,
}: {
  item: IContentShows & { linkVideo?: string };
  contentLink: string;
}) => {
  const [show, setShow] = useState(false);
  const [writeError, setWriteError] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setWriteError('');
    setShow(true);
  };

  const initialValues: IContentShows & { linkVideo?: string } = { ...item };
  const nameRegex = /^[a-z]+$/;

  const editDatabase = async (
    values: IContentShows & { linkVideo?: string },
  ) => {
    setWriteError('');
    try {
      await changeShowCardDB({
        content: { ...values },
        to: {
          contentLink,
          contentId: item.link,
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
    nameEng: yup.string(),
    linkPic: yup.string(),
    link: yup
      .string()
      .required()
      .matches(nameRegex, 'Only low English letters')
      .min(4)
      .max(12),
    linkVideo: yup.string(),
    totalSeasons: yup.number().integer().min(0),
    about: yup.string(),
  });

  return (
    <>
      <IconButton
        type="button"
        color="neutral"
        variant="soft"
        aria-label="Изменить сериал"
        onClick={handleShow}
      >
        …
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Изменить сериал">
        <Formik
          validationSchema={schema}
          onSubmit={editDatabase}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Сохранить">
            <FormInput label="Название" name="name" />
            <FormInput label="Оригинальное название (eng)" name="nameEng" />
            <FormInput label="Информация" name="about" />
            <FormInput
              label="videoOkID"
              name="linkVideo"
              placeholder="videoOkId"
            />
            <FormInput
              label="Количество сезонов"
              name="totalSeasons"
              type="number"
            />
            <FormInput
              label="Link (4–12 lowercase English letters)"
              name="link"
              disabled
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
