import { createRoot } from 'react-dom/client'
import { SiteProvider } from './state/SiteContext'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <SiteProvider>
    <App />
  </SiteProvider>,
)
