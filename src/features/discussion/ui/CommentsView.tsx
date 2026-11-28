import { Alert } from '@mui/joy';
import './discussion.css';
import { useId, type ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '@/entities/session';
import { useEffect, useState } from 'react';
import { CommentsPrivateView } from './CommentsPrivateView';
import { CommentsPublicView } from './CommentsPublicView';
import { SendCommentForm } from './SendCommentForm';
import { IComment, IContent } from '@/entities/catalog';
import { subscribeToPendingComments } from '../api/comments';

export function CommentsView({
  current,
  contentLink,
  signInControl,
}: {
  current: IContent;
  contentLink: string;
  signInControl: ReactNode;
}) {
  const user = useSelector(selectUser);
  const titleId = useId();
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
    <section className="discussion" aria-labelledby={titleId}>
      <h2 id={titleId}>Комментарии</h2>
      {user.isAdmin ? (
        <>
          {pending?.failed && (
            <Alert color="danger" role="alert">
              Не удалось загрузить комментарии на модерации.
            </Alert>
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
        <div className="discussion__sign-in">
          <p>Войдите, чтобы присоединиться к обсуждению.</p>
          {signInControl}
        </div>
      )}
    </section>
  );
}
