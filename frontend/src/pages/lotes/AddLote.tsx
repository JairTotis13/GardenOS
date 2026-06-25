import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'

export default function AddLote() {
  const { plantaId } = useParams()
  const navigate = useNavigate()
  const [planta, setPlanta] = useState<any>(null)
  const [form, setForm] = useState({
    id_planta: Number(plantaId),
    nombre_lote: '',
    fecha_inicial: new Date().toISOString().split('T')[0],
    estado: 'germinacion',
    cantidad: 1,
    humedad_optima: 60,
    temperatura_optima: 22,
    riego: 30,
    intervalo: 60,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get(`/api/plantas/${plantaId}`).then((res) => setPlanta(res.data)).catch(() => navigate('/plantas'))
  }, [plantaId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/api/lotes', form)
      toast.success('Lote creado')
      navigate('/lotes')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Nuevo Lote</h1>

      {planta && (
        <div className="card mb-6 flex items-center gap-4">
          {planta.imagen && <img src={planta.imagen} alt="" className="w-16 h-16 rounded-xl object-cover" />}
          <div>
            <p className="font-semibold">{planta.nombre}</p>
            <p className="text-sm text-gray-500">{planta.tipo}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Nombre del lote</label>
          <input value={form.nombre_lote} onChange={(e) => setForm({ ...form, nombre_lote: e.target.value })} className="input-field" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Fecha inicial</label>
          <input type="date" value={form.fecha_inicial} onChange={(e) => setForm({ ...form, fecha_inicial: e.target.value })} className="input-field" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Estado</label>
          <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })} className="input-field">
            <option value="germinacion">Germinación</option>
            <option value="siembra">Siembra</option>
            <option value="crecimiento">Crecimiento</option>
            <option value="cosecha">Cosecha</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Cantidad</label>
          <input type="number" min={1} value={form.cantidad} onChange={(e) => setForm({ ...form, cantidad: Number(e.target.value) })} className="input-field" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Humedad óptima (%)</label>
            <input type="number" value={form.humedad_optima} onChange={(e) => setForm({ ...form, humedad_optima: Number(e.target.value) })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Temperatura óptima (°C)</label>
            <input type="number" value={form.temperatura_optima} onChange={(e) => setForm({ ...form, temperatura_optima: Number(e.target.value) })} className="input-field" />
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Creando...' : 'Crear Lote'}
        </button>
      </form>
    </div>
  )
}
