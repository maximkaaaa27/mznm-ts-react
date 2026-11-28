import { useSelector } from 'react-redux';
import './watch.css';
import { Link, useParams } from 'react-router-dom';
import { MediaPlayer, MediaCard, selectCatalog } from '@/entities/catalog';
import { SignInButton } from '@/features/auth';
import { CommentsView } from '@/features/discussion';
import { paths } from '@/shared/config';
import { EmptyState, Icon, LoadState } from '@/shared/ui';

export function WatchPage() {
  const { id, show, season, episode } = useParams();
  const { movies, shows, status } = useSelector(selectCatalog);
  const series = shows.find(({ link }) => link === show);
  const selectedSeason = series?.seasons?.[`${season}season`];
  const episodes = Object.values(selectedSeason?.episodes ?? {});
  const record = id
    ? movies.find((movie) => movie.id === id)
    : episodes.find((item) => item.id === episode);
  const catalogStatus = id ? status.movies : status.shows;
  const backTo = series
    ? paths.show(series.link)
    : id
      ? paths.movies
      : paths.shows;

  if (catalogStatus !== 'ready') return <LoadState status={catalogStatus} />;
  if (!record)
    return (
      <EmptyState
        title={id ? 'Фильм не найден' : 'Эпизод не найден'}
        description="Эта запись больше не доступна."
        action={
          <Link to={backTo} className="action action--ink">
            Вернуться к каталогу
          </Link>
        }
      />
    );

  const contentLink = id
    ? 'movies/'
    : `shows/${show}/seasons/${season}season/episodes/`;
  const relatedMovies = id
    ? movies.filter((movie) => movie.id !== id).slice(0, 4)
    : [];
  const nextEpisode =
    episodes[episodes.findIndex((item) => item.id === episode) + 1];

  return (
    <div className="detail-page">
      <Link to={backTo} className="back-link">
        <Icon name="back" size={19} /> {series ? series.name : 'Все фильмы'}
      </Link>
      <div className="watch-heading">
        <span className="detail-label">
          {series ? `Сезон ${season} · Эпизод` : 'Фильм'}
        </span>
        <h1>{record.name}</h1>
        {(record.nameEng || record.year) && (
          <p className="muted">
            {[record.nameEng, record.year].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>
      <div
        className={
          series ? 'watch-layout watch-layout--series' : 'watch-layout'
        }
      >
        <div>
          <MediaPlayer title={record.name} src={record.linkVideo} />
          {record.about && (
            <p className="description watch-description">{record.about}</p>
          )}
        </div>
        {series && (
          <aside className="watch-episodes" aria-labelledby="other-episodes">
            <h2 id="other-episodes">Сезон {season}</h2>
            <ul>
              {episodes.map((item) => (
                <li key={item.id}>
                  <Link
                    to={paths.episode(series.link, season ?? '', item.id)}
                    aria-current={item.id === record.id ? 'page' : undefined}
                  >
                    <Icon name="play" size={17} /> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            {nextEpisode && (
              <Link
                className="action action--outline"
                to={paths.episode(series.link, season ?? '', nextEpisode.id)}
              >
                Следующий эпизод <Icon name="arrow" size={18} />
              </Link>
            )}
          </aside>
        )}
      </div>
      <CommentsView
        key={contentLink + record.id}
        current={record}
        contentLink={contentLink}
        signInControl={<SignInButton />}
      />
      {relatedMovies.length > 0 && (
        <section className="related-media" aria-labelledby="related-title">
          <h2 id="related-title">Другие фильмы</h2>
          <div className="media-grid">
            {relatedMovies.map((movie) => (
              <MediaCard
                key={movie.id}
                title={movie.name}
                image={movie.linkPic}
                detail={movie.year}
                to={paths.movie(movie.id)}
                label="Фильм"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
