import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log("%c🚀 Powered by 𝙱𝙹𝙴 ~ Clan ", "color: #ef4444; font-size: 20px; font-weight: bold; font-family: sans-serif;");

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
