import React from 'react';
import { createRoot } from 'react-dom/client';
import ObraCertaApp from './ObraCertaApp.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ObraCertaApp />
  </React.StrictMode>
);
