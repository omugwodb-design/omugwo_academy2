import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { ThemeProvider } from './core/theme/theme';
import { initSentry } from './lib/sentry';
import { validateEnv } from './lib/env';
import { logger } from './lib/logger';

// Validate environment variables
validateEnv();

// Initialize Sentry for error tracking
initSentry();

// Initialize logger
logger.info('Application starting', {
  version: import.meta.env.VITE_APP_VERSION,
  environment: import.meta.env.VITE_APP_ENV,
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
