import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'
import { ArrowLeft, Edit3, Trash2, Check, X, Unlink, Link2, Wifi } from 'lucide-react'

export default function ViewSensor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [sensor, setSensor] = useState<any>(null)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ nombre: '', tipo: '', id_lote: 0, url_conexion: '' })
  const [lotes, setLotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get(`/api/sensores/${id}`),
      api.get('/api/lotes'),
    ]).then(([sensorRes, lotesRes]) => {
      setSensor(sensorRes.data)
      setLotes(lotesRes.data)
      setForm({
        nombre: sensorRes.data.nombre,
        tipo: sensorRes.data.tipo || 'dht22',
        id_lote: sensorRes.data.id_lote || 0,
        url_conexion: sensorRes.data.url_conexion || '',
      })
    }).finally(() => setLoading(false))
  }, [id])

  const handleSave = async () => {
    try {
      await api.put(`/api/sensores/${id}`, form)
      toast.success('Sensor actualizado')
      setEditMode(false)
      const res = await api.get(`/api/sensores/${id}`)
      setSensor(res.data)
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  const handleDesvincular = async () => {
    try {
      await api.post(`/api/sensores/${id}/desvincular`)
      toast.success('Sensor desvinculado')
      const res = await api.get(`/api/sensores/${id}`)
      setSensor(res.data)
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este sensor?')) return
    try {
      await api.delete(`/api/sensores/${id}`)
      toast.success('Sensor eliminado')
      navigate('/sensores')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!sensor) return <p className="text-gray-500">Sensor no encontrado</p>

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/sensores" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <div className="card min-w-0">
        <div className="flex items-center justify-center mb-6">
          <Wifi size={64} className="text-blue-500" />
        </div>

        {editMode ? (
          <div className="space-y-4">
            <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="input-field" />
            <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="input-field">
              <option value="dht22">DHT22</option>
              <option value="dht11">DHT11</option>
            </select>
            <select value={form.id_lote} onChange={(e) => setForm({ ...form, id_lote: Number(e.target.value) })} className="input-field">
              <option value={0}>Sin lote asignado</option>
              {lotes.map((l) => (
                <option key={l.id_lote} value={l.id_lote}>{l.nombre_lote}</option>
              ))}
            </select>
            <input value={form.url_conexion} onChange={(e) => setForm({ ...form, url_conexion: e.target.value })} className="input-field" placeholder="URL de conexión (Firebase)" />
          </div>
        ) : (
          <div className="space-y-3 text-center">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 truncate min-w-0">{sensor.nombre}</h2>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">{sensor.tipo?.toUpperCase()}</span>
            {sensor.lote_nombre && <p className="text-gray-600">Lote: {sensor.lote_nombre}</p>}
            {sensor.url_conexion && <p className="text-xs text-gray-400 break-all">{sensor.url_conexion}</p>}
            {sensor.valor && <p className="text-lg font-semibold text-green-600">{sensor.valor}%</p>}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-6 justify-center">
          {editMode ? (
            <>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2"><Check size={16} /> Guardar</button>
              <button onClick={() => setEditMode(false)} className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-300 text-gray-600"><X size={16} /> Cancelar</button>
            </>
          ) : (
            <>
              <button onClick={() => setEditMode(true)} className="btn-edit flex items-center gap-2"><Edit3 size={16} /> Editar</button>
              {sensor.id_lote ? (
                <button onClick={handleDesvincular} className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-white font-medium shadow-lg hover:scale-105 transition"><Unlink size={16} /> Desvincular</button>
              ) : (
                <button onClick={() => setEditMode(true)} className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-white font-medium shadow-lg hover:scale-105 transition"><Link2 size={16} /> Vincular</button>
              )}
              <button onClick={handleDelete} className="btn-danger flex items-center gap-2"><Trash2 size={16} /> Eliminar</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
