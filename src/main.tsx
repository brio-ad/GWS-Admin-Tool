import '@fontsource/inter/400.css'; import '@fontsource/inter/500.css'; import '@fontsource/inter/600.css'; import '@fontsource/inter/700.css'; import {Guide} from './Guide'; import {About} from './About';
import React from 'react';
import { Contact } from './Contact';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './refinement.css';
import './features.css';
const isTest = /^\/test\/?$/.test(location.pathname);
const TestHome = React.lazy(() => import('./TestHome'));
const page = isTest ? <React.Suspense fallback={null}><TestHome /></React.Suspense>
  : /^\/contact(?:-us)?\/?$/.test(location.pathname) ? <Contact />
  : location.pathname.startsWith('/features') ? <Guide />
  : location.pathname.startsWith('/about') ? <About /> : <App />;
createRoot(document.getElementById('root')!).render(<React.StrictMode>{page}</React.StrictMode>);

