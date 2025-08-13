import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Leva } from 'leva';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <Leva collapsed />
      <App />
    </ThemeProvider>
  </StrictMode>
);
