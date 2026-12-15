import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './Root.jsx'
import { initSmoothScroll } from './smooth.js'
import './styles.css'

initSmoothScroll()
createRoot(document.getElementById('root')).render(<App />)
