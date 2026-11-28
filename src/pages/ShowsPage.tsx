import { CatalogStatus } from '../components/views/CatalogStatus';
import { useAppSelector } from '../redux/hooks';
import { Shows } from '../components/views/shows/Shows';
import { AddShowButton } from '../components/buttons/adds/AddShowButton';

export const ShowsPage = () => {
  const contentLink = 'shows/';

  const shows = useAppSelector((state) => state.firebase.shows);

  const status = useAppSelector((state) => state.firebase.status.shows);
  const isFullOption = useAppSelector((state) => state.auth.user.isAdmin);

  return (
    <div className="page-shows">
      <CatalogStatus status={status} />

      <div className="tw:mb-12 tw:grid tw:grid-cols-1 tw:gap-4 tw:min-[768px]:grid-cols-2">
        <Shows
          shows={shows}
          contentLink={contentLink}
          isFullOption={isFullOption}
        />

        {isFullOption && (
          <div className="tw:m-3">
            <AddShowButton />
          </div>
        )}
      </div>
    </div>
  );
};
