import { push, ref, update } from 'firebase/database';
import { createRecord, database } from '@/shared/api';
import type {
  IContent,
  IContentShows,
  IFirebasePath,
  ISeason,
} from '@/entities/catalog';

export const addToRealtimeDB = ({
  content,
  to,
}: {
  content: IContent;
  to: IFirebasePath;
}) => {
  const movie = push(ref(database(), `mznm/content/${to.contentLink}`));
  return update(movie, { ...content, id: movie.key });
};

export const addShowToRealtimeDB = ({ content }: { content: IContentShows }) =>
  createRecord(
    ref(database(), `mznm/content/shows/${content.link}`),
    content,
    'Сериал с такой ссылкой уже существует.',
  );

export const addSeasonToRealtimeDB = ({
  content,
  id,
}: {
  content: ISeason;
  id: string;
}) => {
  const path = `mznm/content/shows/${id}/seasons/${content.seasonNumber}season`;
  const seasonId = push(ref(database(), path)).key;
  return createRecord(
    ref(database(), path),
    { ...content, seasonId },
    'Этот сезон уже существует.',
  );
};

export const addEpisodeToRealtimeDB = ({
  content,
  link,
  season,
}: {
  content: IContent;
  link: string;
  season: string;
}) => {
  const episode = push(
    ref(database(), `mznm/content/shows/${link}/seasons/${season}/episodes`),
  );
  return update(episode, { ...content, id: episode.key });
};

export const changeCardDB = ({
  content,
  to,
}: {
  content: IContent;
  to: IFirebasePath;
}) => {
  const { comments, ...metadata } = content;
  return update(
    ref(database(), `mznm/content/${to.contentLink}${content.id}`),
    metadata,
  );
};

export const changeShowCardDB = ({
  content,
  to,
}: {
  content: IContentShows;
  to: IFirebasePath;
}) => {
  const { seasons, ...metadata } = content;
  return update(
    ref(database(), `mznm/content/${to.contentLink}${content.link}`),
    metadata,
  );
};

export const removeFromRealtimeDB = (from: string, id: string) => {
  const path = from + id;
  return update(ref(database()), {
    [`mznm/content/${path}`]: null,
    [`mznm/pendingComments/${path}`]: null,
  });
};
