import { useState, useRef, useEffect, useCallback } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../api/client'
import toast from 'react-hot-toast'
import {
  Camera, Key, Mail, Trash2, Sparkles, CalendarDays, Sprout,
  ShieldCheck, Check, X, AtSign, Lock, AlertTriangle, LeafyGreen,
  Flower2, Bug, Droplets, Sun, Zap
} from 'lucide-react'

/* ───────────── Floating particles ───────────── */
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2 + Math.random() * 4,
  duration: 6 + Math.random() * 10,
  delay: Math.random() * 5,
  icon: [LeafyGreen, Flower2, Bug, Droplets, Sun, Zap][i % 6],
}))

function ParticleField() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {PARTICLES.map((p) => (
        <p.icon
          key={p.id}
          size={p.size}
          className="absolute text-emerald-300/20 animate-float"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ───────────── 3D tilt card ───────────── */
function useTilt(ref: React.RefObject<HTMLDivElement | null>) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const isTouch = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handler = (e: MouseEvent) => {
      if (isTouch.current) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / (rect.width / 2)
      const dy = (e.clientY - cy) / (rect.height / 2)
      setRotation({ x: -dy * 5, y: dx * 5 })
      setGlare({ x: 50 + dx * 30, y: 50 + dy * 30 })
    }
    const reset = () => {
      setRotation({ x: 0, y: 0 })
      setGlare({ x: 50, y: 50 })
    }
    const touchDetect = () => { isTouch.current = true; reset() }
    el.addEventListener('touchstart', touchDetect, { once: true })
    el.addEventListener('mousemove', handler)
    el.addEventListener('mouseleave', reset)
    return () => { el.removeEventListener('mousemove', handler); el.removeEventListener('mouseleave', reset) }
  }, [ref])

  return { rotation, glare }
}

/* ───────────── Collapsible ───────────── */
function Collapsible({ title, icon: Icon, open, onToggle, children, accent }: {
  title: string; icon: any; open: boolean; onToggle: () => void; children: React.ReactNode; accent: string
}) {
  return (
    <div className={`rounded-2xl border transition-all duration-500 
      ${open ? 'bg-white/50 border-white/60 shadow-lg' : 'bg-white/20 border-white/20 hover:bg-white/30'}`}>
      <button onClick={onToggle} className="w-full flex items-center gap-3 px-5 py-4 text-left group">
        <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent} shadow-md group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={18} className="text-white" />
        </span>
        <span className="font-semibold text-gray-700 flex-1">{title}</span>
        <div className={`w-6 h-6 rounded-full bg-white/60 flex items-center justify-center transition-transform duration-500 ${open ? 'rotate-180' : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 5l3 3 3-3" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </div>
      </button>
      <div className={`grid transition-all duration-500 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="px-5 pb-5">{children}</div>
        </div>
      </div>
    </div>
  )
}

