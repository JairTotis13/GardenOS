import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Leaf, BarChart3, Cpu, Brain, Droplets, Thermometer, Sprout,
  ArrowRight, CheckCircle, Shield, Zap, TrendingUp, Clock,
  Wifi, ChevronRight, Star, Users, Play
} from 'lucide-react'

const stats = [
  { value: '40%', label: 'menos agua', icon: Droplets },
  { value: '30%', label: 'más producción', icon: TrendingUp },
  { value: '24/7', label: 'monitoreo', icon: Clock },
  { value: '99%', label: 'precisión IA', icon: Brain },
]

const beneficios = [
  { icon: Droplets, title: 'Ahorro de agua', desc: 'Riego inteligente basado en humedad real del suelo. Reduce el desperdicio hasta un 40% con sensores IoT.' },
  { icon: TrendingUp, title: 'Mayor rendimiento', desc: 'Optimiza cada etapa del cultivo con datos precisos. Aumenta tu producción sin aumentar costos.' },
  { icon: Shield, title: 'Prevención de plagas', desc: 'Detección temprana de condiciones propicias para plagas. La IA te alerta antes de que sea tarde.' },
  { icon: Brain, title: 'IA predictiva', desc: 'Gemini analiza tus datos históricos y predice el momento óptimo de cosecha, riego y fertilización.' },
  { icon: Wifi, title: 'IoT en tiempo real', desc: 'Sensores DHT22 conectados por MQTT. Temperatura, humedad y luz en tu dashboard al instante.' },
  { icon: BarChart3, title: 'Dashboard profesional', desc: 'Gráficas, históricos y reportes exportables. Toda la inteligencia de tu cultivo en un solo lugar.' },
]

const etapas = [
  { step: '01', title: 'Conecta tus sensores', desc: 'Instala sensores DHT22/ESP32 en tu cultivo. Se vinculan automáticamente por MQTT.' },
  { step: '02', title: 'Registra tus plantas', desc: 'Crea lotes, define etapas y configura valores óptimos de humedad y temperatura.' },
  { step: '03', title: 'Monitorea en vivo', desc: 'Dashboard con gráficas en tiempo real. Recibe alertas cuando algo salga del rango.' },
  { step: '04', title: 'Deja que la IA decida', desc: 'Gemini analiza patrones y te recomienda acciones precisas. Tú solo ejecutas.' },
]

const testimonios = [
  {
    nombre: 'María García', rol: 'Agricultora',
    texto: 'Reduje el consumo de agua un 35% y mis tomates nunca habían estado tan sanos. GardenOS cambió mi forma de cultivar.',
    avatar: 'MG',
    img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1200&q=80',
  },
  {
    nombre: 'Carlos Mendoza', rol: 'Ingeniero Agrónomo',
    texto: 'La integración con sensores IoT es impecable. Monitoreo 15 lotes simultáneamente sin esfuerzo.',
    avatar: 'CM',
    img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&q=80',
  },
  {
    nombre: 'GreenFields SA', rol: 'Empresa agrícola',
    texto: 'Implementamos GardenOS en 3 hectáreas. La IA predijo una plaga con 5 días de anticipación. Nos salvó la cosecha.',
    avatar: 'GF',
    img: 'https://images.unsplash.com/photo-1585336261022-680e530ce3fe?w=1200&q=80',
  },
]

