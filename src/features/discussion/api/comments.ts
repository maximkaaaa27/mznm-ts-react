import { onValue, push, ref, set, update } from 'firebase/database';
import { database } from '@/shared/api';
import type { IComment } from '@/entities/catalog';

const pendingPath = (contentPath: string) =>
  `mznm/pendingComments/${contentPath}`;
const publicPath = (contentPath: string) =>
  `mznm/content/${contentPath}/comments`;

export const subscribeToPendingComments = (
  contentPath: string,
  onComments: (comments: IComment) => void,
  onError: () => void,
) => {
  try {
    return onValue(
      ref(database(), pendingPath(contentPath)),
      (snapshot) => onComments(snapshot.val() ?? {}),
      onError,
    );
  } catch {
    onError();
    return () => {};
  }
};

export const addCommentToDB = (
  contentPath: string,
  comment: Omit<IComment[string], 'id' | 'visible'>,
) => {
  const commentRef = push(ref(database(), pendingPath(contentPath)));
  return set(commentRef, { ...comment, id: commentRef.key, visible: false });
};

export const toggleVisibleComment = (
  contentPath: string,
  comment: IComment[string],
) => {
  const pending = `${pendingPath(contentPath)}/${comment.id}`;
  const published = `${publicPath(contentPath)}/${comment.id}`;
  return update(ref(database()), {
    [pending]: comment.visible ? { ...comment, visible: false } : null,
    [published]: comment.visible ? null : { ...comment, visible: true },
  });
};

export const removeComment = (contentPath: string, comment: IComment[string]) =>
  update(ref(database()), {
    [`${comment.visible ? publicPath(contentPath) : pendingPath(contentPath)}/${comment.id}`]:
      null,
  });
