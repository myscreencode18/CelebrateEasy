import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCheckCircle, FiCircle, FiPlus, FiTrash2 } from 'react-icons/fi'

const DEFAULT_ITEMS = {
  birthday: [
    'Book decorator / balloon artist',
    'Order custom birthday cake',
    'Book photographer',
    'Arrange music / DJ',
    'Send invitations',
    'Arrange return gifts',
    'Plan food & snacks',
    'Get birthday outfit',
  ],
  anniversary: [
    'Book romantic decoration',
    'Order couple cake',
    'Book photographer',
    'Plan surprise setup',
    'Buy flowers / bouquet',
    'Make restaurant reservation',
    'Plan a gift',
  ],
  baby_shower: [
    'Book pastel theme decor',
    'Order baby shower cake',
    'Book photographer',
    'Send invitations',
    'Arrange games & activities',
    'Prepare goodie bags',
    'Set up photo booth',
  ],
  house_party: [
    'Book decorator',
    'Arrange music / DJ',
    'Order food & snacks',
    'Get drinks & beverages',
    'Send party invitations',
    'Arrange party games',
  ],
}

export default function EventChecklist({ eventType = 'birthday' }) {
  const [items, setItems] = useState(
    (DEFAULT_ITEMS[eventType] || DEFAULT_ITEMS.birthday).map((text, i) => ({
      id: i,
      text,
      done: false,
    }))
  )
  const [newItem, setNewItem] = useState('')

  const toggle = (id) =>
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))

  const addItem = () => {
    if (!newItem.trim()) return
    setItems((prev) => [...prev, { id: Date.now(), text: newItem.trim(), done: false }])
    setNewItem('')
  }

  const removeItem = (id) => setItems((prev) => prev.filter((item) => item.id !== id))

  const done = items.filter((i) => i.done).length
  const pct = items.length ? Math.round((done / items.length) * 100) : 0

  return (
    <div className="card-glass p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-white">Event Checklist</h3>
        <span className="text-primary-400 text-sm font-medium">{done}/{items.length}</span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-white/5 rounded-full mb-4 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      <ul className="space-y-2 mb-4 max-h-64 overflow-y-auto pr-1">
        <AnimatePresence>
          {items.map((item) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10, height: 0 }}
              className="flex items-center gap-3 group"
            >
              <button onClick={() => toggle(item.id)} className="flex-shrink-0">
                {item.done ? (
                  <FiCheckCircle size={18} className="text-green-400" />
                ) : (
                  <FiCircle size={18} className="text-white/20 hover:text-white/50 transition-colors" />
                )}
              </button>
              <span
                className={`flex-1 text-sm transition-all ${
                  item.done ? 'line-through text-white/25' : 'text-white/70'
                }`}
              >
                {item.text}
              </span>
              <button
                onClick={() => removeItem(item.id)}
                className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-red-400 transition-all"
              >
                <FiTrash2 size={13} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Add item */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
          placeholder="Add task..."
          className="input-field text-sm py-2 flex-1"
        />
        <button
          onClick={addItem}
          className="flex items-center gap-1 text-sm bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 px-3 py-2 rounded-xl transition-all border border-primary-500/20"
        >
          <FiPlus size={15} />
        </button>
      </div>

      {pct === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-3 text-center text-sm text-green-400 font-medium"
        >
          🎉 All done! You&apos;re ready to celebrate!
        </motion.div>
      )}
    </div>
  )
}
