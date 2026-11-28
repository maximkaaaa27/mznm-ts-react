import { Link } from 'react-router-dom';
import { IContent } from '../../../redux/firebase/interfaces';

export const EpisodesRest = ({
  currentTvShow,
  tvShows,
  show,
  season,
}: {
  currentTvShow: IContent;
  tvShows: IContent[];
  show: string;
  season: string;
}) => {
  const restMovies = tvShows.filter((item) => item.id !== currentTvShow.id);

  return (
    <>
      {restMovies.map((episode) => (
        <div
          key={episode.id}
          className="tw:w-[270px] tw:p-[10px] tw:text-center tw:[font-size:small] tw:mobile:w-[150px]"
        >
          <Link to={'/shows/' + show + season + episode.id}>
            <img
              alt={episode.name}
              src={episode.linkPic}
              width={250}
              className="tw:h-auto tw:max-w-full"
            />
          </Link>
          {episode.name}
        </div>
      ))}
    </>
  );
};
