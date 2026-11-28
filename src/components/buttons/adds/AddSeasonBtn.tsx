import { useState } from 'react';
import { addSeasonToRealtimeDB } from '../../../redux/firebase/firebase';
import * as yup from 'yup';
import { Plus } from '../../icons/plus';
import {
  IconButton,
  FormControl,
  FormHelperText,
  FormLabel,
  Option,
  Select,
} from '@mui/joy';
import { Formik, useField } from 'formik';
import { AppDialog } from '../../modals/AppDialog';
import { CatalogForm } from '../../form/CatalogForm';
import { FormInput } from '../../form/FormInput';

export const AddSeasonBtn = ({
  id,
  totalSeasons,
}: {
  id: string;
  totalSeasons: number;
}) => {
  const [show, setShow] = useState(false);
  const [writeError, setWriteError] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setWriteError('');
    setShow(true);
  };
  const initialValues = {
    seasonNumber: 0,
    year: '',
  };

  const addToDatabase = async ({
    ...values
  }: {
    seasonNumber: number;
    year: string;
  }) => {
    setWriteError('');
    try {
      await addSeasonToRealtimeDB({
        content: { ...values, seasonId: '' },
        id,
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
    seasonNumber: yup.number().integer().positive().required(),
    year: yup.string(),
  });

  return (
    <>
      <IconButton
        type="button"
        color="neutral"
        variant="soft"
        aria-label="Добавить сезон"
        onClick={handleShow}
      >
        <Plus />
      </IconButton>

      <AppDialog open={show} onClose={handleClose} title="Добавить сезон">
        <Formik
          validationSchema={schema}
          onSubmit={addToDatabase}
          initialValues={initialValues}
        >
          <CatalogForm error={writeError} submitLabel="Добавить">
            <SeasonNumberField totalSeasons={Number(totalSeasons)} />
            <FormInput label="Год" name="year" />
          </CatalogForm>
        </Formik>
      </AppDialog>
    </>
  );
};

function SeasonNumberField({ totalSeasons }: { totalSeasons: number }) {
  const [field, meta, { setValue, setTouched }] =
    useField<number>('seasonNumber');
  const error = meta.touched ? meta.error : undefined;

  if (!Number.isSafeInteger(totalSeasons) || totalSeasons < 1) {
    return <FormInput label="№ сезона" name="seasonNumber" type="number" />;
  }

  return (
    <FormControl error={Boolean(error)}>
      <FormLabel>№ сезона</FormLabel>
      <Select<number>
        name={field.name}
        value={field.value || null}
        onChange={(_, value) => {
          void setValue(value ?? 0);
        }}
        onBlur={() => {
          void setTouched(true);
        }}
        placeholder="Seasons"
        slotProps={{
          button: { 'aria-invalid': Boolean(error) || undefined },
          listbox: { disablePortal: true },
        }}
      >
        {Array.from({ length: totalSeasons }, (_, index) => index + 1).map(
          (number) => (
            <Option key={number} value={number}>
              Season {number}
            </Option>
          ),
        )}
      </Select>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
}
