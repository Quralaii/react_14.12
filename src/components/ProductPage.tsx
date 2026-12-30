import { useEffect, useState } from 'react'
import type { Product } from '../products'
import ProductRow from './ProductRow'

interface Movement {
  delta: number
  created_at: string
}

interface ProductPageProps {
  product: Product
  stock: number
  // Меняется после каждого сохранённого движения: пора перечитать журнал
  journalVersion: number
  saveError: string | null
  onChange: (delta: number) => void
}

const formatDelta = (delta: number) => (delta > 0 ? `+${delta}` : `−${Math.abs(delta)}`)

export default function ProductPage({ product, stock, journalVersion, saveError, onChange }: ProductPageProps) {
  const [movements, setMovements] = useState<Movement[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/stock/${product.id}/movements`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Movement[]>
      })
      .then((rows) => {
        setMovements(rows)
        setError(null)
      })
      .catch((e) => setError(`Не удалось загрузить журнал: ${e.message}`))
  }, [product.id, journalVersion])

  return (
    <main>
      <p>
        <a href="#/">← Все товары</a>
      </p>
      <h1>{product.name}</h1>
      <p>Категория: {product.category}</p>
      {saveError && <p className="low">{saveError}</p>}
      <ul className="list">
        <ProductRow product={product} stock={stock} onChange={onChange} asLink={false} />
      </ul>

      <h2>Последние движения</h2>
      {error && <p className="low">{error}</p>}
      {movements && movements.length === 0 && <p>Движений пока нет.</p>}
      {movements && movements.length > 0 && (
        <ul className="list">
          {movements.map((m, i) => (
            <li key={i} className="row">
              <span className="name">{new Date(m.created_at).toLocaleString('ru-RU')}</span>
              <span className="stock">{formatDelta(m.delta)}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
