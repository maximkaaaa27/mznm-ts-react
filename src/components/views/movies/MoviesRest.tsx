import { Link } from 'react-router-dom';
import { IContent } from '../../../redux/firebase/interfaces';

export const MoviesRest = ({
  currentMovie,
  movies,
}: {
  currentMovie: IContent;
  movies: IContent[];
}) => {
  const restMovies = movies.filter((item) => item.id !== currentMovie.id);

  return (
    <>
      {restMovies.map((movie) => (
        <div
          className="tw:w-[270px] tw:p-[10px] tw:text-center tw:[font-size:small] tw:mobile:w-[150px]"
          key={movie.id}
        >
          <Link to={'/movies/' + movie.id}>
            <img
              alt={movie.name}
              src={movie.linkPic}
              width={250}
              className="tw:h-auto tw:max-w-full"
            />
          </Link>
          {movie.name}
        </div>
      ))}
    </>
  );
};
