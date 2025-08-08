import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import RestaurantCard from '../components/RestaurantCard'
import { restaurants } from '../data/mock'

function useQuery() {
  const { search } = useLocation()
  return new URLSearchParams(search)
}

export default function Search() {
  const q = useQuery().get('q')?.toLowerCase().trim() ?? ''

  const list = useMemo(() => {
    if (!q) return restaurants
    return restaurants.filter((r) =>
      r.name.toLowerCase().includes(q) ||
      r.cuisines.some((c) => c.toLowerCase().includes(q))
    )
  }, [q])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Search</h1>
      {q && <div className="text-sm text-gray-600 mt-1">Results for “{q}”</div>}

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {list.map((r) => (
          <RestaurantCard key={r.id} r={r} />
        ))}
        {list.length === 0 && <div className="text-gray-500">No restaurants match your query.</div>}
      </div>
    </div>
  )
}