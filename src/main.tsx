import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nProvider } from './i18n/context';
import './index.css';
import Landing from './pages/Landing';

// Una sola página: cualquier otra dirección (404.html) enseña la portada.
if (window.location.pathname !== '/') window.history.replaceState(null, '', `/${window.location.hash}`);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <Landing />
    </I18nProvider>
  </StrictMode>,
);
