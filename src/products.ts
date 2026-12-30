export const categories = ['Бумага', 'Письмо', 'Офис'] as const

export type Category = (typeof categories)[number]

export interface Product {
  id: number
  name: string
  category: Category
}

export const products: Product[] = [
  { id: 1, name: 'Бумага А4, пачка', category: 'Бумага' },
  { id: 2, name: 'Блокнот в клетку', category: 'Бумага' },
  { id: 3, name: 'Ручка шариковая', category: 'Письмо' },
  { id: 4, name: 'Карандаш HB', category: 'Письмо' },
  { id: 5, name: 'Степлер', category: 'Офис' },
  { id: 6, name: 'Папка-регистратор', category: 'Офис' },
]
