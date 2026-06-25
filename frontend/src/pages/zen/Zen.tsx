import { Link } from 'react-router-dom'
import { Flower2 } from 'lucide-react'
import TileGrid from '../../components/TileGrid'

export default function Zen() {
  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Zona Zen</h1>

      <TileGrid>
        <Link to="/zen/flowers" className="tile flex flex-col items-center justify-center py-16">
          <Flower2 size={64} className="text-pink-500 mb-4" />
          <h3 className="font-semibold text-gray-800 text-lg">Dibuja Flores</h3>
          <p className="text-sm text-gray-500">Relájate dibujando flores</p>
        </Link>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="tile flex items-center justify-center py-16">
            <p className="text-gray-300 text-lg">Próximamente</p>
          </div>
        ))}
      </TileGrid>
    </div>
  )
}
