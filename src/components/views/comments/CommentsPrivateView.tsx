import { useState } from 'react';
import { Alert, Avatar, IconButton, Typography } from '@mui/joy';
import {
  removeComment,
  toggleVisibleComment,
} from '../../../redux/firebase/firebase';
import { IComment } from '../../../redux/firebase/interfaces';
import { EyeIcon } from '../../icons/eye';
import { EyeSlash } from '../../icons/eye_slash';
import { Trash } from '../../icons/trash';

export function CommentsPrivateView({
  comments,
  contentPath,
}: {
  comments: IComment[string][];
  contentPath: string;
}) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function moderate(write: () => Promise<void>) {
    setBusy(true);
    setFailed(false);
    try {
      await write();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {failed && (
        <Alert color="danger" role="alert">
          Не удалось изменить комментарий.
        </Alert>
      )}
      {comments.length === 0 && (
        <Typography level="body-sm">
          Здесь пока нет ни одного комментария, вы можете стать первым!
        </Typography>
      )}
      {comments.map((comment) => (
        <div className="tw:m-2 tw:flex tw:p-4" key={comment.id}>
          <Avatar
            src={comment.userPic || undefined}
            size="sm"
            aria-hidden="true"
          />
          <div className="tw:h-[80px] tw:min-w-3/4 tw:cursor-default tw:rounded-[0.3rem] tw:border tw:border-[#dee2e6] tw:bg-[#f8f9fa] tw:p-[5px]">
            <p>{comment.textContent}</p>
          </div>
          <div className="tw:flex tw:items-start tw:mobile:block">
            <IconButton
              type="button"
              variant="plain"
              color="neutral"
              size="sm"
              disabled={busy}
              aria-label={
                comment.visible
                  ? 'Скрыть комментарий'
                  : 'Опубликовать комментарий'
              }
              onClick={() =>
                moderate(() => toggleVisibleComment(contentPath, comment))
              }
            >
              {comment.visible ? <EyeIcon /> : <EyeSlash />}
            </IconButton>
            <IconButton
              type="button"
              variant="plain"
              color="neutral"
              size="sm"
              disabled={busy}
              aria-label="Удалить комментарий"
              onClick={() =>
                moderate(() => removeComment(contentPath, comment))
              }
            >
              <Trash />
            </IconButton>
          </div>
        </div>
      ))}
    </>
  );
}
