/* =====================================================================
   Ponto de entrada — monta a aplicação React no DOM.
   BrowserRouter habilita o roteamento client-side (React Router v6).
   ===================================================================== */

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
)
