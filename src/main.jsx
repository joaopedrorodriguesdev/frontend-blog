import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes } from 'react-router'
import { Route } from 'react-router';
import './styles/css.css';
import Button from './components/button/Button';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Button>Register</Button>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
