import { useRef, useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Undo2, Trash2, Sparkles, Palette, Wind } from 'lucide-react'

interface Flower {
  x: number; y: number; color: string; color2: string; petals: number; size: number
  particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string; size: number }>
}
interface Bee { x: number; y: number; vx: number; vy: number; wing: number }

const FLOWER_PALETTES = [
  ['#ec4899', '#db2777'], ['#f97316', '#ea580c'], ['#8b5cf6', '#7c3aed'],
  ['#06b6d4', '#0891b2'], ['#e11d48', '#be123c'], ['#f59e0b', '#d97706'],
  ['#10b981', '#059669'], ['#6366f1', '#4f46e5'], ['#14b8a6', '#0d9488'],
]

function randomFrom<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)] }

export default function DrawFlowers() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const flowersRef = useRef<Flower[]>([])
  const beesRef = useRef<Bee[]>([])
  const animFrameRef = useRef<number>(0)
  const [count, setCount] = useState(0)
  const [paletteIdx, setPaletteIdx] = useState(0)
  const [autoMode, setAutoMode] = useState(false)
  const autoRef = useRef(false)

  useEffect(() => { autoRef.current = autoMode }, [autoMode])

  const paint = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width, H = canvas.height
    const flowers = flowersRef.current
    const bees = beesRef.current

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H)
    sky.addColorStop(0, '#ecfdf5'); sky.addColorStop(0.5, '#d1fae5'); sky.addColorStop(1, '#a7f3d0')
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H)

    // Ground
    ctx.fillStyle = '#bbf7d0'; ctx.fillRect(0, H * 0.78, W, H * 0.22)
    ctx.fillStyle = '#86efac'; ctx.beginPath()
    for (let x = 0; x <= W; x += 4) ctx.lineTo(x, H * 0.78 + Math.sin(x * 0.03 + 1) * 18)
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill()

    // Sun glow
    const sun = ctx.createRadialGradient(W * 0.78, H * 0.15, 0, W * 0.78, H * 0.15, 120)
    sun.addColorStop(0, 'rgba(251, 191, 36, 0.25)'); sun.addColorStop(1, 'rgba(251, 191, 36, 0)')
    ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.78, H * 0.15, 35, 0, Math.PI * 2); ctx.fill()

    // Draw flowers
    for (const f of flowers) {
      const { x, y, color, color2, petals, size, particles } = f
      // Stem (curved)
      ctx.beginPath()
      ctx.strokeStyle = '#16a34a'; ctx.lineWidth = size * 0.08
      const sway = Math.sin(x * 0.02 + Date.now() * 0.0003) * size * 0.15
      ctx.moveTo(x, y + size * 0.5)
      ctx.quadraticCurveTo(x + sway, y + size, x + sway * 0.5, y + size * 1.6)
      ctx.stroke()

      // Leaf left
      ctx.save(); ctx.translate(x - size * 0.2, y + size * 0.85)
      ctx.rotate(-0.4); ctx.beginPath(); ctx.fillStyle = '#15803d'
      ctx.ellipse(0, 0, size * 0.32, size * 0.13, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.strokeStyle = '#166534'; ctx.lineWidth = 0.8
      ctx.moveTo(0, -size * 0.13); ctx.lineTo(0, size * 0.13); ctx.stroke(); ctx.restore()

      // Leaf right
      ctx.save(); ctx.translate(x + size * 0.2, y + size * 1.1)
      ctx.rotate(0.4); ctx.beginPath(); ctx.fillStyle = '#15803d'
      ctx.ellipse(0, 0, size * 0.28, size * 0.11, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.strokeStyle = '#166534'; ctx.lineWidth = 0.8
      ctx.moveTo(0, -size * 0.11); ctx.lineTo(0, size * 0.11); ctx.stroke(); ctx.restore()

      // Outer petals
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2
        const px = x + Math.cos(a) * size * 0.52
        const py = y + Math.sin(a) * size * 0.52
        ctx.beginPath(); ctx.fillStyle = color
        ctx.ellipse(px, py, size * 0.38, size * 0.22, a, 0, Math.PI * 2); ctx.fill()
      }

      // Inner petals (offset)
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + Math.PI / petals
        ctx.beginPath(); ctx.fillStyle = color2
        ctx.ellipse(x + Math.cos(a) * size * 0.28, y + Math.sin(a) * size * 0.28, size * 0.22, size * 0.13, a, 0, Math.PI * 2)
        ctx.fill()
      }

      // Center
      const cGrad = ctx.createRadialGradient(x, y, 0, x, y, size * 0.18)
      cGrad.addColorStop(0, '#fef3c7'); cGrad.addColorStop(0.5, '#fbbf24'); cGrad.addColorStop(1, '#d97706')
      ctx.beginPath(); ctx.fillStyle = cGrad; ctx.arc(x, y, size * 0.18, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 0.8
      for (let i = 0; i < 8; i++) { ctx.arc(x, y, size * 0.06, (i / 8) * Math.PI * 2, (i / 8) * Math.PI * 2 + 0.3) }
      ctx.stroke()

      // Bloom particles
      for (const p of particles) {
        ctx.beginPath(); ctx.fillStyle = p.color
        ctx.globalAlpha = p.life; ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1

      // Shadow
      ctx.beginPath(); ctx.fillStyle = 'rgba(0,0,0,0.06)'
      ctx.ellipse(x, y + size * 1.65, size * 0.35, size * 0.08, 0, 0, Math.PI * 2); ctx.fill()
    }

    // Bees
    const t = Date.now() * 0.001
    for (const b of bees) {
      b.x += b.vx; b.y += b.vy; b.wing += 0.3
      if (b.x < -20 || b.x > W + 20) b.vx *= -1
      if (b.y < 0 || b.y > H * 0.7) b.vy *= -1
      b.vx += (Math.sin(t * 2 + b.x * 0.01) * 0.02); b.vy += (Math.cos(t * 1.7 + b.y * 0.01) * 0.02)
      b.vx *= 0.99; b.vy *= 0.99

      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(Math.atan2(b.vy, b.vx) - Math.PI / 2)
      // Body
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.ellipse(0, -2, 6, 4, 0, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-1, -5, 2, 3)
      // Wings
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath()
      const wf = Math.sin(b.wing) * 3
      ctx.ellipse(-4, -4 + wf, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.ellipse(4, -4 - wf, 5, 3, 0.5, 0, Math.PI * 2); ctx.fill()
      ctx.restore()
    }
  }, [])

  const addFlower = useCallback((x: number, y: number) => {
    const palette = FLOWER_PALETTES[paletteIdx]
    const particles = Array.from({ length: 20 }, () => ({
      x, y,
      vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4 - 2,
      life: 1, color: randomFrom(palette), size: 1 + Math.random() * 3,
    }))
    flowersRef.current.push({
      x, y, color: palette[0], color2: palette[1],
      petals: 6 + Math.floor(Math.random() * 6), size: 28 + Math.random() * 45,
      particles,
    })
    setCount(c => c + 1)
  }, [paletteIdx])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const parent = canvas.parentElement!
      canvas.width = Math.min(900, parent.clientWidth - 32)
      canvas.height = 520
    }
    resize(); window.addEventListener('resize', resize)

    // Init bees
    beesRef.current = Array.from({ length: 5 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height * 0.6,
      vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2,
      wing: Math.random() * Math.PI * 2,
    }))

    const loop = () => {
      // Update particles
      for (const f of flowersRef.current) {
        for (const p of f.particles) {
          p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.015
        }
        f.particles = f.particles.filter(p => p.life > 0)
      }
      paint()
      animFrameRef.current = requestAnimationFrame(loop)
    }
    animFrameRef.current = requestAnimationFrame(loop)

    return () => { cancelAnimationFrame(animFrameRef.current); window.removeEventListener('resize', resize) }
  }, [paint])

  // Auto mode
  useEffect(() => {
    if (!autoMode) return
    const interval = setInterval(() => {
      const canvas = canvasRef.current
      if (!canvas) return
      addFlower(Math.random() * canvas.width * 0.85 + canvas.width * 0.05, Math.random() * canvas.height * 0.55 + canvas.height * 0.1)
    }, 600)
    return () => clearInterval(interval)
  }, [autoMode, addFlower])

  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect()
    addFlower(e.clientX - rect.left, e.clientY - rect.top)
  }, [addFlower])

  const undo = () => {
    flowersRef.current.pop()
    setCount(c => Math.max(0, c - 1))
  }

  const clear = () => {
    flowersRef.current = []
    setCount(0)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/zen" className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-600 mb-6 transition-colors group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Volver
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight flex items-center gap-3">
            <Sparkles size={28} className="text-amber-500" />
            Dibuja Flores
          </h1>
          <p className="text-gray-400 mt-2 flex items-center gap-1.5">
            <Wind size={14} /> Haz clic en el lienzo. Relájate. Disfruta.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Color palette selector */}
          <div className="flex items-center gap-1 bg-white/60 backdrop-blur rounded-2xl p-1.5 shadow-sm border border-gray-100">
            <Palette size={14} className="ml-1 text-gray-400" />
            {FLOWER_PALETTES.map(([c1, c2], i) => (
              <button key={i} onClick={() => setPaletteIdx(i)}
                className={`w-7 h-7 rounded-full transition-all duration-300 ${i === paletteIdx ? 'ring-2 ring-offset-1 ring-gray-400 scale-110' : 'hover:scale-110'}`}
                style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }} />
            ))}
          </div>

          {/* Undo */}
          <button onClick={undo}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white/60 backdrop-blur shadow-sm border border-gray-100 text-gray-500 hover:text-gray-700 hover:bg-white transition-all disabled:opacity-30"
            disabled={count === 0}>
            <Undo2 size={15} /> Deshacer
          </button>

          {/* Clear */}
          <button onClick={clear}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white/60 backdrop-blur shadow-sm border border-gray-100 text-red-400 hover:text-red-600 hover:bg-white transition-all disabled:opacity-30"
            disabled={count === 0}>
            <Trash2 size={15} /> Limpiar
          </button>

          {/* Auto mode */}
          <button onClick={() => setAutoMode(!autoMode)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl shadow-sm border transition-all font-medium
              ${autoMode
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white border-transparent animate-pulse'
                : 'bg-white/60 backdrop-blur border-gray-100 text-gray-500 hover:bg-white'}`}>
            <Sparkles size={15} /> Auto
          </button>
        </div>
      </div>

      {/* Canvas card */}
      <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/30 bg-white/10 backdrop-blur">
        <canvas ref={canvasRef} onClick={handleClick}
          className="w-full cursor-crosshair block" />

        {/* Badge */}
        <div className="absolute top-4 right-4 bg-white/70 backdrop-blur rounded-full px-3 py-1.5 shadow-sm border border-white/50 text-xs font-semibold text-gray-500">
          {count} {count === 1 ? 'flor' : 'flores'}
        </div>
      </div>

      <style>{`
        @keyframes drift {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </div>
  )
}
