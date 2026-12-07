import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes } from 'react-router'
import { Route } from 'react-router';
import './styles/css.css';
import Button from './components/button/Button';
import FormInput from './components/FormInput/FormInput';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Button>Botão massa</Button>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
