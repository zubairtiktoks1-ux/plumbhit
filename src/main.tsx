import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Router } from 'wouter';
import App from './App.tsx';
import './index.css';
import { SsrDataProvider, SsrPayload } from './utils/ssrDataContext';

const rootEl = document.getElementById('root')!;
const ssrScript = document.getElementById('__SSR_DATA__');
let ssrPayload: SsrPayload = {};

if (ssrScript?.textContent) {
  try {
    ssrPayload = JSON.parse(ssrScript.textContent) as SsrPayload;
  } catch {
    ssrPayload = {};
  }
}

const tree = (
  <StrictMode>
    <SsrDataProvider value={ssrPayload}>
      <Router>
        <App />
      </Router>
    </SsrDataProvider>
  </StrictMode>
);

if (rootEl.getAttribute('data-ssr') === 'true' && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
