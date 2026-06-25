import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'
import { Leaf } from 'lucide-react'

export default function Login() {
  const [identificador, setIdentificador] = useState('')
  const [passwd, setPasswd] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(identificador, passwd)
      toast.success('Bienvenido a GardenOS')
      navigate('/home')
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Leaf className="text-green-600" size={36} />
          <span className="text-2xl font-bold text-green-800">Garden<span className="text-gray-600">OS</span></span>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">Iniciar Sesión</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Usuario o correo</label>
            <input type="text" value={identificador} onChange={(e) => setIdentificador(e.target.value)}
              className="input-field" required placeholder="Tu nombre de usuario o email" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Contraseña</label>
            <input type="password" value={passwd} onChange={(e) => setPasswd(e.target.value)}
              className="input-field" required placeholder="Tu contraseña" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? 'Iniciando...' : 'Ingresar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          ¿No tienes cuenta?{' '}
          <Link to="/signup" className="text-green-600 font-medium hover:underline">Regístrate</Link>
        </p>
      </div>
    </div>
  )
}
