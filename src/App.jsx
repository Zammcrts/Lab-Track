import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './AuthContext'
import RutaProtegida from './components/RutaProtegida'
import Login from './components/Login'
import Registro from './components/Registro'
import RecuperarContrasena from './components/RecuperarContrasena'
import Inicio from './components/Inicio'
import Buscar from './components/Buscar'
import Bolsita from './components/Bolsita'
import Prestamos from './components/Prestamos'
import Historial from './components/Historial'
import Perfil from './components/Perfil'
import Solicitudes from './components/Solicitudes'
import PrestamosActivos from './components/PrestamosActivos'
import Inventario from './components/Inventario'
import Devoluciones from './components/Devoluciones'
import Reportes from './components/Reportes'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/recuperar" element={<RecuperarContrasena />} />

          {/* Pantallas del estudiante */}
          <Route element={<RutaProtegida rol="estudiante" />}>
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/buscar" element={<Buscar />} />
            <Route path="/bolsita" element={<Bolsita />} />
            <Route path="/prestamos" element={<Prestamos />} />
            <Route path="/historial" element={<Historial />} />
            <Route path="/perfil" element={<Perfil />} />
          </Route>

          {/* Pantallas del encargado */}
          <Route element={<RutaProtegida rol="encargado" />}>
            <Route path="/encargado/solicitudes" element={<Solicitudes />} />
            <Route path="/encargado/prestamos" element={<PrestamosActivos />} />
            <Route path="/encargado/inventario" element={<Inventario />} />
            <Route path="/encargado/devoluciones" element={<Devoluciones />} />
            <Route path="/encargado/reportes" element={<Reportes />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
