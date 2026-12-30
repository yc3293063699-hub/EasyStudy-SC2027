import React from 'react';
import ReactDOM from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles/liquid-glass.css';
import App from './App';
import { ErrorBoundary } from './components/common/ErrorBoundary';

// 仅在 Web 生产构建下注册轻量离线 PWA Service Worker（跳过开发环境与 Capacitor 原生壳）
const isNativeShell = typeof window !== 'undefined' && 'Capacitor' in window;
if (import.meta.env.PROD && !isNativeShell && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // 忽略不支持或受限 WebView 下的注册失败
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
