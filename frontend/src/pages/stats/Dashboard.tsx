import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend
} from 'chart.js'
import api from '../../api/client'
import { ArrowLeft, Settings, GitBranch, History, Brain } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export default function Dashboard() {
  const { id } = useParams()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/stats/dashboard/${id}`).then((res) => setData(res.data)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!data) return <p className="text-gray-500">No hay datos</p>

  const humedadChart = {
    labels: data.humedades?.map((h: any) => `${h.hora}`).reverse() || [],
    datasets: [{
      label: 'Humedad (%)',
      data: data.humedades?.map((h: any) => h.valor).reverse() || [],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.3,
    }],
  }

  const tempChart = {
    labels: data.temperaturas?.map((t: any) => `${t.hora}`).reverse() || [],
    datasets: [{
      label: 'Temperatura (°C)',
      data: data.temperaturas?.map((t: any) => t.valor).reverse() || [],
      borderColor: '#ef4444',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      tension: 0.3,
    }],
  }

  return (
    <div>
      <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
        <Link to={`/lotes/${id}`} className="text-gray-500 hover:text-gray-700 shrink-0"><ArrowLeft size={20} /></Link>
        <h1 className="text-xl md:text-3xl font-bold text-gray-800 truncate">Dashboard: {data.lote.nombre_lote}</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Días activo', value: data.lote.dias_activos },
          { label: 'Cantidad actual', value: data.lote.cantidad_actual },
          { label: 'Etapa', value: data.lote.estado },
          { label: 'Efectividad', value: `${data.lote.cantidad_actual && data.lote.cantidad_inicial ? ((data.lote.cantidad_actual / data.lote.cantidad_inicial) * 100).toFixed(1) : 0}%` },
        ].map((item) => (
          <div key={item.label} className="card text-center">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="text-2xl font-bold text-gray-800 capitalize mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">Valores Óptimos</h3>
            <Link to={`/dashboard/${id}/config`} className="text-blue-500 hover:text-blue-700"><Settings size={18} /></Link>
          </div>
          <div className="space-y-2">
            <p>Humedad óptima: <span className="font-semibold">{data.lote.humedad_optima}%</span></p>
            <p>Temperatura óptima: <span className="font-semibold">{data.lote.temperatura_optima}°C</span></p>
            <p>Riego umbral: <span className="font-semibold">{data.lote.riego}%</span></p>
            <p>Intervalo: <span className="font-semibold">{data.lote.intervalo} min</span></p>
          </div>
        </div>

        {data.sensor && (
          <div className="card">
            <h3 className="font-semibold text-gray-700 mb-4">Valores en Vivo</h3>
            <p>Sensor: <span className="font-semibold">{data.sensor.nombre}</span> ({data.sensor.tipo})</p>
            <p className="text-sm text-gray-500 mt-2">Conectado a Firebase para lecturas en tiempo real</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-4">Historial de Humedad</h3>
          {data.humedades?.length > 0 ? <Line data={humedadChart} options={{ responsive: true }} /> : <p className="text-gray-400 text-center py-8">Sin datos</p>}
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-4">Historial de Temperatura</h3>
          {data.temperaturas?.length > 0 ? <Line data={tempChart} options={{ responsive: true }} /> : <p className="text-gray-400 text-center py-8">Sin datos</p>}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to={`/avance/${id}`} className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-white font-medium shadow-lg hover:scale-105 transition text-sm md:text-base"><GitBranch size={16} /> Avanzar</Link>
        <Link to={`/historial/${id}`} className="flex-1 sm:flex-none justify-center btn-primary flex items-center gap-2"><History size={16} /> Historial</Link>
        <Link to={`/ia/${id}`} className="flex-1 sm:flex-none justify-center btn-ia flex items-center gap-2"><Brain size={16} /> GardenIA</Link>
      </div>
    </div>
  )
}
