import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

import Bienvenida from './pages/bienvenida/Bienvenida'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import Home from './pages/home/Home'
import Perfil from './pages/perfil/Perfil'
import Plantas from './pages/plantas/Plantas'
import ViewPlanta from './pages/plantas/ViewPlanta'
import AddPlanta from './pages/plantas/AddPlanta'
import Lotes from './pages/lotes/Lotes'
import ViewLote from './pages/lotes/ViewLote'
import AddLote from './pages/lotes/AddLote'
import Sensores from './pages/sensores/Sensores'
import ViewSensor from './pages/sensores/ViewSensor'
import AddSensor from './pages/sensores/AddSensor'
import Dashboard from './pages/stats/Dashboard'
import ConfigOptimos from './pages/stats/ConfigOptimos'
import Historial from './pages/historial/Historial'
import Avance from './pages/avance/Avance'
import LotesTerminados from './pages/lotes_terminados/LotesTerminados'
import ViewLoteTerminado from './pages/lotes_terminados/ViewLoteTerminado'
import Final from './pages/lotes_terminados/Final'
import IAPage from './pages/ia/IAPage'
import Zen from './pages/zen/Zen'
import DrawFlowers from './pages/zen/DrawFlowers'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Bienvenida />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/home" element={<Home />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/plantas" element={<Plantas />} />
            <Route path="/plantas/:id" element={<ViewPlanta />} />
            <Route path="/plantas/add" element={<AddPlanta />} />
            <Route path="/lotes" element={<Lotes />} />
            <Route path="/lotes/:id" element={<ViewLote />} />
            <Route path="/lotes/add/:plantaId" element={<AddLote />} />
            <Route path="/sensores" element={<Sensores />} />
            <Route path="/sensores/:id" element={<ViewSensor />} />
            <Route path="/sensores/add" element={<AddSensor />} />
            <Route path="/dashboard/:id" element={<Dashboard />} />
            <Route path="/dashboard/:id/config" element={<ConfigOptimos />} />
            <Route path="/historial/:id" element={<Historial />} />
            <Route path="/avance/:id" element={<Avance />} />
            <Route path="/lotes-terminados" element={<LotesTerminados />} />
            <Route path="/lotes-terminados/:id" element={<ViewLoteTerminado />} />
            <Route path="/lotes-terminados/:id/final" element={<Final />} />
            <Route path="/ia/:id" element={<IAPage />} />
            <Route path="/zen" element={<Zen />} />
            <Route path="/zen/flowers" element={<DrawFlowers />} />
            <Route path="/ayuda" element={<div className="p-8"><h1 className="text-2xl font-bold">Ayuda</h1><p className="mt-4 text-gray-600">Centro de ayuda de GardenOS</p></div>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
