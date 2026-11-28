import { useParams } from 'react-router-dom';
import { useAppSelector } from '../../../redux/hooks';
import { CatalogStatus } from '../CatalogStatus';
import { Seasons } from './Seasons';

export function TvShow() {
  const { show } = useParams();
  const shows = useAppSelector((state) => state.firebase.shows);
  const status = useAppSelector((state) => state.firebase.status.shows);
  const isFullOption = useAppSelector((state) => state.auth.user.isAdmin);
  const tvshow = shows.find(({ link }) => link === show);

  if (status !== 'ready' || !tvshow)
    return <CatalogStatus status={status} missing />;

  return (
    <Seasons
      seasons={Object.values(tvshow.seasons ?? {})}
      tvshow={tvshow}
      isFullOption={isFullOption}
    />
  );
}
