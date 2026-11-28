import { Link, useLocation } from 'react-router-dom';
import { Card, Typography } from '@mui/joy';
import { IContentShows } from '../../../redux/firebase/interfaces';
import { EditShowBtn } from '../../buttons/editors/EditShowBtn';
import { RemoveButton } from '../../buttons/RemoveButton';

export const Shows = ({
  shows,
  contentLink,
  isFullOption,
}: {
  shows: IContentShows[];
  contentLink: string;
  isFullOption: boolean;
}) => {
  const { pathname } = useLocation();
  const homeLocation = !!(pathname === '/');

  return (
    <>
      {shows.map((tvshow) => (
        <Card
          key={tvshow.link}
          component="article"
          variant="outlined"
          size="lg"
        >
          {isFullOption && (
            <div className="tw:flex tw:gap-2">
              <EditShowBtn item={tvshow} contentLink={contentLink} />
              <RemoveButton id={tvshow.link} contentLink={contentLink} />
            </div>
          )}

          <div className="tw:h-[120px] tw:text-center tw:mobile:h-auto">
            <Typography level="h2">{tvshow.name}</Typography>
            <Typography level="body-md">{tvshow.nameEng}</Typography>
          </div>

          <div className="tw:mx-auto">
            <Link to={homeLocation ? 'shows/' + tvshow.link : tvshow.link}>
              <img
                alt={tvshow.name}
                className="tw:block tw:h-auto tw:max-w-full tw:rounded-md"
                src={tvshow.linkPic}
              />
            </Link>
          </div>

          <div className="tw:h-[220px] tw:cursor-default tw:text-center tw:mobile:hidden">
            <Typography level="body-lg">{tvshow.about}</Typography>
          </div>
        </Card>
      ))}
    </>
  );
};
