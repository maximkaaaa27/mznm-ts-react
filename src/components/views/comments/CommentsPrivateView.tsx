import { useState } from 'react';
import { Image } from 'react-bootstrap';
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
      {failed && <p role="alert">Не удалось изменить комментарий.</p>}
      {comments.length === 0 && (
        <h6>Здесь пока нет ни одного комментария, вы можете стать первым!</h6>
      )}
      {comments.map((comment) => (
        <div className="comment" key={comment.id}>
          <div className="comment__avatar">
            <Image
              height="35px"
              width="35px"
              roundedCircle
              src={comment.userPic}
              alt=""
            />
          </div>
          <div className="comment__contains">
            <p>{comment.textContent}</p>
          </div>
          <div className="comment__tools">
            <button
              type="button"
              className="btn"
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
            </button>
            <button
              type="button"
              className="btn"
              disabled={busy}
              aria-label="Удалить комментарий"
              onClick={() =>
                moderate(() => removeComment(contentPath, comment))
              }
            >
              <Trash />
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
