import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { pages } from './pages';
import './styles/style.css';

// Each HTML file arrives with its content already in place. React then takes over the same page.
const root = document.getElementById('root')!;
const page = pages.find((p) => p.slug === root.dataset.page);
if (page)
  hydrateRoot(
    root,
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
