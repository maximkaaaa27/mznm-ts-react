import { useEffect, useState } from 'react';
import { CommentsPrivateView } from './CommentsPrivateView';
import { CommentsPublicView } from './CommentsPublicView';
import { SendCommentForm } from '../../form/SendCommentForm';
import { useAppSelector } from '../../../redux/hooks';
import { IComment, IContent } from '../../../redux/firebase/interfaces';
import {
  authWithGoogle,
  subscribeToPendingComments,
} from '../../../redux/firebase/firebase';

export function CommentsView({
  current,
  contentLink,
}: {
  current: IContent;
  contentLink: string;
}) {
  const user = useAppSelector((state) => state.auth.user);
  const contentPath = contentLink + current.id;
  const publicComments = Object.values(current.comments ?? {}).filter(
    (comment) => comment.visible,
  );
  const [moderation, setModeration] = useState<{
    path: string;
    comments: IComment;
    failed: boolean;
  }>();

  useEffect(() => {
    if (!user.isAdmin) return;
    return subscribeToPendingComments(
      contentPath,
      (comments) =>
        setModeration({ path: contentPath, comments, failed: false }),
      () => setModeration({ path: contentPath, comments: {}, failed: true }),
    );
  }, [contentPath, user.isAdmin, user.uid]);

  const pending = moderation?.path === contentPath ? moderation : undefined;
  const comments = {
    ...pending?.comments,
    ...Object.fromEntries(
      publicComments.map((comment) => [comment.id, comment]),
    ),
  };

  return (
    <div className="comments">
      <h3>Комментарии</h3>
      {user.isAdmin ? (
        <>
          {pending?.failed && (
            <p role="alert">Не удалось загрузить комментарии на модерации.</p>
          )}
          <CommentsPrivateView
            key={contentPath}
            comments={Object.values(comments)}
            contentPath={contentPath}
          />
        </>
      ) : (
        <CommentsPublicView comments={publicComments} />
      )}

      {user.uid ? (
        <SendCommentForm
          key={contentPath}
          userName={user.name || 'Пользователь Google'}
          userPic={user.pic ?? ''}
          contentPath={contentPath}
        />
      ) : (
        <div className="auth">
          <button type="button" className="auth__sign" onClick={authWithGoogle}>
            Представьтесь
          </button>
          <div className="auth__text">
            <p>для того чтобы присоединиться к обсуждению</p>
          </div>
        </div>
      )}
    </div>
  );
}
