import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css';

// Register Service Worker for PWA offline capabilities
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register((import.meta.env.BASE_URL || './') + 'sw.js')
      .then((registration) => {
        console.log('[TUHH PWA] Service Worker active with scope:', registration.scope);
      })
      .catch((error) => {
        console.warn('[TUHH PWA] Service Worker registration failed:', error);
      });
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
