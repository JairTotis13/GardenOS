import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'
import { ArrowLeft, Edit3, Trash2, Check, X, BarChart3, GitBranch, Brain } from 'lucide-react'

export default function ViewLote() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [lote, setLote] = useState<any>(null)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ nombre_lote: '', cantidad_actual: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/lotes/${id}`).then((res) => {
      setLote(res.data)
      setForm({ nombre_lote: res.data.nombre_lote, cantidad_actual: res.data.cantidad_actual })
    }).finally(() => setLoading(false))
  }, [id])

  const handleSave = async () => {
    try {
      await api.put(`/api/lotes/${id}`, form)
      setLote({ ...lote, ...form })
      setEditMode(false)
      toast.success('Lote actualizado')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este lote?')) return
    try {
      await api.delete(`/api/lotes/${id}`)
      toast.success('Lote eliminado')
      navigate('/lotes')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!lote) return <p className="text-gray-500">Lote no encontrado</p>

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/lotes" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <div className="card min-w-0">
        {lote.planta_imagen && (
          <div className="h-64 bg-gray-100 rounded-xl overflow-hidden mb-6">
            <img src={lote.planta_imagen} alt="" className="w-full h-full object-cover" />
          </div>
        )}

        {editMode ? (
          <div className="space-y-4">
            <input value={form.nombre_lote} onChange={(e) => setForm({ ...form, nombre_lote: e.target.value })} className="input-field" />
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Cantidad actual</label>
              <input type="number" value={form.cantidad_actual} onChange={(e) => setForm({ ...form, cantidad_actual: Number(e.target.value) })} className="input-field" />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 truncate min-w-0">{lote.nombre_lote}</h2>
            <p className="text-gray-500">{lote.planta_nombre} ({lote.planta_tipo})</p>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">{lote.estado}</span>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-sm text-gray-500">Cantidad actual</p>
                <p className="text-lg font-semibold">{lote.cantidad_actual}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-sm text-gray-500">Cantidad inicial</p>
                <p className="text-lg font-semibold">{lote.cantidad_inicial}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-sm text-gray-500">Humedad óptima</p>
                <p className="text-lg font-semibold">{lote.humedad_optima}%</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-sm text-gray-500">Temperatura óptima</p>
                <p className="text-lg font-semibold">{lote.temperatura_optima}°C</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-6">
          {editMode ? (
            <>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2"><Check size={16} /> Guardar</button>
              <button onClick={() => setEditMode(false)} className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-300 text-gray-600"><X size={16} /> Cancelar</button>
            </>
          ) : (
            <>
              <Link to={`/dashboard/${lote.id_lote}`} className="btn-primary flex items-center gap-2"><BarChart3 size={16} /> Actividad</Link>
              <button onClick={() => setEditMode(true)} className="btn-edit flex items-center gap-2"><Edit3 size={16} /> Editar</button>
              <Link to={`/avance/${lote.id_lote}`} className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-400 to-orange-600 text-white font-medium shadow-lg hover:scale-105 transition"><GitBranch size={16} /> Avanzar</Link>
              <Link to={`/ia/${lote.id_lote}`} className="btn-ia flex items-center gap-2"><Brain size={16} /> GardenIA</Link>
              <button onClick={handleDelete} className="btn-danger flex items-center gap-2"><Trash2 size={16} /> Eliminar</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
