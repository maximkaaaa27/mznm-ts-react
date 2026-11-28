import { CatalogStatus } from '../components/views/CatalogStatus';
import React from 'react';
import { useAppSelector } from '../redux/hooks';
import { Col, Row } from 'react-bootstrap';
import { Movies } from '../components/views/movies/Movies';
import { AddButton } from '../components/buttons/adds/AddButton';

export const MoviesPage = () => {
  const contentLink = 'movies/';

  const movies = useAppSelector((state) => state.firebase.movies);

  const status = useAppSelector((state) => state.firebase.status.movies);
  const isFullOption = useAppSelector((state) => state.auth.user.isAdmin);

  return (
    <div className="page-movies">
      <CatalogStatus status={status} />

      <Row xs={1} md={2} className="m-2">
        <Movies showTools={isFullOption} listMovies={movies} />

        <Col className="m-3">
          {isFullOption && <AddButton contentLink={contentLink} />}
        </Col>
      </Row>
    </div>
  );
};
