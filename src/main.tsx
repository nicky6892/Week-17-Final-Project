// main.tsx
// This file is the entry point of the React application.
// It sets up the root element where the app will be rendered.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
// BrowserRouter is imported to enable routing for the entire application.
import { BrowserRouter } from 'react-router-dom';
// The Bootstrap CSS file is imported to apply styling.
import 'bootstrap/dist/css/bootstrap.min.css';

// Renders the App component inside StrictMode and BrowserRouter.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* BrowserRouter enables navigation between different routes/pages. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);