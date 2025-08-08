import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-600">The page you are looking for doesn’t exist.</p>
      <Link to="/" className="inline-block mt-6 rounded-full bg-brand-600 text-white px-6 py-3">Go home</Link>
    </div>
  )
}