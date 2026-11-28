import { CssBaseline } from '@mui/joy';
import { CssVarsProvider, extendTheme } from '@mui/joy/styles';
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './App';
import { store } from './providers/store';
import './styles/index.css';

const font =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const theme = extendTheme({
  fontFamily: { body: font, display: font },
  radius: { sm: '8px', md: '12px', lg: '18px' },
  colorSchemes: {
    light: {
      palette: {
        background: { body: '#f6f7f3', surface: '#ffffff' },
        text: { primary: '#171c19', secondary: '#566059' },
        primary: {
          solidBg: '#223827',
          solidHoverBg: '#304d38',
          solidActiveBg: '#172b1c',
          softBg: '#e8efdf',
          softColor: '#25442e',
        },
      },
    },
  },
});

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root.');

createRoot(root).render(
  <BrowserRouter>
    <Provider store={store}>
      <CssVarsProvider theme={theme} defaultMode="light">
        <CssBaseline />
        <App />
      </CssVarsProvider>
    </Provider>
  </BrowserRouter>,
);
