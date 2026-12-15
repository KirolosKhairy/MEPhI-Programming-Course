import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6" aria-label="Главная навигация">
        <NavLink to="/" className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
          Каталог товаров
        </NavLink>
        <div className="flex flex-wrap items-center gap-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white'
                : 'rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700'
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? 'rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white'
                : 'rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700'
            }
          >
            Избранное ({favoritesCount})
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