export default function Bienvenida() {
  const [counts, setCounts] = useState(stats.map(() => '0'))
  const [activeSlide, setActiveSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setCounts(stats.map(s => s.value))
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setActiveSlide(prev => (prev + 1) % testimonios.length)
        setIsTransitioning(false)
      }, 300)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const goToSlide = (i: number) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveSlide(i)
      setIsTransitioning(false)
    }, 300)
  }

  return (
    <div className="bg-white">
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-md">
              <Leaf className="text-white" size={20} />
            </div>
            <span className="text-xl md:text-2xl font-black text-gray-800">Garden<span className="text-green-600">OS</span></span>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/login" className="text-gray-600 hover:text-green-700 font-medium transition px-3 py-2 text-sm md:text-base">Iniciar Sesión</Link>
            <Link to="/signup" className="bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-full px-5 md:px-8 py-2.5 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm md:text-base">
              Comenzar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        {/* Decorative elements */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-emerald-300/20 to-green-400/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gradient-to-br from-teal-300/20 to-cyan-300/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-r from-green-300/10 via-emerald-400/10 to-teal-300/10 rounded-full blur-[80px]" />
        
        {/* Floating icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Droplets className="absolute top-1/4 left-[10%] text-emerald-300/30 animate-bounce" size={24} style={{ animationDuration: '3s' }} />
          <Thermometer className="absolute top-1/3 right-[15%] text-green-300/30 animate-bounce" size={20} style={{ animationDuration: '4s', animationDelay: '1s' }} />
          <Sprout className="absolute bottom-1/3 left-[20%] text-teal-300/30 animate-bounce" size={28} style={{ animationDuration: '5s', animationDelay: '2s' }} />
          <Cpu className="absolute top-[15%] right-[25%] text-emerald-400/20 animate-pulse" size={22} style={{ animationDuration: '3s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur border border-green-200 shadow-sm mb-6 md:mb-8">
            <Zap size={14} className="text-green-600" />
            <span className="text-xs md:text-sm font-semibold text-green-700">Impulsado por IA + IoT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
            Cultivo inteligente
            <span className="block bg-gradient-to-r from-emerald-500 via-green-600 to-teal-500 bg-clip-text text-transparent">
              con IA e IoT
            </span>
          </h1>

          <p className="mt-6 md:mt-8 text-base md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Plataforma IoT de gestión agrícola que monitorea cultivos en tiempo real con sensores DHT22/ESP32.
            Integra inteligencia artificial para predecir etapas óptimas de riego, detectar plagas y maximizar
            el rendimiento de cada cosecha.
            <span className="text-gray-700 font-semibold"> Dashboard interactivo, alertas tempranas, cero desperdicio.</span>
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Link to="/signup"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-full px-8 md:px-10 py-3.5 md:py-4 font-bold text-base md:text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2 group">
              Empieza gratis
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border-2 border-gray-200 text-gray-600 font-semibold hover:border-green-300 hover:text-green-700 transition-all text-sm md:text-base">
              <Play size={18} /> Ver demo
            </button>
          </div>

          <p className="mt-4 text-xs text-gray-400 flex items-center justify-center gap-1">
            <CheckCircle size={12} className="text-green-500" /> Sin tarjeta de crédito · Plan gratuito para siempre
          </p>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="relative -mt-2 pb-8 md:pb-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {stats.map((s, i) => (
              <div key={s.label}
                className="group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-50">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-green-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <s.icon size={22} className="text-green-500 mb-2 md:mb-3" />
                <p className="text-2xl md:text-4xl font-black text-gray-800 tabular-nums">{counts[i]}</p>
                <p className="text-xs md:text-sm text-gray-400 font-medium mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFICIOS ── */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-green-600 font-bold text-sm uppercase tracking-widest">Beneficios</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-black text-gray-900">
              Todo lo que necesitas en <span className="text-green-600">una plataforma</span>
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
              Desde el pequeño huerto casero hasta la empresa agrícola. GardenOS escala contigo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {beneficios.map((b) => (
              <div key={b.title}
                className="group relative bg-white rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-green-100">
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <b.icon size={22} className="text-green-600" />
                </div>
                <h3 className="font-bold text-gray-800 text-base md:text-lg mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ETAPAS DEL CULTIVO ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-green-600 font-bold text-sm uppercase tracking-widest">Ciclo de vida</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-black text-gray-900">
              Acompaña cada <span className="text-green-600">etapa</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-12 md:mb-16">
            {[
              { stage: 'Germinación', icon: '🌱', temp: '22-25°C', hum: '70-80%', color: 'from-amber-400 to-yellow-500' },
              { stage: 'Siembra', icon: '🌿', temp: '20-24°C', hum: '60-70%', color: 'from-green-400 to-emerald-500' },
              { stage: 'Crecimiento', icon: '🪴', temp: '22-28°C', hum: '55-65%', color: 'from-teal-400 to-cyan-500' },
              { stage: 'Cosecha', icon: '🌾', temp: '20-26°C', hum: '50-60%', color: 'from-orange-400 to-amber-500' },
            ].map((e) => (
              <div key={e.stage}
                className="group bg-white rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center border border-gray-50">
                <div className="text-4xl md:text-5xl mb-2 md:mb-3">{e.icon}</div>
                <h3 className="font-bold text-gray-800 text-sm md:text-lg">{e.stage}</h3>
                <div className="mt-2 md:mt-3 space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
                    <Thermometer size={12} /> {e.temp}
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
                    <Droplets size={12} /> {e.hum}
                  </div>
                </div>
                <div className={`mt-3 md:mt-4 h-1 rounded-full bg-gradient-to-r ${e.color} w-0 group-hover:w-full transition-all duration-500`} />
              </div>
            ))}
          </div>

          {/* How it works */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-center text-2xl md:text-3xl font-black text-gray-800 mb-8 md:mb-12">Cómo funciona</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {etapas.map((e, i) => (
                <div key={e.step} className="relative">
                  {i < etapas.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-green-300 to-transparent" />
                  )}
                  <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-50 h-full">
                    <span className="text-4xl md:text-5xl font-black text-green-100">{e.step}</span>
                    <h4 className="mt-2 font-bold text-gray-800 text-sm md:text-base">{e.title}</h4>
                    <p className="mt-1.5 text-xs md:text-sm text-gray-500">{e.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-green-400 font-bold text-sm uppercase tracking-widest">Tecnología</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-black">Stack de última generación</h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Construido con las tecnologías más modernas para garantizar velocidad, seguridad y escalabilidad.
          </p>

          <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4 max-w-4xl mx-auto">
            {[
              { name: 'FastAPI', sub: 'Backend' },
              { name: 'PostgreSQL', sub: 'Base de datos' },
              { name: 'React + Vite', sub: 'Frontend' },
              { name: 'MQTT', sub: 'IoT Broker' },
              { name: 'Gemini 2.0', sub: 'Inteligencia Artificial' },
              { name: 'Docker', sub: 'Despliegue' },
            ].map((t) => (
              <div key={t.name}
                className="group bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 md:p-6 hover:bg-white/10 hover:border-green-500/30 transition-all duration-300">
                <p className="font-bold text-base md:text-lg group-hover:text-green-400 transition-colors">{t.name}</p>
                <p className="text-xs text-gray-500 mt-1">{t.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE CAROUSEL ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <span className="text-green-600 font-bold text-sm uppercase tracking-widest">Testimonios</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-black text-gray-900">
              Lo que dicen <span className="text-green-600">nuestros usuarios</span>
            </h2>
          </div>

          {/* Carousel */}
          <div className="relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[16/9] md:aspect-[21/9] max-h-[500px] bg-gray-900">
              {/* Slides */}
              {testimonios.map((t, i) => (
                <div key={t.nombre}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out
                    ${i === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                  {/* Background image */}
                  <img src={t.img} alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    loading={i === 0 ? 'eager' : 'lazy'} />

                  {/* Content overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

                  {/* Text content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12">
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-white/90 text-base md:text-xl italic leading-relaxed max-w-2xl mb-4 md:mb-6 font-light">
                      "{t.texto}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white font-bold text-sm md:text-base">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm md:text-base">{t.nombre}</p>
                        <p className="text-xs md:text-sm text-white/60">{t.rol}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Arrow buttons */}
              <button onClick={() => goToSlide((activeSlide - 1 + testimonios.length) % testimonios.length)}
                className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all group">
                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={() => goToSlide((activeSlide + 1) % testimonios.length)}
                className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all group">
                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

            {/* Dots + counter */}
            <div className="flex items-center justify-center gap-3 mt-6">
              {testimonios.map((_, i) => (
                <button key={i} onClick={() => goToSlide(i)}
                  className={`rounded-full transition-all duration-500
                    ${i === activeSlide
                      ? 'w-8 h-2.5 bg-emerald-500'
                      : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'}`}
                  aria-label={`Slide ${i + 1}`} />
              ))}
              <span className="text-xs text-gray-400 font-medium ml-2 tabular-nums">
                {activeSlide + 1} / {testimonios.length}
              </span>
            </div>
          </div>

          {/* Summary row */}
          <div className="mt-10 md:mt-14 grid grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
            {[
              { icon: Users, label: 'Usuarios activos', value: '500+' },
              { icon: Sprout, label: 'Cultivos optimizados', value: '1,200+' },
              { icon: Star, label: 'Calificación promedio', value: '4.9/5' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <s.icon size={22} className="text-green-500 mx-auto mb-1 md:mb-2" />
                <p className="text-xl md:text-3xl font-black text-gray-800">{s.value}</p>
                <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-500 via-green-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            ¿Listo para revolucionar tu cultivo?
          </h2>
          <p className="mt-4 md:mt-6 text-emerald-100 text-base md:text-lg max-w-2xl mx-auto">
            Únete a cientos de agricultores que ya optimizan sus cosechas con inteligencia artificial. 
            Empieza gratis, sin complicaciones.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Link to="/signup"
              className="w-full sm:w-auto bg-white text-green-700 rounded-full px-8 md:px-10 py-3.5 md:py-4 font-bold text-base md:text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all flex items-center justify-center gap-2 group">
              Crear cuenta gratis
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/login"
              className="w-full sm:w-auto text-white/80 hover:text-white font-semibold transition py-3 flex items-center justify-center gap-1">
              Ya tengo cuenta <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-white/60 text-xs md:text-sm">
            <span className="flex items-center gap-1"><CheckCircle size={12} /> Sin instalación</span>
            <span className="flex items-center gap-1"><CheckCircle size={12} /> Plan gratuito</span>
            <span className="flex items-center gap-1"><CheckCircle size={12} /> Soporte 24/7</span>
            <span className="flex items-center gap-1"><CheckCircle size={12} /> 14 días Pro gratis</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 md:py-12 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Leaf size={20} className="text-green-500" />
              <span className="font-bold text-white">GardenOS</span>
            </div>
            <div className="flex gap-4 md:gap-8 text-xs md:text-sm">
              <span>© 2026 GardenOS</span>
              <Link to="#" className="hover:text-white transition">Términos</Link>
              <Link to="#" className="hover:text-white transition">Privacidad</Link>
              <Link to="#" className="hover:text-white transition">Contacto</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
