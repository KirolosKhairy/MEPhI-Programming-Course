import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = input.trim()

    if (query.length === 0) {
      setError('Введите название товара')
      return
    }

    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6" role="search" noValidate>
      <label htmlFor="product-search" className="mb-2 block text-sm font-semibold text-slate-800">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="product-search"
          name="search"
          type="search"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Например, phone"
          aria-invalid={error !== ''}
          aria-describedby={error ? 'search-error' : undefined}
          className="min-w-0 w-full flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-blue-500 placeholder:text-slate-400"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm sm:w-auto"
        >
          Найти
        </button>
      </div>
      {error && (
        <p id="search-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </form>
  )
}
