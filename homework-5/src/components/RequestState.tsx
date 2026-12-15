interface RequestStateProps {
  loading: boolean
  error: boolean
}

export default function RequestState({ loading, error }: RequestStateProps) {
  if (loading) {
    return <p role="status" className="rounded-xl border border-blue-200 bg-blue-50 p-5 font-semibold text-blue-900">Загрузка товаров…</p>
  }

  if (error) {
    return <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-800">Не удалось загрузить товары</p>
  }

  return null
}
