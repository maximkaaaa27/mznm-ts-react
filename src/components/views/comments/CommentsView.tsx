import { Alert, Button, Typography } from '@mui/joy';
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
    <div>
      <Typography level="h3" component="h2">
        Комментарии
      </Typography>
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
        <div className="tw:flex tw:p-[5px] tw:[font-size:small]">
          <Button
            type="button"
            variant="plain"
            size="sm"
            onClick={authWithGoogle}
          >
            Представьтесь
          </Button>
          <Typography level="body-sm" sx={{ alignSelf: 'center', ml: 1 }}>
            для того чтобы присоединиться к обсуждению
          </Typography>
        </div>
      )}
    </div>
  );
}
