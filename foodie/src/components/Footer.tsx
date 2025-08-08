export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-10 text-sm text-gray-600">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-gray-900">Foodie</div>
          <p className="mt-2 max-w-sm">Discover the best food and drinks near you. Order online and enjoy quick delivery.</p>
        </div>
        <div className="flex gap-10">
          <ul className="space-y-2">
            <li className="font-medium text-gray-900">Company</li>
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
          <ul className="space-y-2">
            <li className="font-medium text-gray-900">Legal</li>
            <li>Terms</li>
            <li>Privacy</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}