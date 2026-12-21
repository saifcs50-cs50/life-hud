import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary'
import { isDemoMode } from './lib/db'
import { ensureDemoSeed } from './lib/demo'

async function boot() {
  if (isDemoMode()) {
    // A failed seed still renders the app, which reports storage errors itself.
    await ensureDemoSeed().catch(() => {})
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ErrorBoundary>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <App />
        </BrowserRouter>
      </ErrorBoundary>
    </StrictMode>,
  )
}

void boot()
