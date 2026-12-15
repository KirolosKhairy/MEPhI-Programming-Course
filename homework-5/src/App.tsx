import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import type { Product } from './types'
import type { ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    let cancelled = false

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)
        if (!response.ok) {
          throw new Error('HTTP error')
        }
        const data = (await response.json()) as ProductsResponse
        if (!cancelled) {
          setProducts(data.products)
          setError(false)
        }
      } catch {
        if (!cancelled) {
          setError(true)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadProducts()

    return () => {
      cancelled = true
    }
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((previous) => previous.includes(id)
      ? previous.filter((favoriteId) => favoriteId !== id)
      : [...previous, id])
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favoriteIds.length} />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Routes>
          <Route path="/" element={
            <CatalogPage
              products={products}
              loading={loading}
              error={error}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          } />
          <Route path="/favorites" element={
            <FavoritesPage
              products={products}
              loading={loading}
              error={error}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          } />
          <Route path="/products/:id" element={
            <ProductPage
              products={products}
              loading={loading}
              error={error}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
