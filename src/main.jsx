import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { TemaSaglayici } from './context/TemaContext'
import { DilSaglayici } from './context/DilContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DilSaglayici>
      <TemaSaglayici>
        <App />
      </TemaSaglayici>
    </DilSaglayici>
  </React.StrictMode>,
)