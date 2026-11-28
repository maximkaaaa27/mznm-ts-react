import { CssBaseline } from '@mui/joy';
import { CssVarsProvider, extendTheme } from '@mui/joy/styles';
import { BrowserRouter as Router } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import App from './App';

import './styles/index.css';

const systemFont =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const theme = extendTheme({
  fontFamily: { body: systemFont, display: systemFont },
});

const container = document.getElementById('root');
const root = createRoot(container as HTMLElement);
root.render(
  <Router>
    <Provider store={store}>
      <CssVarsProvider theme={theme} defaultMode="light">
        <CssBaseline />
        <App />
      </CssVarsProvider>
    </Provider>
  </Router>,
);
