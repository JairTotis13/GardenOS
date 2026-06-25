import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../../api/client'
import { ArrowLeft, Circle } from 'lucide-react'

export default function Historial() {
  const { id } = useParams()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/stats/historial/${id}`).then((res) => setData(res.data)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>

  return (
    <div>
      <Link to={`/dashboard/${id}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Historial del Lote</h1>

      {data?.registros && data.registros.length > 0 ? (
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-green-200 transform -translate-x-1/2" />

          <div className="space-y-8">
            {data.registros.map((r: any, i: number) => (
              <div key={i} className={`flex items-center ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className="w-full md:w-[45%]">
                  <div className="card">
                    <div className="flex items-center gap-2 mb-2">
                      <Circle size={12} className="text-green-500 fill-green-500" />
                      <span className="capitalize font-semibold text-gray-800">{r.estado}</span>
                    </div>
                    <p className="text-sm text-gray-500">{r.fecha}</p>
                    <p className="text-sm text-gray-600">Cantidad: {r.cantidad}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-400 text-center py-20">Sin registros en el historial</p>
      )}
    </div>
  )
}
