import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const ESTADOS = ['germinacion', 'siembra', 'crecimiento', 'cosecha', 'finalizado']

export default function Avance() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [avance, setAvance] = useState<any>(null)
  const [selectedEstado, setSelectedEstado] = useState('')
  const [cantidad, setCantidad] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/avance/${id}`).then((res) => {
      setAvance(res.data)
      if (res.data.posibles_estados.length > 0) {
        setSelectedEstado(res.data.posibles_estados[0])
      }
      setCantidad(res.data.cantidad_actual)
    }).finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post(`/api/avance/${id}`, { estado: selectedEstado, cantidad_actual: cantidad })
      toast.success('Lote avanzado correctamente')
      if (selectedEstado === 'finalizado') {
        navigate('/lotes-terminados')
      } else {
        navigate(`/dashboard/${id}`)
      }
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!avance) return <p className="text-gray-500">Lote no encontrado</p>

  return (
    <div className="max-w-xl mx-auto">
      <Link to={`/dashboard/${id}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Avanzar Lote</h1>

      <div className="card mb-6">
        <p className="text-sm text-gray-500">Estado actual</p>
        <p className="text-xl font-semibold capitalize text-green-700">{avance.estado_actual}</p>
        <p className="text-sm text-gray-500 mt-2">Cantidad actual: {avance.cantidad_actual}</p>
      </div>

      {avance.posibles_estados.length > 0 ? (
        <form onSubmit={handleSubmit} className="card space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Nuevo estado</label>
            <select value={selectedEstado} onChange={(e) => setSelectedEstado(e.target.value)} className="input-field">
              {avance.posibles_estados.map((e: string) => (
                <option key={e} value={e}>{e.toUpperCase()}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Cantidad actual</label>
            <input type="number" max={avance.cantidad_actual} value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} className="input-field" required />
          </div>
          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
            <ArrowRight size={16} /> Avanzar
          </button>
        </form>
      ) : (
        <div className="text-center py-10 text-gray-400">
          <p>Este lote ya está en su estado final</p>
        </div>
      )}
    </div>
  )
}
