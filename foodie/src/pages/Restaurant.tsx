import { useParams } from 'react-router-dom'
import { restaurants } from '../data/mock'
import { useMemo } from 'react'
import { FiStar } from 'react-icons/fi'
import { useCartStore } from '../store/cart'

export default function Restaurant() {
  const { id } = useParams<{ id: string }>()
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.open)

  const r = useMemo(() => restaurants.find((x) => x.id === id), [id])
  if (!r) return <div className="mx-auto max-w-4xl px-4 py-10">Restaurant not found.</div>

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <img src={r.imageUrl} alt={r.name} className="w-full h-64 md:h-80 object-cover rounded-2xl" />
          <h1 className="mt-4 text-2xl font-bold">{r.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded-full px-2 py-1 text-xs"><FiStar /> {r.rating.toFixed(1)}</span>
            <span>{r.ratingCount.toLocaleString()} ratings</span>
            <span>•</span>
            <span>{r.cuisines.join(', ')}</span>
            <span>•</span>
            <span>{r.area}</span>
          </div>
          <p className="mt-3 text-gray-700 max-w-2xl">{r.about}</p>

          <h2 className="mt-8 text-xl font-semibold">Menu</h2>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            {r.menu.map((d) => (
              <div key={d.id} className="rounded-2xl border p-4 flex gap-4 items-center">
                <img src={d.imageUrl} alt={d.name} className="w-24 h-24 rounded object-cover" />
                <div className="flex-1">
                  <div className="font-medium">{d.name}</div>
                  <div className="text-sm text-gray-500 line-clamp-2">{d.description}</div>
                  <div className="mt-1 text-gray-900">₹{d.price}</div>
                </div>
                <button
                  onClick={() => {
                    addItem({ id: d.id, name: d.name, price: d.price, imageUrl: d.imageUrl, restaurantId: r.id })
                    openCart()
                  }}
                  className="rounded-full border px-4 py-2 text-sm hover:shadow-card"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
        <aside className="space-y-3">
          <div className="rounded-2xl border p-4">
            <div className="font-medium">Quick info</div>
            <div className="mt-2 text-sm text-gray-600 space-y-1">
              <div>Delivery in {r.deliveryTimeMins} mins</div>
              <div>Cost for two: ₹{r.costForTwo}</div>
              <div>Address: {r.address}</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}