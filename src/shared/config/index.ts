export const paths = {
  home: '/',
  movies: '/movies',
  shows: '/shows',
  movie: (id: string) => `/movies/${encodeURIComponent(id)}`,
  show: (slug: string) => `/shows/${encodeURIComponent(slug)}`,
  episode: (slug: string, season: string | number, id: string) =>
    `/shows/${encodeURIComponent(slug)}/${encodeURIComponent(season)}/${encodeURIComponent(id)}`,
};
