import { Typography } from '@mui/joy';
import { CatalogStatus } from '../CatalogStatus';
import { Link, useParams } from 'react-router-dom';
import { useAppSelector } from '../../../redux/hooks';
import { VideoView } from '../VideoView';
import { EpisodesRest } from './EpisodesRest';
import { CommentsView } from '../comments/CommentsView';

export function Episode() {
  const { show, season, episode } = useParams();
  const shows = useAppSelector((state) => state.firebase.shows);
  const status = useAppSelector((state) => state.firebase.status.shows);
  const targetShow = shows.find(({ link }) => link === show);
  const targetSeason = targetShow?.seasons?.[`${season}season`];
  const episodes = Object.values(targetSeason?.episodes ?? {});
  const targetEpisode = episodes.find(({ id }) => id === episode);

  if (status !== 'ready' || !targetEpisode)
    return <CatalogStatus status={status} missing />;

  const pathComments = `shows/${show}/seasons/${season}season/episodes/`;

  return (
    <div className="tv-show">
      <div className="tw:flex tw:flex-col tw:items-center">
        <div className="tw:my-[5px] tw:p-[10px] tw:text-center tw:mobile:text-[20px] tw:mobile:font-medium">
          <Typography level="h2" component="h1">
            {targetEpisode.name}
          </Typography>
        </div>

        <div className="tw:my-[5px] tw:p-[10px]">
          <VideoView video={targetEpisode} />
        </div>

        <div className="tw:m-5 tw:flex tw:self-start tw:p-5">
          <EpisodesRest
            currentTvShow={targetEpisode}
            tvShows={episodes}
            show={`${show}/`}
            season={`${season}/`}
          />
        </div>

        <div className="tw:m-[10px] tw:flex tw:items-center tw:p-[10px] tw:text-center tw:font-light tw:[font-size:large]">
          <Link
            className="tw:text-[#565656] tw:no-underline"
            to={`/shows/${show}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M15 2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2zM0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm11.5 5.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5z"
              />
            </svg>
          </Link>
          <p className="tw:cursor-default tw:px-[5px] tw:text-[#565656]">
            {' '}
            Обратно к сериалу{' '}
          </p>
        </div>

        <div className="tw:self-stretch">
          <CommentsView current={targetEpisode} contentLink={pathComments} />
        </div>
      </div>
    </div>
  );
}
