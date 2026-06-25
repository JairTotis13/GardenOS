import { ReactNode } from 'react'

interface TileGridProps {
  children: ReactNode
  cols?: number
}

export default function TileGrid({ children, cols = 3 }: TileGridProps) {
  const gridCols = cols === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  return (
    <div className={`grid ${gridCols} gap-6`}>
      {children}
    </div>
  )
}
