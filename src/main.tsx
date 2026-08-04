import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { setupEnterpriseModules } from 'ag-charts-enterprise';
import App from './App';
import './index.css';

// Enterprise 機能（Zoom / Navigator / Animation / Crosshair 等）を有効化
// ライセンス未設定でもローカル検証可能（透かし表示あり）
setupEnterpriseModules();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
