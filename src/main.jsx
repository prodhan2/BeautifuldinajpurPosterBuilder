import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { setupAnalytics } from './firebase';

// Initialize analytics safely
try {
  setupAnalytics().catch(() => {
    console.log('Analytics not available, skipping');
  });
} catch (error) {
  console.log('Analytics setup failed:', error);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
