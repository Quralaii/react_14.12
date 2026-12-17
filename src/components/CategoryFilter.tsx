import { categories, type Category } from '../products'

export type FilterValue = Category | 'Все'

interface CategoryFilterProps {
  value: FilterValue
  onChange: (value: FilterValue) => void
}

const options: FilterValue[] = ['Все', ...categories]

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <nav className="filter" aria-label="Категории">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </nav>
  )
}
