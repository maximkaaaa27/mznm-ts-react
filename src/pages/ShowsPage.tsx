import { CatalogStatus } from '../components/views/CatalogStatus';
import React from 'react';
import { useAppSelector } from '../redux/hooks';
import { Col, Row } from 'react-bootstrap';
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

      <Row xs={1} md={2} className="mb-5">
        <Shows
          shows={shows}
          contentLink={contentLink}
          isFullOption={isFullOption}
        />

        <Col className="m-3">{isFullOption && <AddShowButton />}</Col>
      </Row>
    </div>
  );
};
