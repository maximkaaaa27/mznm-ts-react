import { Typography } from '@mui/joy';
import { AppDialog } from '@/shared/ui';

export function ThanksCommModal({
  show,
  onHide,
}: {
  show: boolean;
  onHide: () => void;
}) {
  return (
    <AppDialog open={show} onClose={onHide} title="Спасибо за отзыв">
      <Typography>
        Мы проверим ваш комментарий и совсем скоро он окажется на странице...
      </Typography>
    </AppDialog>
  );
}
