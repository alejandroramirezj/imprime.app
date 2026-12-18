import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { CookieNotice } from "@/components/layout/CookieNotice"
import { CadenasPage } from "@/pages/CadenasPage"
import { ClientesPage } from "@/pages/ClientesPage"
import { EmpresasPage } from "@/pages/EmpresasPage"
import { LocationsPage } from "@/pages/LocationsPage"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientesPage />} />
        <Route path="/empresas" element={<EmpresasPage />} />
        <Route path="/cadenas" element={<CadenasPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/location/:slug" element={<LocationsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CookieNotice />
    </BrowserRouter>
  )
}

export default App
