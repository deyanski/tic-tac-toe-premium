import React from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AppError } from './AppError'
import './index.css'

const rootEl = document.getElementById('root')
if (!rootEl) throw new AppError('Root mount point #root not found in document')
createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
