import { Button, Typography } from '@mui/joy';
import { Link } from 'react-router-dom';

export const BadPath = () => (
  <div className="tw:my-5 tw:space-y-4 tw:p-3">
    <Typography level="h1">Ooops... Page not found =(</Typography>
    <Button component={Link} to="/">
      Go Home
    </Button>
  </div>
);
