import { Typography } from '@mui/joy';
import { useParams } from 'react-router-dom';
import { useAppSelector } from '../../../redux/hooks';
import { CatalogStatus } from '../CatalogStatus';
import { VideoView } from '../VideoView';
import { MoviesRest } from './MoviesRest';
import { CommentsView } from '../comments/CommentsView';

export function Movie({ contentLink }: { contentLink: string }) {
  const { id } = useParams();
  const movies = useAppSelector((state) => state.firebase.movies);
  const status = useAppSelector((state) => state.firebase.status.movies);
  const movie = movies.find((item) => item.id === id);

  if (status !== 'ready' || !movie)
    return <CatalogStatus status={status} missing />;

  return (
    <div className="movie">
      <div className="tw:flex tw:flex-col tw:items-center">
        <div className="tw:my-[5px] tw:p-[10px] tw:text-center tw:mobile:text-[20px] tw:mobile:font-medium">
          <Typography level="h2" component="h1">
            {movie.name}
          </Typography>
          <Typography>
            {movie.nameEng}({movie.year})
          </Typography>
        </div>
        <div className="tw:my-[5px] tw:p-[10px]">
          <VideoView video={movie} />
        </div>
        <div className="tw:m-5 tw:flex tw:self-start tw:p-5">
          <MoviesRest currentMovie={movie} movies={movies} />
        </div>
        <div className="tw:self-stretch">
          <CommentsView current={movie} contentLink={contentLink} />
        </div>
      </div>
    </div>
  );
}
