import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./main.css";
import "./assets/css/fonts.css";
import "./assets/css/style.css";
import "./assets/css/tailwind.css";
import { router } from './router.jsx';
import { I18nextProvider } from 'react-i18next';
import { RouterProvider } from 'react-router-dom';
import i18n from "./layouts/i18n/i18next.js"
createRoot(document.getElementById('root')).render(
  <StrictMode>  
    <I18nextProvider i18n={i18n}>
<RouterProvider router={router}/> 
    </I18nextProvider>
  </StrictMode>,
)
