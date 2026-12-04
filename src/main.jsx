import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { FINE, REDUCED } from './env'
import './styles.css'

document.documentElement.classList.add('js')
if (FINE && !REDUCED) document.documentElement.classList.add('fine')
createRoot(document.getElementById('root')).render(<App />)

// Register the service worker in production builds so the site installs and works offline.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  addEventListener('load', () => { navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {}) })
}
