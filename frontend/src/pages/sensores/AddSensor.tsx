import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'

export default function AddSensor() {
  const navigate = useNavigate()
  const [lotes, setLotes] = useState<any[]>([])
  const [form, setForm] = useState({ nombre: '', tipo: 'dht22', id_lote: 0, url_conexion: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get('/api/lotes').then((res) => setLotes(res.data))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = { ...form, id_lote: form.id_lote || undefined }
      await api.post('/api/sensores', payload)
      toast.success('Sensor creado')
      navigate('/sensores')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Nuevo Sensor</h1>
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Nombre</label>
          <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="input-field" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Tipo</label>
          <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="input-field">
            <option value="dht22">DHT22</option>
            <option value="dht11">DHT11</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Lote vinculado</label>
          <select value={form.id_lote} onChange={(e) => setForm({ ...form, id_lote: Number(e.target.value) })} className="input-field">
            <option value={0}>Sin lote</option>
            {lotes.map((l) => (
              <option key={l.id_lote} value={l.id_lote}>{l.nombre_lote}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">URL de conexión (Firebase)</label>
          <input value={form.url_conexion} onChange={(e) => setForm({ ...form, url_conexion: e.target.value })} className="input-field" placeholder="https://..." />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Creando...' : 'Crear Sensor'}
        </button>
      </form>
    </div>
  )
}
