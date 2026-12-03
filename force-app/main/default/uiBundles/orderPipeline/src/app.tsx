import { createBrowserRouter, RouterProvider } from 'react-router';
import { routes } from '@/routes';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import '@salesforce/platform-sdk/ui-embedding';

// Normalize basename: strip trailing slash so it matches URLs like /lwr/application/ai/c-app
const sfdcEnv = (globalThis as any).SFDC_ENV;
console.info('[OCC React] Runtime environment snapshot', {
  sfdcEnvAvailable: !!sfdcEnv,  
  sfdcEnvKeys: sfdcEnv && typeof sfdcEnv === 'object' ? Object.keys(sfdcEnv) : [],
  sfdcEnvSnapshot: (() => { try { return JSON.stringify(sfdcEnv); } catch { return '[unserializable]'; } })(),
  url: window.location.href
});

const rawBasePath = sfdcEnv?.basePath;
const basename =
  typeof rawBasePath === 'string' ? rawBasePath.replace(/\/+$/, '') : undefined;
const router = createBrowserRouter(routes, { basename });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
