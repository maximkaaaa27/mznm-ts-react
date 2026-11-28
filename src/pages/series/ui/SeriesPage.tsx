import { useSelector } from 'react-redux';
import './series.css';
import { Link, useParams } from 'react-router-dom';
import { MediaCard, selectCatalog } from '@/entities/catalog';
import { selectUser } from '@/entities/session';
import {
  AddEpisodeBtn,
  AddSeasonBtn,
  EditButton,
  RemoveButton,
} from '@/features/manage-catalog';
import { paths } from '@/shared/config';
import { EmptyState, Icon, LoadState } from '@/shared/ui';

export function SeriesPage() {
  const { show } = useParams();
  const { shows, status } = useSelector(selectCatalog);
  const { isAdmin } = useSelector(selectUser);
  const series = shows.find(({ link }) => link === show);

  if (status.shows !== 'ready') return <LoadState status={status.shows} />;
  if (!series)
    return (
      <EmptyState
        title="Сериал не найден"
        description="Этот сериал больше не доступен."
        action={
          <Link to={paths.shows} className="action action--ink">
            Все сериалы
          </Link>
        }
      />
    );

  const seasons = Object.values(series.seasons ?? {}).sort(
    (a, b) => a.seasonNumber - b.seasonNumber,
  );
  const firstSeason = seasons.find(
    (season) => Object.keys(season.episodes ?? {}).length,
  );
  const firstEpisode = Object.values(firstSeason?.episodes ?? {})[0];
  const firstEpisodeUrl =
    firstSeason && firstEpisode
      ? paths.episode(series.link, firstSeason.seasonNumber, firstEpisode.id)
      : undefined;

  return (
    <div className="detail-page">
      <Link to={paths.shows} className="back-link">
        <Icon name="back" size={19} /> Все сериалы
      </Link>
      <section className="series-intro" aria-labelledby="series-title">
        <div>
          <span className="detail-label">Сериал</span>
          <h1 id="series-title">{series.name}</h1>
          {series.nameEng && <p className="muted">{series.nameEng}</p>}
          {series.about && <p className="description">{series.about}</p>}
          {firstEpisodeUrl && (
            <Link to={firstEpisodeUrl} className="action action--ink">
              <Icon name="play" size={18} /> Смотреть с начала
            </Link>
          )}
        </div>
        {series.linkPic && <img src={series.linkPic} alt="" />}
      </section>

      <section className="season-list" aria-labelledby="episodes-title">
        <div className="section-heading">
          <h2 id="episodes-title">Эпизоды</h2>
          {isAdmin && (
            <AddSeasonBtn id={series.link} totalSeasons={series.totalSeasons} />
          )}
        </div>
        <div className="season-links" aria-label="Быстрый переход по сезонам">
          {seasons.length > 1 &&
            seasons.map((season) => (
              <a
                key={season.seasonId || season.seasonNumber}
                className="action action--outline"
                href={`#season-${season.seasonNumber}`}
              >
                Сезон {season.seasonNumber}
              </a>
            ))}
        </div>
        {seasons.length === 0 && (
          <EmptyState
            title="Эпизодов пока нет"
            description="Здесь появятся сезоны после публикации."
          />
        )}
        {seasons.map((season) => {
          const seasonKey = `${season.seasonNumber}season`;
          const prefix = `${series.link}/seasons/${seasonKey}`;
          const episodes = Object.values(season.episodes ?? {});

          return (
            <section
              className="season"
              id={`season-${season.seasonNumber}`}
              key={season.seasonId || seasonKey}
            >
              <div className="section-heading">
                <div>
                  <h3>Сезон {season.seasonNumber}</h3>
                  {season.year && <span className="muted">{season.year}</span>}
                </div>
                {isAdmin && (
                  <div className="admin-actions">
                    <AddEpisodeBtn link={series.link} season={seasonKey} />
                    <RemoveButton
                      contentLink="shows/"
                      id={prefix}
                      recordName={`Сезон ${season.seasonNumber}`}
                    />
                  </div>
                )}
              </div>
              {episodes.length > 0 ? (
                <div className="media-grid">
                  {episodes.map((episode) => (
                    <MediaCard
                      key={episode.id}
                      title={episode.name}
                      image={episode.linkPic}
                      to={paths.episode(
                        series.link,
                        season.seasonNumber,
                        episode.id,
                      )}
                      label="Эпизод"
                      detail={episode.nameEng}
                      actions={
                        isAdmin && (
                          <>
                            <EditButton
                              item={episode}
                              contentLink={`shows/${prefix}/episodes/`}
                            />
                            <RemoveButton
                              contentLink="shows/"
                              id={`${prefix}/episodes/${episode.id}`}
                              recordName={episode.name}
                            />
                          </>
                        )
                      }
                    />
                  ))}
                </div>
              ) : (
                <p className="muted">В этом сезоне пока нет эпизодов.</p>
              )}
            </section>
          );
        })}
      </section>
    </div>
  );
}
