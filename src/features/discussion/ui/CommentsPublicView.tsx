import { Avatar, Typography } from '@mui/joy';

export const CommentsPublicView = ({
  comments,
}: {
  comments: {
    id: string;
    userName: string;
    userPic: string;
    textContent: string;
    visible: boolean;
  }[];
}) => (
  <>
    {!comments.length ? (
      <Typography level="body-sm">
        Комментариев пока нет. Начните обсуждение!
      </Typography>
    ) : (
      comments.map((comment) => (
        <div key={comment.id}>
          <div className="discussion__comment">
            <Avatar
              src={comment.userPic || undefined}
              size="sm"
              aria-hidden="true"
            />
            <div className="discussion__body">
              <strong>{comment.userName}</strong>
              <p>{comment.textContent}</p>
            </div>
          </div>
        </div>
      ))
    )}
  </>
);
