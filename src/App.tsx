import { useEffect, useState } from 'react'
import CategoryFilter, { type FilterValue } from './components/CategoryFilter'
import ProductRow from './components/ProductRow'
import { products } from './products'

const LOW_STOCK = 3

export default function App() {
  const [category, setCategory] = useState<FilterValue>('Все')
  const [stocks, setStocks] = useState<Record<number, number> | null>(null)
  const [error, setError] = useState<string | null>(null)

  // При открытии страницы берём остатки с сервера
  useEffect(() => {
    fetch('/api/stock')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Record<number, number>>
      })
      .then(setStocks)
      .catch((e) => setError(`Не удалось загрузить остатки: ${e.message}`))
  }, [])

  // Страница сама считает новое число и отправляет его на сервер
  const changeStock = (id: number, delta: number) => {
    if (!stocks) return
    const qty = stocks[id] + delta
    setStocks({ ...stocks, [id]: qty })
    fetch(`/api/stock/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qty }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        setError(null)
      })
      .catch((e) => setError(`Не удалось сохранить остаток: ${e.message}`))
  }

  const total = stocks ? Object.values(stocks).reduce((sum, n) => sum + n, 0) : null
  useEffect(() => {
    if (total !== null) document.title = `Всего товаров: ${total}`
  }, [total])

  if (!stocks) {
    return (
      <main>
        <p>{error ?? 'Загрузка…'}</p>
      </main>
    )
  }

  const lowStockCount = products.filter((p) => stocks[p.id] < LOW_STOCK).length

  const visible =
    category === 'Все'
      ? products
      : products.filter((product) => product.category === category)

  return (
    <main>
      <h1>Всего на складе: {total}</h1>
      {error && <p className="low">{error}</p>}
      <CategoryFilter value={category} onChange={setCategory} />
      <p className="low">Заканчивается: {lowStockCount}</p>
      <ul className="list">
        {visible.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            stock={stocks[product.id]}
            onChange={(delta) => changeStock(product.id, delta)}
          />
        ))}
      </ul>
    </main>
  )
}
