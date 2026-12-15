import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, loading, error, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))
  const isFavorite = product ? favoriteIds.includes(product.id) : false

  if (loading || error) {
    return <RequestState loading={loading} error={error} />
  }

  if (!product) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900">Товар не найден</h1>
        <p className="mt-3 text-slate-600">Проверьте адрес товара.</p>
        <Link to="/" className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">Вернуться в каталог</Link>
      </section>
    )
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <Link to="/" className="text-sm font-semibold text-blue-700 underline underline-offset-4">← В каталог</Link>
      <p className="mt-6 break-all text-sm font-bold uppercase tracking-wider text-blue-700">{product.category}</p>
      <h1 className="mt-2 break-words text-3xl font-extrabold text-slate-900 sm:text-4xl">{product.title}</h1>
      <p className="mt-6 text-3xl font-extrabold text-slate-900">{product.price}</p>
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(product.id)}
        className={isFavorite
          ? 'mt-8 rounded-xl border border-rose-300 bg-rose-50 px-5 py-3 font-semibold text-rose-800'
          : 'mt-8 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white'}
      >
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </section>
  )
}
