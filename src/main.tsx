import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';

const SW_VERSION_KEY = 'sartor_sw_build_v';
const CURRENT_SW_VERSION = '2026-12-07-v2';

async function purgeStaleServiceWorkerCaches(unregisterAll = false): Promise<void> {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => unregisterAll || key.includes('sartor-') || key.includes('workbox-'))
          .map((key) => caches.delete(key))
      );
    }
    if (unregisterAll && 'serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }
  } catch {
    // Ignore storage/SW permission errors in restricted browsing contexts
  }
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.DEV) {
    // Unregister any stale dev Workbox service worker during local development
    void purgeStaleServiceWorkerCaches(true);
  } else {
    try {
      const previousVersion = window.localStorage.getItem(SW_VERSION_KEY);
      if (previousVersion !== CURRENT_SW_VERSION) {
        void purgeStaleServiceWorkerCaches(false).then(() => {
          try {
            window.localStorage.setItem(SW_VERSION_KEY, CURRENT_SW_VERSION);
          } catch {
            // Ignore storage quota errors
          }
        });
      }
    } catch {
      // Ignore localStorage restrictions
    }

    const updateSW = registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          void registration.update().catch(() => {});
        }
      },
      onNeedRefresh() {
        void updateSW(true);
      },
      onRegisterError() {
        void purgeStaleServiceWorkerCaches(true);
      },
    });
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
