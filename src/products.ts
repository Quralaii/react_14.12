export const categories = ['Бумага', 'Письмо', 'Офис'] as const

export type Category = (typeof categories)[number]

export interface Product {
  id: number
  name: string
  category: Category
  startStock: number
}

export const products: Product[] = [
  { id: 1, name: 'Бумага А4, пачка', category: 'Бумага', startStock: 40 },
  { id: 2, name: 'Блокнот в клетку', category: 'Бумага', startStock: 25 },
  { id: 3, name: 'Ручка шариковая', category: 'Письмо', startStock: 120 },
  { id: 4, name: 'Карандаш HB', category: 'Письмо', startStock: 80 },
  { id: 5, name: 'Степлер', category: 'Офис', startStock: 12 },
  { id: 6, name: 'Папка-регистратор', category: 'Офис', startStock: 18 },
]
