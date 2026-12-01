import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
/* Latin subsets only: the page is English and this keeps the font payload small. */
import '@fontsource-variable/montserrat/wght.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/yellowtail/latin-400.css';
import './styles/theme.css';
import './styles/app.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
