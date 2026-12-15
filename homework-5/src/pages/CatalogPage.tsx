import { useState } from 'react'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, loading, error, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <section className="space-y-6" aria-labelledby="catalog-heading">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Товары</p>
        <h1 id="catalog-heading" className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Каталог товаров</h1>
        <p className="mt-3 text-slate-600">Первые 30 товаров из DummyJSON. Найдите нужный товар и добавьте его в избранное.</p>
      </div>
      <SearchForm onSearch={setSearchQuery} />
      <RequestState loading={loading} error={error} />
      {!loading && !error && (
        <div className="space-y-4">
          <p className="text-sm font-medium text-slate-600">Показано товаров: {visibleProducts.length}</p>
          {visibleProducts.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-5 font-semibold text-slate-700">Ничего не найдено</p>
          ) : (
            <ProductList products={visibleProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
          )}
        </div>
      )}
    </section>
  )
}
