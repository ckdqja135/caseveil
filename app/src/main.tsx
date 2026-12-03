import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { guardDevtools } from './devtoolsGuard'

// Developers keep their tools while running `npm run dev`.
if (import.meta.env.PROD) guardDevtools()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
