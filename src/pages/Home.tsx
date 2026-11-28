import { CatalogStatus } from '../components/views/CatalogStatus';
import { Typography } from '@mui/joy';
import { Movies } from '../components/views/movies/Movies';
import { Shows } from '../components/views/shows/Shows';
import { useAppSelector } from '../redux/hooks';

export const Home = () => {
  const movies = useAppSelector((state) => state.firebase.movies);
  const shows = useAppSelector((state) => state.firebase.shows);

  const status = useAppSelector((state) => state.firebase.status);

  return (
    <div className="page-home">
      <div className="tw:my-[15px] tw:cursor-default tw:p-5 tw:text-center tw:text-[16px]">
        <Typography level="h1">МУХАМ ЗДЕСЬ НЕ МЕСТО!</Typography>
        <Typography sx={{ fontWeight: 300 }}>
          Любительский перевод и озвучка.Почему бы и да?
        </Typography>
      </div>

      <div className="tw:text-start">
        <Typography level="h3" component="h2" sx={{ p: '15px' }}>
          Фильмы
        </Typography>
        <CatalogStatus status={status.movies} />
        <div className="tw:mb-12 tw:grid tw:grid-cols-1 tw:gap-4 tw:min-[768px]:grid-cols-2">
          <Movies listMovies={movies} showTools={false} />
        </div>
      </div>

      <div className="tw:text-start">
        <Typography level="h3" component="h2" sx={{ p: '15px' }}>
          Сериалы
        </Typography>
        <CatalogStatus status={status.shows} />
        <div className="tw:mb-12 tw:grid tw:grid-cols-1 tw:gap-4 tw:min-[768px]:grid-cols-2">
          <Shows shows={shows} contentLink={'shows/'} isFullOption={false} />
        </div>
      </div>
    </div>
  );
};
