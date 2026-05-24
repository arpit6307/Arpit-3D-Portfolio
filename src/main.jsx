import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider, AuthProvider } from './context/index.jsx';
import { Toaster } from 'react-hot-toast';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--bg-2)',
              color: 'var(--text)',
              border: '1px solid var(--border-hi)',
              borderRadius: '12px',
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: '0.88rem',
            },
            success: { iconTheme: { primary: '#63c7ff', secondary: 'var(--bg)' } },
            error:   { iconTheme: { primary: '#f87171', secondary: 'var(--bg)' } },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
