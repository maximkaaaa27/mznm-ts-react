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
        Здесь пока нет ни одного комментария, вы можете стать первым!
      </Typography>
    ) : (
      comments.map((comment) => (
        <div key={comment.id}>
          <div className="tw:m-2 tw:flex tw:p-4">
            <Avatar
              src={comment.userPic || undefined}
              size="sm"
              aria-hidden="true"
            />
            <div className="tw:h-[80px] tw:min-w-3/4 tw:cursor-default tw:rounded-[0.3rem] tw:border tw:border-[#dee2e6] tw:bg-[#f8f9fa] tw:p-[5px]">
              <p>{comment.textContent}</p>
            </div>
          </div>
        </div>
      ))
    )}
  </>
);
