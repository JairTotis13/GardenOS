import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import api from '../api/client'

interface User {
  id_usuario: number
  nombre: string
  correo: string
  dias: string
  imagen: string | null
}

interface AuthContextType {
  user: User | null
  token: string | null
  loading: boolean
  login: (identificador: string, passwd: string) => Promise<void>
  signup: (nombre: string, correo: string, passwd: string, confirm_passwd: string, imagen?: string) => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      refreshUser().finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const refreshUser = async () => {
    try {
      const res = await api.get('/api/perfil')
      setUser(res.data)
    } catch {
      setToken(null)
      setUser(null)
      localStorage.removeItem('token')
    }
  }

  const login = async (identificador: string, passwd: string) => {
    const res = await api.post('/api/auth/login', { identificador, passwd })
    const { access_token, usuario } = res.data
    localStorage.setItem('token', access_token)
    setToken(access_token)
    setUser(usuario)
  }

  const signup = async (nombre: string, correo: string, passwd: string, confirm_passwd: string, imagen?: string) => {
    const res = await api.post('/api/auth/signup', { nombre, correo, passwd, confirm_passwd, imagen })
    const { access_token, usuario } = res.data
    localStorage.setItem('token', access_token)
    setToken(access_token)
    setUser(usuario)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
