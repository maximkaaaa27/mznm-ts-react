import React, { useEffect } from 'react';
import './assets/beav_and_btth_card.webp';
import './assets/do_america.webp';
import './assets/office_card.webp';
import './assets/trainspot_card.webp';

import { useRoutes } from './routes';
import { MyNavbar } from './components/MyNavbar';
import {
  subscribeToAuth,
  subscribeToCatalogs,
} from './redux/firebase/firebase';
import { MyFooter } from './components/MyFooter';

function App() {
  const routes = useRoutes();
  useEffect(subscribeToCatalogs, []);
  useEffect(subscribeToAuth, []);

  return (
    <>
      <header>
        <MyNavbar />
      </header>

      <main>
        <div className="tw:mx-[10px] tw:my-[50px] tw:mobile:mx-[15px]">
          {routes}
        </div>
      </main>

      <footer className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:border-t tw:border-[#dee2e6] tw:px-8 tw:py-4 tw:text-[#6c757d]">
        <MyFooter />
      </footer>
    </>
  );
}

export default App;
