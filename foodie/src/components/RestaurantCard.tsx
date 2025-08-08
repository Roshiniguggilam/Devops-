import { Link } from 'react-router-dom'
import type { RestaurantSummary } from '../types'
import { FiStar } from 'react-icons/fi'

export default function RestaurantCard({ r }: { r: RestaurantSummary }) {
  return (
    <Link to={`/restaurant/${r.id}`} className="group block rounded-2xl overflow-hidden border border-gray-100 hover:shadow-card transition">
      <div className="relative">
        <img src={r.imageUrl} alt={r.name} className="h-48 w-full object-cover" />
        {r.isPro && (
          <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">Pro</span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">{r.name}</h3>
          <div className="inline-flex items-center gap-1 rounded-full bg-green-600 text-white text-xs px-2 py-1">
            <FiStar />
            <span>{r.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="mt-1 text-sm text-gray-500 line-clamp-1">{r.cuisines.join(', ')}</div>
        <div className="mt-2 text-sm text-gray-600 flex items-center gap-2">
          <span>{r.deliveryTimeMins} mins</span>
          <span>•</span>
          <span>₹{r.costForTwo} for two</span>
        </div>
        <div className="mt-1 text-xs text-gray-400">{r.area}</div>
      </div>
    </Link>
  )
}