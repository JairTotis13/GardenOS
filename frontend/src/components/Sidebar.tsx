import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  Home, Leaf, Layers, Archive, Wifi, Flower2, User, LogOut,
  ChevronLeft, ChevronRight, HelpCircle, Menu, X
} from 'lucide-react'

const menuItems = [
  { to: '/home', icon: Home, label: 'Inicio' },
  { to: '/plantas', icon: Leaf, label: 'Plantas' },
  { to: '/lotes', icon: Layers, label: 'Lotes' },
  { to: '/lotes-terminados', icon: Archive, label: 'Terminados' },
  { to: '/sensores', icon: Wifi, label: 'Sensores' },
  { to: '/zen', icon: Flower2, label: 'Zen' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check(); window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const sidebarContent = (
    <>
      {/* Header */}
      <div className="p-4 flex items-center gap-3 border-b border-gray-100">
        <Link to="/perfil" className="flex items-center gap-2 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center overflow-hidden shrink-0">
            {user?.imagen ? (
              <img src={user.imagen} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-green-600 font-bold text-lg">{user?.nombre?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          {!collapsed && <span className="font-semibold text-gray-700 truncate">{user?.nombre}</span>}
        </Link>
        {isMobile ? (
          <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-100">
            <X size={20} />
          </button>
        ) : (
          <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg hover:bg-gray-100 shrink-0">
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname.startsWith(item.to)
          return (
            <Link key={item.to} to={item.to}
              className={`flex items-center gap-3 px-5 py-3 mx-2 rounded-xl transition-all duration-200
                ${isActive ? 'bg-green-50 text-green-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
              <item.icon size={22} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 space-y-1">
        <Link to="/perfil"
          className={`flex items-center gap-3 px-5 py-2.5 mx-2 rounded-xl transition
            ${location.pathname === '/perfil' ? 'bg-green-50 text-green-600' : 'text-gray-600 hover:bg-gray-50'}`}>
          <User size={20} />
          {!collapsed && <span>Perfil</span>}
        </Link>
        <Link to="/ayuda"
          className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-xl text-gray-600 hover:bg-gray-50 transition">
          <HelpCircle size={20} />
          {!collapsed && <span>Ayuda</span>}
        </Link>
        <button onClick={logout}
          className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-xl text-red-500 hover:bg-red-50 transition w-full">
          <LogOut size={20} />
          {!collapsed && <span>Salir</span>}
        </button>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile hamburger */}
      {isMobile && (
        <div className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-100 flex items-center px-4 z-30 lg:hidden">
          <button onClick={() => setMobileOpen(true)} className="p-1.5 -ml-1 rounded-lg hover:bg-gray-100">
            <Menu size={24} />
          </button>
          <span className="ml-3 font-bold text-green-700 text-lg">Garden<span className="text-gray-500">OS</span></span>
          <div className="flex-1" />
          <Link to="/perfil" className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
            {user?.imagen ? (
              <img src={user.imagen} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-green-600 font-bold text-sm">{user?.nombre?.charAt(0).toUpperCase()}</span>
            )}
          </Link>
        </div>
      )}

      {/* Mobile overlay */}
      {isMobile && mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-white shadow-lg z-50 flex flex-col transition-all duration-300
        ${isMobile
          ? `w-72 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`
          : `${collapsed ? 'w-[88px]' : 'w-[250px]'}`
        }`}>
        {sidebarContent}
      </aside>
    </>
  )
}
