import { Alert, Button } from '@mui/joy';
import { Form, useFormikContext } from 'formik';
import type { ReactNode } from 'react';

export function CatalogForm({
  error,
  submitLabel,
  children,
}: {
  error: string;
  submitLabel: string;
  children: ReactNode;
}) {
  const { isSubmitting } = useFormikContext();

  return (
    <Form className="tw:flex tw:flex-col tw:gap-4" noValidate>
      {error && (
        <Alert color="danger" role="alert">
          {error}
        </Alert>
      )}
      {children}
      <Button
        type="submit"
        loading={isSubmitting}
        sx={{ alignSelf: 'flex-start' }}
      >
        {submitLabel}
      </Button>
    </Form>
  );
}
