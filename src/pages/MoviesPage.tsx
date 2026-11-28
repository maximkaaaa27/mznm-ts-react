import { CatalogStatus } from '../components/views/CatalogStatus';
import { useAppSelector } from '../redux/hooks';
import { Movies } from '../components/views/movies/Movies';
import { AddButton } from '../components/buttons/adds/AddButton';

export const MoviesPage = () => {
  const contentLink = 'movies/';

  const movies = useAppSelector((state) => state.firebase.movies);

  const status = useAppSelector((state) => state.firebase.status.movies);
  const isFullOption = useAppSelector((state) => state.auth.user.isAdmin);

  return (
    <div className="page-movies">
      <CatalogStatus status={status} />

      <div className="tw:m-2 tw:grid tw:grid-cols-1 tw:gap-4 tw:min-[768px]:grid-cols-2">
        <Movies showTools={isFullOption} listMovies={movies} />

        {isFullOption && (
          <div className="tw:m-3">
            <AddButton contentLink={contentLink} />
          </div>
        )}
      </div>
    </div>
  );
};
