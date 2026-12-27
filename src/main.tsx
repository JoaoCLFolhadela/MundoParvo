import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './lockPage';
import App from './App';
import { Catch, Lost } from './components/Catch';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Catch fallback={<Lost />}><App /></Catch>
  </StrictMode>,
);
