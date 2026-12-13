import './fixedRaf';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './touchTargets.css';
import './landscapeFit'; // 手機橫放：畫面縮成一屏、按鈕浮在兩側
import './fitZoom'; // 手機直向：遊戲區縮放到一屏

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
