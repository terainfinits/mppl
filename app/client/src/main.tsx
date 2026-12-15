import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register Offline-First Service Worker so App Shell works 100% in Airplane Mode
registerSW({
  immediate: true,
  onOfflineReady() {
    console.info('[VokasiLink PWA] App Shell siap berjalan 100% OFFLINE (Mode Pesawat).');
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
