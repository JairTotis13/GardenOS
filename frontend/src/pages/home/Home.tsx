import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Leaf, Wifi } from 'lucide-react'
import api from '../../api/client'

interface HomeStats {
  lote: {
    id_lote: number
    nombre_lote: string
    cantidad_actual: number
    estado: string
    fecha_inicial: string
    planta_nombre: string
    planta_imagen: string
  } | null
  sensor: {
    id_sensor: number
    nombre: string
    tipo: string
    lote_nombre: string
    url_conexion: string
    valor: number
  } | null
}

export default function Home() {
  const [stats, setStats] = useState<HomeStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/stats/home').then((res) => {
      setStats(res.data)
    }).finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Panel Principal</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Leaf className="text-green-600" size={24} />
            <h2 className="text-lg font-semibold text-gray-700">Mi Lote</h2>
          </div>
          {stats?.lote ? (
            <Link to={`/dashboard/${stats.lote.id_lote}`} className="block">
              {stats.lote.planta_imagen && (
                <img src={stats.lote.planta_imagen} alt="" className="w-full h-40 object-cover rounded-xl mb-3" />
              )}
              <h3 className="font-semibold text-gray-800">{stats.lote.nombre_lote}</h3>
              <p className="text-sm text-gray-500">{stats.lote.planta_nombre} - {stats.lote.estado}</p>
              <p className="text-sm font-medium text-green-600 mt-1">{stats.lote.cantidad_actual} plantas activas</p>
            </Link>
          ) : (
            <Link to="/plantas" className="block text-center py-8 text-gray-400 hover:text-green-600 transition">
              <Leaf size={40} className="mx-auto mb-2" />
              <p>Crea tu primer lote</p>
            </Link>
          )}
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Wifi className="text-blue-600" size={24} />
            <h2 className="text-lg font-semibold text-gray-700">Sensor IoT</h2>
          </div>
          {stats?.sensor ? (
            <Link to={`/sensores/${stats.sensor.id_sensor}`} className="block">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                  {stats.sensor.tipo?.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500">{stats.sensor.lote_nombre}</span>
              </div>
              <h3 className="font-semibold text-gray-800">{stats.sensor.nombre}</h3>
              <p className="text-sm text-gray-500 mt-1">
                Última lectura: {stats.sensor.valor ? `${stats.sensor.valor}%` : 'Sin datos'}
              </p>
            </Link>
          ) : (
            <Link to="/sensores/add" className="block text-center py-8 text-gray-400 hover:text-blue-600 transition">
              <Wifi size={40} className="mx-auto mb-2" />
              <p>Agregar sensor</p>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
