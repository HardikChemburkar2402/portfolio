import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/app.css'
import App from './App.jsx'

const rootEl = document.getElementById('root')
const ssrLang = rootEl?.dataset?.ssrLang || ''

function detectClientLang() {
  try {
    const params = new URLSearchParams(window.location.search || '')
    if (params.has('lang')) {
      const raw = (params.get('lang') || '').trim().toLowerCase()
      return raw === 'jp' || raw === 'ja' ? 'jp' : 'en'
    }
    if (/(^|\/)jp\/?$/i.test(window.location.pathname || '')) return 'jp'
    const stored = window.localStorage.getItem('hc_portfolio_lang')
    if (stored === 'jp' || stored === 'en') return stored
  } catch {
    // ignore storage/URL errors
  }
  return ssrLang || 'en'
}

const tree = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootEl && rootEl.hasChildNodes() && ssrLang && ssrLang === detectClientLang()) {
  hydrateRoot(rootEl, tree)
} else if (rootEl) {
  createRoot(rootEl).render(tree)
}
