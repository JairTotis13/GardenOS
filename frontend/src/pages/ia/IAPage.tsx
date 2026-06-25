import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../../api/client'
import { ArrowLeft, Brain, RefreshCw } from 'lucide-react'

export default function IAPage() {
  const { id } = useParams()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [regenerating, setRegenerating] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/api/ia/${id}`)
      setData(res.data)
    } catch (err: any) {
      setData({ recommendation: 'Error al obtener recomendaciones' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [id])

  const handleRegenerate = async () => {
    setRegenerating(true)
    await loadData()
    setRegenerating(false)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Link to={`/dashboard/${id}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <div className="flex items-center justify-between mb-6 md:mb-8">
        <div className="flex items-center gap-3">
          <Brain className="text-purple-600" size={32} />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">GardenIA</h1>
        </div>
        <button onClick={handleRegenerate} disabled={regenerating} className="btn-ia flex items-center gap-2">
          <RefreshCw size={16} className={regenerating ? 'animate-spin' : ''} /> Regenerar
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500" /></div>
      ) : (
        <div className="card">
          {data?.data && (
            <div className="grid grid-cols-2 gap-4 mb-6 bg-purple-50 rounded-xl p-4">
              <div><p className="text-xs text-purple-600">Planta</p><p className="font-semibold">{data.data.planta_nombre}</p></div>
              <div><p className="text-xs text-purple-600">Estado</p><p className="font-semibold capitalize">{data.data.estado}</p></div>
              <div><p className="text-xs text-purple-600">Humedad prom</p><p className="font-semibold">{data.data.avg_humedad}%</p></div>
              <div><p className="text-xs text-purple-600">Temp prom</p><p className="font-semibold">{data.data.avg_temperatura}°C</p></div>
              <div><p className="text-xs text-purple-600">Cantidad</p><p className="font-semibold">{data.data.cantidad_actual} uds</p></div>
              <div><p className="text-xs text-purple-600">Riegos</p><p className="font-semibold">{data.data.total_riegos}</p></div>
            </div>
          )}
          <div className="prose prose-green max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {data?.recommendation || 'Sin recomendación disponible'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
