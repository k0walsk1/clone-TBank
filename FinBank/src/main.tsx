import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import Registration from './pages/Registration';
import Auth from './pages/Auth';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Auth />} />
        <Route path='/layout' element={<App />} />
        <Route path='/register' element={<Registration />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
