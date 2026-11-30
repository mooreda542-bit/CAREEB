import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { DirectionProvider } from './context/DirectionContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DirectionProvider>
      <App />
    </DirectionProvider>
  </React.StrictMode>
);
