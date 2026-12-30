import { useEffect, useState } from 'react'
import CategoryFilter, { type FilterValue } from './components/CategoryFilter'
import ProductRow from './components/ProductRow'
import { products } from './products'

const LOW_STOCK = 3

export default function App() {
  const [category, setCategory] = useState<FilterValue>('Все')
  const [stocks, setStocks] = useState<Record<number, number>>(() =>
    Object.fromEntries(products.map((p) => [p.id, p.startStock])),
  )

  const changeStock = (id: number, delta: number) =>
    setStocks((prev) => ({ ...prev, [id]: prev[id] + delta }))

  const total = Object.values(stocks).reduce((sum, n) => sum + n, 0)
  useEffect(() => {
    document.title = `Всего товаров: ${total}`
  }, [total])

  const lowStockCount = products.filter((p) => stocks[p.id] < LOW_STOCK).length

  const visible =
    category === 'Все'
      ? products
      : products.filter((product) => product.category === category)

  return (
    <main>
      <h1>Всего на складе: {total}</h1>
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
