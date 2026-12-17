import type { Product } from '../products'

interface ProductRowProps {
  product: Product
  stock: number
  onChange: (delta: number) => void
}

export default function ProductRow({ product, stock, onChange }: ProductRowProps) {
  return (
    <li className="row">
      <span className="name">{product.name}</span>
      <button
        type="button"
        aria-label={`Убавить: ${product.name}`}
        disabled={stock === 0}
        onClick={() => onChange(-1)}
      >
        −
      </button>
      <span className="stock">{stock}</span>
      <button
        type="button"
        aria-label={`Добавить: ${product.name}`}
        onClick={() => onChange(1)}
      >
        +
      </button>
    </li>
  )
}
