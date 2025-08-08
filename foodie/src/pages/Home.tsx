import { Link } from 'react-router-dom'
import RestaurantCard from '../components/RestaurantCard'
import { restaurants } from '../data/mock'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-transparent">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid md:grid-cols-2 items-center gap-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">Discover the best food & drinks</h1>
              <p className="mt-3 text-gray-600">Explore top-rated restaurants, browse menus, and order your favourites in minutes.</p>
              <div className="mt-6 flex gap-3">
                <Link to="/search" className="rounded-full bg-brand-600 text-white px-6 py-3">Order Now</Link>
                <a href="#near-you" className="rounded-full border px-6 py-3">See what’s trending</a>
              </div>
            </div>
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1400"
              alt="Delicious food"
              className="rounded-3xl shadow-card"
            />
          </div>
        </div>
      </section>

      <section id="near-you" className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Near you</h2>
          <Link to="/search" className="text-brand-600 text-sm">See all</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {restaurants.map((r) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <RestaurantCard r={r} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-xl font-semibold">Top picks</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {['Pizza', 'Biryani', 'Burgers', 'Sushi', 'Desserts', 'Healthy'].map((c) => (
            <a key={c} className="rounded-2xl border p-4 text-center hover:shadow-card cursor-pointer">{c}</a>
          ))}
        </div>
      </section>
    </div>
  )
}