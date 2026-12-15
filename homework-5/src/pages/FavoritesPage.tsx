import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
  loading: boolean
  error: boolean
}

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite, loading, error }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="space-y-6" aria-labelledby="favorites-heading">
      <h1 id="favorites-heading" className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Избранное</h1>
      <RequestState loading={loading} error={error} />
      {!loading && !error && (favoriteProducts.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700">В избранном пока ничего нет</p>
      ) : (
        <ProductList products={favoriteProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      ))}
    </section>
  )
}
