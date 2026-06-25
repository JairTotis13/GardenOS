import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../../api/client'
import { ArrowLeft, BarChart3, History } from 'lucide-react'

export default function ViewLoteTerminado() {
  const { id } = useParams()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/lotes_terminados/${id}`).then((res) => setData(res.data)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!data) return <p className="text-gray-500">Lote terminado no encontrado</p>

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/lotes-terminados" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <div className="card min-w-0">
        {data.planta_imagen && (
          <div className="h-64 bg-gray-100 rounded-xl overflow-hidden mb-6">
            <img src={data.planta_imagen} alt="" className="w-full h-full object-cover" />
          </div>
        )}

        <h2 className="text-xl md:text-2xl font-bold text-gray-800 truncate min-w-0">{data.nombre_lote}</h2>
        <p className="text-gray-500">{data.planta_nombre}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500">Días total</p>
            <p className="text-2xl font-bold text-gray-800">{data.dias}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500">Eficacia</p>
            <p className="text-2xl font-bold text-green-600">{data.eficacia?.toFixed(1)}%</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500">Cantidad inicial</p>
            <p className="text-2xl font-bold">{data.cantidad_inicial}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-500">Cantidad cosechada</p>
            <p className="text-2xl font-bold">{data.cantidad_final}</p>
          </div>
        </div>

        {data.avg_humedad !== null && (
          <div className="mt-6 bg-blue-50 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-blue-600">Humedad promedio</p>
              <p className="text-lg font-semibold">{data.avg_humedad}%</p>
            </div>
            <div>
              <p className="text-sm text-blue-600">Temperatura promedio</p>
              <p className="text-lg font-semibold">{data.avg_temperatura}°C</p>
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          <Link to={`/historial/${id}`} className="btn-primary flex items-center gap-2">
            <History size={16} /> Historial
          </Link>
          <Link to={`/lotes-terminados/${id}/final`} className="btn-edit flex items-center gap-2">
            <BarChart3 size={16} /> Ver gráficas
          </Link>
        </div>
      </div>
    </div>
  )
}
