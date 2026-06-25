import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../../api/client'
import toast from 'react-hot-toast'
import { ArrowLeft, Edit3, Trash2, Check, X, Plus } from 'lucide-react'

export default function ViewPlanta() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [planta, setPlanta] = useState<any>(null)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ nombre: '', tipo: '', descripcion: '', imagen: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/api/plantas/${id}`).then((res) => {
      setPlanta(res.data)
      setForm({
        nombre: res.data.nombre,
        tipo: res.data.tipo,
        descripcion: res.data.descripcion,
        imagen: res.data.imagen || '',
      })
    }).finally(() => setLoading(false))
  }, [id])

  const handleSave = async () => {
    try {
      const res = await api.put(`/api/plantas/${id}`, form)
      setPlanta(res.data)
      setEditMode(false)
      toast.success('Planta actualizada')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  const handleDelete = async () => {
    if (!confirm('¿Eliminar esta planta?')) return
    try {
      await api.delete(`/api/plantas/${id}`)
      toast.success('Planta eliminada')
      navigate('/plantas')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error')
    }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-500" /></div>
  if (!planta) return <p className="text-gray-500">Planta no encontrada</p>

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/plantas" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <div className="card">
        <div className="h-64 bg-gray-100 rounded-xl overflow-hidden mb-6">
          {planta.imagen ? (
            <img src={planta.imagen} alt={planta.nombre} className="w-full h-full object-cover" />
          ) : (
            <span className="flex items-center justify-center h-full text-6xl">🌱</span>
          )}
        </div>

        {editMode ? (
          <div className="space-y-4">
            <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="input-field" />
            <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="input-field">
              <option value="hortaliza">Hortaliza</option>
              <option value="ornato">Ornato</option>
              <option value="matorral">Matorral</option>
            </select>
            <textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="input-field" rows={3} />
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-gray-800">{planta.nombre}</h2>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">{planta.tipo}</span>
            <p className="text-gray-600">{planta.descripcion}</p>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {editMode ? (
            <>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2"><Check size={16} /> Guardar</button>
              <button onClick={() => setEditMode(false)} className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-300 text-gray-600"><X size={16} /> Cancelar</button>
            </>
          ) : (
            <>
              <Link to={`/lotes/add/${planta.id_planta}`} className="btn-primary flex items-center gap-2"><Plus size={16} /> Crear Lote</Link>
              <button onClick={() => setEditMode(true)} className="btn-edit flex items-center gap-2"><Edit3 size={16} /> Editar</button>
              <button onClick={handleDelete} className="btn-danger flex items-center gap-2"><Trash2 size={16} /> Eliminar</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
