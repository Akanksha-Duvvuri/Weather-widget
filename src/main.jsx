import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SearchBox from './SearchBox'
import InfoBox from './infoBox'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SearchBox />
    <InfoBox />
  </StrictMode>,
)
