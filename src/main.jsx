import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/anton'
import '@fontsource/tinos/latin-700.css'
import '@fontsource/alfa-slab-one/latin-400.css'
import '@fontsource/jost/latin-900.css'
import '@fontsource/arsenal/latin-700.css'
import App from './App.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
