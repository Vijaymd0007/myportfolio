import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { FINE, REDUCED } from './env'
import './styles.css'

document.documentElement.classList.add('js')
if (FINE && !REDUCED) document.documentElement.classList.add('fine')
createRoot(document.getElementById('root')).render(<App />)
