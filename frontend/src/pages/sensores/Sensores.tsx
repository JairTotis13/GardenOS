import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/client'
import { Plus, Wifi } from 'lucide-react'
import TileGrid from '../../components/TileGrid'

export default function Sensores() {
  const [sensores, setSensores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/sensores').then((res) => setSensores(res.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Mis Sensores</h1>
        <Link to="/sensores/add" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Agregar Sensor
        </Link>
      </div>

      <TileGrid>
        {sensores.map((s) => (
          <Link key={s.id_sensor} to={`/sensores/${s.id_sensor}`} className="tile">
            <div className="flex flex-col items-center justify-center py-8">
              <Wifi size={48} className="text-blue-500 mb-3" />
              <h3 className="font-semibold text-gray-800 text-lg">{s.nombre}</h3>
              <span className="mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">{s.tipo?.toUpperCase()}</span>
              {s.valor && <p className="text-sm text-gray-500 mt-2">{s.valor}%</p>}
            </div>
          </Link>
        ))}
      </TileGrid>

      {sensores.length === 0 && !loading && (
        <div className="text-center py-20 text-gray-400">
          <Wifi size={48} className="mx-auto mb-3" />
          <p className="text-lg">No tienes sensores</p>
          <Link to="/sensores/add" className="btn-primary mt-4 inline-block">Agregar tu primer sensor</Link>
        </div>
      )}
    </div>
  )
}
