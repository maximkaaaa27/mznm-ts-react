import { FormControl, FormHelperText, FormLabel, Input } from '@mui/joy';
import { useField } from 'formik';

export function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  disabled,
}: {
  label: string;
  name: string;
  type?: 'text' | 'number';
  placeholder?: string;
  disabled?: boolean;
}) {
  const [field, meta] = useField<string | number>(name);
  const error = meta.touched ? meta.error : undefined;

  return (
    <FormControl disabled={disabled} error={Boolean(error)}>
      <FormLabel>{label}</FormLabel>
      <Input
        {...field}
        error={Boolean(error)}
        type={type}
        placeholder={placeholder}
        value={field.value ?? ''}
      />
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
}
