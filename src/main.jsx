import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SalesDashboard from './pages/SalesDashboard'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SalesDashboard />
  </StrictMode>,
)
