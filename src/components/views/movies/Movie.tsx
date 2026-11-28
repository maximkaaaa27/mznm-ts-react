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
      <div className="movie-contains">
        <div className="movie-contains__title">
          <h2>{movie.name}</h2>
          <p>
            {movie.nameEng}({movie.year})
          </p>
        </div>
        <div className="movie-contains__video">
          <VideoView video={movie} />
        </div>
        <div className="movie-contains__rest">
          <MoviesRest currentMovie={movie} movies={movies} />
        </div>
        <div className="movie-contains__comments">
          <CommentsView current={movie} contentLink={contentLink} />
        </div>
      </div>
    </div>
  );
}
