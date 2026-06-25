import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/client'
import { Plus } from 'lucide-react'
import TileGrid from '../../components/TileGrid'

export default function Lotes() {
  const [lotes, setLotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/lotes').then((res) => setLotes(res.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Mis Lotes</h1>
      </div>

      <TileGrid>
        {lotes.map((l) => (
          <Link key={l.id_lote} to={`/lotes/${l.id_lote}`} className="tile p-0">
            <div className="h-52 bg-gray-100 flex items-center justify-center overflow-hidden">
              {l.planta_imagen ? (
                <img src={l.planta_imagen} alt={l.nombre_lote} className="w-full h-full object-cover" />
              ) : (
                <span className="text-5xl">🌿</span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 text-lg">{l.nombre_lote}</h3>
              <p className="text-sm text-gray-500">{l.planta_nombre}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">{l.estado}</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">{l.cantidad_actual} uds</span>
              </div>
            </div>
          </Link>
        ))}
      </TileGrid>

      {lotes.length === 0 && !loading && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">No tienes lotes activos</p>
          <p className="text-sm mt-1">Crea un lote desde una planta</p>
        </div>
      )}
    </div>
  )
}
