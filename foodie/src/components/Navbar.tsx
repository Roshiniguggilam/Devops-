import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FiSearch, FiShoppingCart } from 'react-icons/fi'
import { useCartStore } from '../store/cart'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const toggleCart = useCartStore((s) => s.toggle)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link to="/" className="text-xl font-bold text-brand-600">Foodie</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-brand-600' : ''}>Home</NavLink>
          <NavLink to="/search" className={({ isActive }) => isActive ? 'text-brand-600' : ''}>Search</NavLink>
        </nav>
        <form onSubmit={onSubmit} className="flex-1 flex items-center">
          <div className="relative w-full">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for restaurants or dishes"
              className="w-full rounded-full border border-gray-200 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-100 focus:border-brand-500"
            />
          </div>
        </form>
        <button onClick={toggleCart} className="relative inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm hover:shadow-card">
          <FiShoppingCart />
          <span>Cart</span>
        </button>
      </div>
    </header>
  )
}