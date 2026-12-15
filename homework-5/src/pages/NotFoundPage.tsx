import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-extrabold text-slate-900">Маршрут не найден</h1>
      <p className="mt-3 text-slate-600">Такой страницы нет.</p>
      <Link to="/" className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">Вернуться в каталог</Link>
    </section>
  )
}
