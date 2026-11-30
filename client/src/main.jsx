import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { DirectionProvider } from './context/DirectionContext';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <DirectionProvider>
        <App />
      </DirectionProvider>
    </ThemeProvider>
  </React.StrictMode>
);
