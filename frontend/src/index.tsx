import React from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import App from './app/App';
import { initAnalytics } from './utils/analytics';

initAnalytics();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const tree = (
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);

// Pre-rendered pages arrive with markup captured after data and animations had
// run, which never matches React's first render, so hydrating it always failed
// (errors #418/#423). Render fresh; crawlers still read the static HTML.
createRoot(rootElement).render(tree);
