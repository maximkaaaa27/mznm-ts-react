import { Card, Typography } from '@mui/joy';
import { RemoveButton } from '../../buttons/RemoveButton';
import { EditButton } from '../../buttons/editors/EditButton';
import { IContent } from '../../../redux/firebase/interfaces';
import { Link, useLocation } from 'react-router-dom';

export const Movies = ({
  listMovies,
  showTools,
}: {
  listMovies: IContent[];
  showTools: boolean;
}) => {
  const { pathname } = useLocation();
  const homeLocation = !!(pathname === '/');

  return (
    <>
      {listMovies.map((movie) => (
        <Card key={movie.id} component="article" variant="outlined" size="lg">
          {showTools && (
            <div className="tw:flex tw:gap-2">
              <EditButton item={movie} contentLink="movies/" />
              <RemoveButton id={movie.id} contentLink="movies/" />
            </div>
          )}

          <div className="tw:h-[120px] tw:text-center tw:mobile:h-auto">
            <Typography level="h2">{movie.name}</Typography>
            <Typography level="body-md">
              {movie.nameEng}({movie.year}){' '}
            </Typography>
          </div>

          <div className="tw:mx-auto">
            <Link to={homeLocation ? 'movies/' + movie.id : movie.id}>
              <img
                alt={movie.name}
                className="tw:block tw:h-auto tw:max-w-full tw:rounded-md"
                src={movie.linkPic}
              />
            </Link>
          </div>

          <div className="tw:h-[220px] tw:cursor-default tw:text-center tw:mobile:hidden">
            <Typography level="body-lg">{movie.about}</Typography>
          </div>
        </Card>
      ))}
    </>
  );
};
