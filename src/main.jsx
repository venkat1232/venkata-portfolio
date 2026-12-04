import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Privacy-friendly analytics (no cookies, no consent banner needed).
// Only loads when VITE_PLAUSIBLE_DOMAIN is set, e.g. in a .env file: VITE_PLAUSIBLE_DOMAIN=vkjarugula.com
const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
if (plausibleDomain && import.meta.env.PROD) {
  const script = document.createElement('script')
  script.defer = true
  script.dataset.domain = plausibleDomain
  script.src = 'https://plausible.io/js/script.js'
  document.head.appendChild(script)
}

// Feeds the pointer position to the .spotlight hover glow (see index.css).
document.addEventListener('pointermove', (e) => {
  const card = e.target instanceof Element ? e.target.closest('.spotlight') : null
  if (!card) return
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--x', `${e.clientX - rect.left}px`)
  card.style.setProperty('--y', `${e.clientY - rect.top}px`)
}, { passive: true })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
