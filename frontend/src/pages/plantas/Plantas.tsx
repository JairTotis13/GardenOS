import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/client'
import { Plus } from 'lucide-react'
import TileGrid from '../../components/TileGrid'

interface Planta {
  id_planta: number
  nombre: string
  tipo: string
  descripcion: string
  imagen: string | null
}

export default function Plantas() {
  const [plantas, setPlantas] = useState<Planta[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/plantas').then((res) => setPlantas(res.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Mis Plantas</h1>
        <Link to="/plantas/add" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Agregar
        </Link>
      </div>

      <TileGrid>
        {plantas.map((p) => (
          <Link key={p.id_planta} to={`/plantas/${p.id_planta}`} className="tile p-0">
            <div className="h-52 bg-gray-100 flex items-center justify-center overflow-hidden">
              {p.imagen ? (
                <img src={p.imagen} alt={p.nombre} className="w-full h-full object-cover" />
              ) : (
                <span className="text-5xl">🌱</span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 text-lg">{p.nombre}</h3>
              <span className="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                {p.tipo}
              </span>
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">{p.descripcion}</p>
            </div>
          </Link>
        ))}
      </TileGrid>

      {plantas.length === 0 && !loading && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">No tienes plantas registradas</p>
          <Link to="/plantas/add" className="btn-primary mt-4 inline-block">Agregar tu primera planta</Link>
        </div>
      )}
    </div>
  )
}
