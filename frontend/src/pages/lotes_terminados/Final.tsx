import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend
} from 'chart.js'
import api from '../../api/client'
import { ArrowLeft } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export default function Final() {
  const { id } = useParams()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/stats/dashboard/${id}`).then((res) => setData(res.data)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!data) return <p className="text-gray-500">No hay datos</p>

  const humedadChart = {
    labels: data.humedades?.map((h: any) => h.hora).reverse() || [],
    datasets: [{
      label: 'Humedad (%)',
      data: data.humedades?.map((h: any) => h.valor).reverse() || [],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.3,
    }],
  }

  const tempChart = {
    labels: data.temperaturas?.map((t: any) => t.hora).reverse() || [],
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
      <Link to={`/lotes-terminados/${id}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Estadísticas Finales</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-4">Humedad</h3>
          {data.humedades?.length > 0 ? <Line data={humedadChart} options={{ responsive: true }} /> : <p className="text-gray-400 text-center py-8">Sin datos</p>}
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-4">Temperatura</h3>
          {data.temperaturas?.length > 0 ? <Line data={tempChart} options={{ responsive: true }} /> : <p className="text-gray-400 text-center py-8">Sin datos</p>}
        </div>
      </div>
    </div>
  )
}
