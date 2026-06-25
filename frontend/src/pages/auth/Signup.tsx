import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'
import { Leaf } from 'lucide-react'

export default function Signup() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [passwd, setPasswd] = useState('')
  const [confirmPasswd, setConfirmPasswd] = useState('')
  const [imagen, setImagen] = useState('')
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setImagen(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (passwd !== confirmPasswd) {
      toast.error('Las contraseñas no coinciden')
      return
    }
    setLoading(true)
    try {
      await signup(nombre, correo, passwd, confirmPasswd, imagen || undefined)
      toast.success('Cuenta creada exitosamente')
      navigate('/home')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center px-4 py-6 sm:py-12">
      <div className="bg-white rounded-3xl shadow-xl p-5 sm:p-8 w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="text-green-600" size={36} />
          <span className="text-2xl font-bold text-green-800">Garden<span className="text-gray-600">OS</span></span>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">Crear Cuenta</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Nombre de usuario</label>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)}
              className="input-field" required placeholder="Elige un nombre de usuario" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Correo electrónico</label>
            <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)}
              className="input-field" required placeholder="tu@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Contraseña</label>
            <input type="password" value={passwd} onChange={(e) => setPasswd(e.target.value)}
              className="input-field" required placeholder="Mínimo 6 caracteres" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Confirmar contraseña</label>
            <input type="password" value={confirmPasswd} onChange={(e) => setConfirmPasswd(e.target.value)}
              className="input-field" required placeholder="Repite tu contraseña" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Foto de perfil (opcional)</label>
            <input type="file" accept="image/*" onChange={handleImageUpload}
              className="input-field" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? 'Creando cuenta...' : 'Registrarse'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-green-600 font-medium hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}
