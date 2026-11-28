import { Typography } from '@mui/joy';
import { Link } from 'react-router-dom';
import { IEpisodes } from '../../../redux/firebase/interfaces';
import { EditButton } from '../../buttons/editors/EditButton';
import { RemoveButton } from '../../buttons/RemoveButton';

export const Episodes = ({
  tvShowLink,
  seasonNumber,
  episodes,
  isFullOption,
}: {
  tvShowLink: string;
  episodes: IEpisodes;
  seasonNumber: number;
  isFullOption: boolean;
}) => {
  const epArr = Object.keys(episodes).map((key) => {
    return { ...episodes[key] };
  });

  const pathEpisodes = `${tvShowLink}/seasons/${seasonNumber}season/episodes/`;

  return (
    <div className="tw:grid tw:grid-cols-1 tw:gap-4 tw:min-[992px]:grid-cols-3">
      {epArr.map((episode) => (
        <div key={episode.id}>
          {isFullOption && (
            <div className="tw:flex tw:items-center tw:justify-end">
              <EditButton
                contentLink={`shows/${pathEpisodes}`}
                item={episode}
              />
              <RemoveButton
                id={pathEpisodes + episode.id}
                contentLink={'shows/'}
              />
            </div>
          )}

          <div className="tw:m-[5px] tw:p-[5px]">
            <Link to={`${seasonNumber}/${episode.id}`}>
              <img
                alt={episode.name}
                src={episode.linkPic}
                className="tw:h-auto tw:max-w-full"
              />
            </Link>
            <Typography level="body-lg" sx={{ py: 1.5 }}>
              {episode.name}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
};
