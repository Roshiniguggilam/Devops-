import { FiMinus, FiPlus, FiTrash } from 'react-icons/fi'
import { useCartStore } from '../store/cart'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartDrawer() {
  const { isOpen, items, close, increase, decrease, removeItem, clear } = useCartStore()
  const entries = Object.values(items)
  const subtotal = entries.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.25 }}
          className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
        >
          <div className="p-4 border-b flex items-center justify-between">
            <h3 className="text-lg font-semibold">Your Cart</h3>
            <button onClick={close} className="text-sm px-3 py-1 rounded border">Close</button>
          </div>
          <div className="flex-1 overflow-auto divide-y">
            {entries.length === 0 && (
              <div className="p-8 text-center text-gray-500">Your cart is empty</div>
            )}
            {entries.map((item) => (
              <div key={item.id} className="p-4 flex gap-3 items-center">
                {item.imageUrl && (
                  <img src={item.imageUrl} alt="" className="w-16 h-16 rounded object-cover" />
                )}
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500">₹{item.price}</div>
                  <div className="mt-2 inline-flex items-center gap-2 border rounded-full">
                    <button onClick={() => decrease(item.id)} className="p-1"><FiMinus /></button>
                    <span className="px-2 text-sm">{item.quantity}</span>
                    <button onClick={() => increase(item.id)} className="p-1"><FiPlus /></button>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} className="p-2 text-red-600"><FiTrash /></button>
              </div>
            ))}
          </div>
          <div className="p-4 border-t space-y-3">
            <div className="flex items-center justify-between font-medium">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex gap-3">
              <button onClick={clear} className="flex-1 rounded border px-4 py-2">Clear</button>
              <button className="flex-1 rounded bg-brand-600 text-white px-4 py-2">Checkout</button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}