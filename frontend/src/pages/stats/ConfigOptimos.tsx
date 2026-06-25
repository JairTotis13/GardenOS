import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'
import { ArrowLeft } from 'lucide-react'

export default function ConfigOptimos() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ temperatura_optima: 22, humedad_optima: 60, riego: 30, intervalo: 60 })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get(`/api/lotes/${id}`).then((res) => {
      setForm({
        temperatura_optima: res.data.temperatura_optima,
        humedad_optima: res.data.humedad_optima,
        riego: res.data.riego || 30,
        intervalo: res.data.intervalo || 60,
      })
    })
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.put(`/api/lotes/${id}/optimos`, form)
      toast.success('Valores actualizados')
      navigate(`/dashboard/${id}`)
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <Link to={`/dashboard/${id}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Configurar Valores Óptimos</h1>

      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Temperatura óptima (°C)</label>
          <input type="number" value={form.temperatura_optima} onChange={(e) => setForm({ ...form, temperatura_optima: Number(e.target.value) })} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Humedad óptima (%)</label>
          <input type="number" value={form.humedad_optima} onChange={(e) => setForm({ ...form, humedad_optima: Number(e.target.value) })} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Umbral de riego (%)</label>
          <input type="number" value={form.riego} onChange={(e) => setForm({ ...form, riego: Number(e.target.value) })} className="input-field" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Intervalo de registro (minutos)</label>
          <input type="number" min={1} max={1000} value={form.intervalo} onChange={(e) => setForm({ ...form, intervalo: Number(e.target.value) })} className="input-field" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Guardando...' : 'Guardar'}
        </button>
      </form>
    </div>
  )
}
