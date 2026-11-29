import React from 'react';
import { renderToString } from 'react-dom/server';
import { Router } from 'wouter';
import App from './App';
import { SsrDataProvider, SsrPayload } from './utils/ssrDataContext';

export function renderAppToString(
  ssrPath: string,
  ssrSearch = '',
  ssrData: SsrPayload = {}
): string {
  return renderToString(
    <SsrDataProvider value={ssrData}>
      <Router ssrPath={ssrPath} ssrSearch={ssrSearch}>
        <App />
      </Router>
    </SsrDataProvider>
  );
}