/* ───────────── MAIN ───────────── */
export default function Perfil() {
  const { user, refreshUser, logout } = useAuth()
  const cardRef = useRef<HTMLDivElement>(null)
  const { rotation, glare } = useTilt(cardRef)

  const [editMode, setEditMode] = useState(false)
  const [nombre, setNombre] = useState(user?.nombre || '')
  const [imagen, setImagen] = useState(user?.imagen || '')
  const [saving, setSaving] = useState(false)

  const [sections, setSections] = useState({ passwd: false, email: false, del: false })
  const toggle = (key: keyof typeof sections) => setSections(prev => {
    const next: typeof sections = { passwd: false, email: false, del: false }
    next[key] = !prev[key]
    return next
  })

  const [currentPasswd, setCurrentPasswd] = useState('')
  const [newPasswd, setNewPasswd] = useState('')
  const [confirmPasswd, setConfirmPasswd] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [deleteNombre, setDeleteNombre] = useState('')
  const [deletePasswd, setDeletePasswd] = useState('')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const r = new FileReader()
      r.onloadend = () => setImagen(r.result as string)
      r.readAsDataURL(file)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await api.put('/api/perfil', { nombre, imagen: imagen || undefined })
      await refreshUser()
      setEditMode(false)
      toast.success('Perfil actualizado')
    } catch (err: any) { toast.error(err.response?.data?.detail || 'Error') }
    finally { setSaving(false) }
  }

  const handlePasswordChange = async (e: React.FormEvent) => { e.preventDefault()
    try {
      await api.put('/api/perfil/password', { current_passwd: currentPasswd, new_passwd: newPasswd, confirm_passwd: confirmPasswd })
      toast.success('Contraseña actualizada'); toggle('passwd'); setTimeout(logout, 1500)
    } catch (err: any) { toast.error(err.response?.data?.detail || 'Error') }
  }

  const handleEmailChange = async (e: React.FormEvent) => { e.preventDefault()
    try {
      await api.put('/api/perfil/email', { new_email: newEmail })
      toast.success('Correo actualizado'); toggle('email'); refreshUser()
    } catch (err: any) { toast.error(err.response?.data?.detail || 'Error') }
  }

  const handleDelete = async (e: React.FormEvent) => { e.preventDefault()
    try {
      await api.delete('/api/perfil', { data: { nombre: deleteNombre, passwd: deletePasswd } })
      toast.success('Adiós '); logout()
    } catch (err: any) { toast.error(err.response?.data?.detail || 'Error') }
  }

  const diasDesde = user?.dias
    ? Math.floor((Date.now() - new Date(user.dias).getTime()) / 86400000)
    : 0

  const initials = user?.nombre?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || '?'

  return (
    <div className="max-w-lg mx-auto pb-24 md:pb-32 pt-2 md:pt-4 px-2 md:px-0">
      <ParticleField />

      {/* Solar system avatar */}
      <div className="flex justify-center mb-8">
        <div className="relative flex items-center justify-center w-52 h-52">
          {/* orbits */}
          <div className="absolute inset-0 rounded-full border border-emerald-400/20 animate-[spin_20s_linear_infinite]" />
          <div className="absolute -inset-8 rounded-full border border-emerald-300/10 animate-[spin_28s_linear_infinite_reverse]" />
          <div className="absolute -inset-16 rounded-full border border-dashed border-emerald-200/15 animate-[spin_35s_linear_infinite]" />

          {/* orbiting dots */}
          {[0, 72, 144, 216, 288].map((deg, i) => (
            <div key={i} className="absolute inset-0 animate-[spin_12s_linear_infinite]" style={{ animationDelay: `${-i * 2.4}s` }}>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-emerald-300 to-green-600 shadow-lg shadow-emerald-300/50" />
            </div>
          ))}

          {/* main avatar */}
          <div className="relative z-10 group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 animate-pulse opacity-75 blur-sm" />
            <div className="relative w-28 h-28 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-white">
              {imagen ? (
                <img src={imagen} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-200 via-green-300 to-teal-300 flex items-center justify-center">
                  <span className="text-4xl font-black text-white drop-shadow-md">{initials}</span>
                </div>
              )}
              {editMode && (
                <label className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Camera size={22} className="text-white" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg border-2 border-white">
              <Sparkles size={12} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Name section */}
      <div className="text-center mb-6">
        {editMode ? (
          <div className="space-y-3 px-4">
            <input value={nombre} onChange={e => setNombre(e.target.value)}
              className="w-full text-center text-xl font-bold bg-white/80 backdrop-blur rounded-2xl px-5 py-3 border-2 border-emerald-300 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all shadow-sm" />
            <div className="flex gap-3">
              <button onClick={handleSave} disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold shadow-lg hover:shadow-xl transition-all active:scale-95">
                <Check size={18} />{saving ? '...' : 'Guardar'}
              </button>
              <button onClick={() => setEditMode(false)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/80 backdrop-blur border-2 border-gray-200 text-gray-600 font-bold hover:bg-white transition-all active:scale-95">
                <X size={18} />Cancelar
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">{user?.nombre}</h1>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <AtSign size={13} className="text-gray-400" />
              <p className="text-sm text-gray-500 font-medium">{user?.correo}</p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
              <ShieldCheck size={13} className="text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700">Cuenta verificada</span>
            </div>
          </>
        )}
      </div>

      {/* 3D tilt card */}
      <div ref={cardRef}
        className="relative rounded-[2.5rem] overflow-hidden border border-white/40 shadow-2xl backdrop-blur-xl transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.35), rgba(255,255,255,0.02))`,
        }}>
        
        {/* header stripe */}
        <div className="h-2 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400" />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: CalendarDays, label: 'Miembro desde', value: user?.dias ? new Date(user.dias).toLocaleDateString('es-MX', { day:'numeric', month:'short', year:'numeric' }) : '—', accent: 'from-amber-400 to-orange-500' },
              { icon: Sprout, label: 'Días en GardenOS', value: `${diasDesde}`, accent: 'from-emerald-400 to-green-600' },
              { icon: LeafyGreen, label: 'Cosechas', value: '—', accent: 'from-teal-400 to-cyan-500' },
            ].map(s => (
              <div key={s.label} className="group relative rounded-2xl p-3.5 bg-white/60 backdrop-blur border border-white/30 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 overflow-hidden">
                <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${s.accent}`} />
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${s.accent} flex items-center justify-center mb-2 shadow-md`}>
                  <s.icon size={14} className="text-white" />
                </div>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">{s.label}</p>
                <p className="text-xs md:text-sm font-bold text-gray-800 mt-0.5 truncate">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Edit button */}
          <button onClick={() => setEditMode(true)}
            className="w-full py-3.5 rounded-2xl text-white font-bold text-lg shadow-xl transition-all duration-300 active:scale-[0.97] tracking-wide mb-4"
            style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 30%, #047857 60%, #065f46 100%)', backgroundSize: '200% 200%' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundPosition = '100% 100%')}
            onMouseLeave={e => (e.currentTarget.style.backgroundPosition = '0% 0%')}>
            <span className="flex items-center justify-center gap-2">
              <Sparkles size={20} className="animate-pulse" />
              Editar perfil
            </span>
          </button>

          {/* Collapsible sections */}
          <div className="space-y-2.5">
            <Collapsible title="Cambiar contraseña" icon={Lock} open={sections.passwd}
              onToggle={() => toggle('passwd')} accent="bg-gradient-to-br from-amber-400 to-orange-500">
              <form onSubmit={handlePasswordChange} className="space-y-3">
                <input type="password" placeholder="Contraseña actual" value={currentPasswd} onChange={e => setCurrentPasswd(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 focus:outline-none text-sm" required />
                <div className="grid grid-cols-2 gap-2">
                  <input type="password" placeholder="Nueva" value={newPasswd} onChange={e => setNewPasswd(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 focus:outline-none text-sm" required />
                  <input type="password" placeholder="Confirmar" value={confirmPasswd} onChange={e => setConfirmPasswd(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 focus:outline-none text-sm" required />
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]">
                  Actualizar contraseña
                </button>
              </form>
            </Collapsible>

            <Collapsible title="Cambiar correo" icon={Mail} open={sections.email}
              onToggle={() => toggle('email')} accent="bg-gradient-to-br from-blue-400 to-indigo-500">
              <form onSubmit={handleEmailChange} className="space-y-3">
                <input type="email" placeholder="nuevo@correo.com" value={newEmail} onChange={e => setNewEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none text-sm" required />
                <button type="submit" className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]">
                  Actualizar correo
                </button>
              </form>
            </Collapsible>

            <Collapsible title="Eliminar cuenta" icon={Trash2} open={sections.del}
              onToggle={() => toggle('del')} accent="bg-gradient-to-br from-red-400 to-rose-500">
              <form onSubmit={handleDelete} className="space-y-3">
                <div className="flex items-start gap-3 p-3.5 bg-red-50 rounded-xl border border-red-200">
                  <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-700">Acción irreversible</p>
                    <p className="text-xs text-red-500 mt-0.5">Todos tus datos se eliminarán permanentemente.</p>
                  </div>
                </div>
                <input type="text" placeholder="Escribe tu nombre de usuario" value={deleteNombre} onChange={e => setDeleteNombre(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 focus:outline-none text-sm" required />
                <input type="password" placeholder="Tu contraseña" value={deletePasswd} onChange={e => setDeletePasswd(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-red-400 focus:ring-2 focus:ring-red-100 focus:outline-none text-sm" required />
                <button type="submit" className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]">
                  Eliminar mi cuenta
                </button>
              </form>
            </Collapsible>
          </div>
        </div>

        {/* footer gradient */}
        <div className="h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-green-500" />
      </div>

      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(-120px) rotate(20deg); opacity: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
