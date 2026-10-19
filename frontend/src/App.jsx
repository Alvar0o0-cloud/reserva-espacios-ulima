import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { rutasCatalogo } from './features/catalogo/rutasCatalogo.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {rutasCatalogo}
        <Route path="/" element={<Navigate to="/espacios" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
