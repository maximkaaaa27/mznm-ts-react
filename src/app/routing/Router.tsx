import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { CatalogPage } from '@/pages/catalog';
import { HomePage } from '@/pages/home';
import { NotFoundPage } from '@/pages/not-found';
import { LoadState } from '@/shared/ui';

const SeriesPage = lazy(() => import('@/pages/series'));
const WatchPage = lazy(() => import('@/pages/watch'));

export function Router() {
  return (
    <Suspense fallback={<LoadState status="loading" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies" element={<CatalogPage kind="movies" />} />
        <Route path="/shows" element={<CatalogPage kind="shows" />} />
        <Route path="/movies/:id" element={<WatchPage />} />
        <Route path="/shows/:show" element={<SeriesPage />} />
        <Route path="/shows/:show/:season/:episode" element={<WatchPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
