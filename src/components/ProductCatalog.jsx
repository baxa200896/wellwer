import { useState } from 'react'
import FilterTabs from './FilterTabs'
import ProductCard from './ProductCard'

const ALL_PRODUCTS = [
  { id: 1, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 2, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 3, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 4, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 5, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 6, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 7, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
  { id: 8, name: 'WellWet Holistic', description: 'Для собак с чувствительным пищеварением', category: 'Для собак', image: '/bag1.png' },
]

export default function ProductCatalog({ onSelect }) {
  const [activeTab, setActiveTab] = useState('Все корма')

  const filtered = activeTab === 'Все корма'
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter((p) => p.category === activeTab)

  return (
    <section className="px-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Каталог товаров</h1>
      <FilterTabs active={activeTab} onChange={setActiveTab} />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}