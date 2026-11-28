import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '@/widgets/site-header';
import { SiteFooter } from '@/widgets/site-footer';
import { Router } from './routing/Router';
import { connectData } from './providers/connectData';

export function App() {
  const { pathname, hash } = useLocation();
  const initialNavigation = useRef(true);
  useEffect(connectData, []);
  useEffect(() => {
    const destination = document.getElementById(hash ? hash.slice(1) : 'main');
    if (hash) {
      destination?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    if (!initialNavigation.current) destination?.focus({ preventScroll: true });
    initialNavigation.current = false;
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">
        К основному содержанию
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="container app-main">
        <Router />
      </main>
      <SiteFooter />
    </>
  );
}
