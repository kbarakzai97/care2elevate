import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/capriola/latin-400.css'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-500.css'
import '@fontsource/source-sans-3/latin-600.css'
import '@fontsource/source-sans-3/latin-700.css'
import './index.css'
import App from './App.jsx'

// Deep links on GitHub Pages: 404.html sends unknown paths here as ?p=<path>&h=<hash>.
// Put the real path back in the address bar before the router reads it.
// (Lives here rather than inline in index.html so the Content-Security-Policy can forbid inline scripts.)
const redirect = new URLSearchParams(window.location.search)
const redirectPath = redirect.get('p')
if (redirectPath) {
  window.history.replaceState(null, '', redirectPath + (redirect.get('h') || ''))
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
