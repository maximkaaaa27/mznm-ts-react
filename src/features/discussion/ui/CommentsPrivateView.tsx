import { useState } from 'react';
import { Alert, Avatar, IconButton, Typography } from '@mui/joy';
import { removeComment, toggleVisibleComment } from '../api/comments';
import { IComment } from '@/entities/catalog';
import { EyeIcon } from '@/shared/ui';
import { EyeSlash } from '@/shared/ui';
import { Trash } from '@/shared/ui';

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
          Комментариев пока нет. Начните обсуждение!
        </Typography>
      )}
      {comments.map((comment) => (
        <div className="discussion__comment" key={comment.id}>
          <Avatar
            src={comment.userPic || undefined}
            size="sm"
            aria-hidden="true"
          />
          <div className="discussion__body">
            <strong>{comment.userName}</strong>
            {!comment.visible && (
              <span className="pending-label">На модерации</span>
            )}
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
