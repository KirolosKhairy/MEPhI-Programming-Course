import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="min-w-0">
        <p className="mb-2 break-all text-xs font-bold uppercase tracking-wider text-blue-700">{product.category}</p>
        <h3 className="mb-4 break-words text-lg font-bold leading-snug text-slate-900">
          <Link className="underline decoration-transparent underline-offset-4 hover:decoration-blue-600 focus:decoration-blue-600" to={`/products/${product.id}`}>
            {product.title}
          </Link>
        </h3>
        <p className="mb-5 text-2xl font-extrabold text-slate-900">{product.price}</p>
      </div>
      <div className="flex flex-col gap-2">
        <Link
          to={`/products/${product.id}`}
          className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-center text-sm font-semibold text-blue-800"
        >
          Открыть товар
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          className={isFavorite
            ? 'rounded-xl border border-rose-300 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-800'
            : 'rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800'}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}
