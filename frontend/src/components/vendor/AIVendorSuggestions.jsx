import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiZap, FiUsers, FiDollarSign, FiArrowRight, FiLoader } from 'react-icons/fi'

const EVENT_TYPES = [
  { id: 'birthday', label: '🎂 Birthday' },
  { id: 'baby_shower', label: '👶 Baby Shower' },
  { id: 'anniversary', label: '💍 Anniversary' },
  { id: 'house_party', label: '🎉 House Party' },
  { id: 'office_celebration', label: '🏢 Office Party' },
  { id: 'kids_party', label: '🎪 Kids Party' },
]

const SUGGESTIONS = {
  birthday_low: [
    { category: 'decorator', label: '🎈 Decorator', note: 'Balloon decor under ₹3000', link: '/vendors?category=decorator&maxPrice=3000' },
    { category: 'bakery', label: '🎂 Bakery', note: 'Custom cake under ₹1500', link: '/vendors?category=bakery&maxPrice=1500' },
  ],
  birthday_medium: [
    { category: 'decorator', label: '🎈 Decorator', note: 'Theme decoration ₹3000–8000', link: '/vendors?category=decorator' },
    { category: 'bakery', label: '🎂 Bakery', note: 'Photo/fondant cake ₹1500–4000', link: '/vendors?category=bakery' },
    { category: 'photographer', label: '📸 Photographer', note: 'Event coverage ₹3500+', link: '/vendors?category=photographer' },
  ],
  birthday_high: [
    { category: 'decorator', label: '🎈 Premium Decor', note: 'Luxury balloon + floral setup', link: '/vendors?category=decorator' },
    { category: 'bakery', label: '🎂 Tiered Cake', note: 'Multi-tier premium cake', link: '/vendors?category=bakery' },
    { category: 'photographer', label: '📸 Photographer', note: 'Full-day cinematic coverage', link: '/vendors?category=photographer' },
    { category: 'musician', label: '🎵 DJ / Music', note: 'Live music or DJ setup', link: '/vendors?category=musician' },
  ],
  baby_shower_low: [
    { category: 'decorator', label: '🎈 Pastel Decor', note: 'Soft balloon arrangement', link: '/vendors?category=decorator&maxPrice=3000' },
    { category: 'bakery', label: '🎂 Baby Shower Cake', note: 'Themed cake under ₹2000', link: '/vendors?category=bakery' },
  ],
  baby_shower_medium: [
    { category: 'decorator', label: '🎈 Pastel Theme Decor', note: 'Complete shower decoration', link: '/vendors?category=decorator' },
    { category: 'bakery', label: '🎂 Cake + Cupcakes', note: 'Cake & cupcake combo', link: '/vendors?category=bakery' },
    { category: 'photographer', label: '📸 Maternity Photos', note: 'Maternity + event coverage', link: '/vendors?category=photographer' },
  ],
  anniversary_low: [
    { category: 'decorator', label: '🌹 Romantic Setup', note: 'Candles & rose petals under ₹2500', link: '/vendors?category=decorator&maxPrice=2500' },
  ],
  anniversary_medium: [
    { category: 'decorator', label: '🌹 Romantic Decor', note: 'Roses, balloons & lighting', link: '/vendors?category=decorator' },
    { category: 'florist', label: '🌸 Florist', note: 'Bouquet & floral arrangement', link: '/vendors?category=florist' },
    { category: 'photographer', label: '📸 Couple Photos', note: 'Memorable couple shoot', link: '/vendors?category=photographer' },
  ],
  house_party_medium: [
    { category: 'decorator', label: '🎈 Party Decor', note: 'Balloon & theme setup', link: '/vendors?category=decorator' },
    { category: 'caterer', label: '🍽️ Caterer', note: 'Snacks & food for guests', link: '/vendors?category=caterer' },
    { category: 'musician', label: '🎵 DJ / Music', note: 'Party music setup', link: '/vendors?category=musician' },
  ],
  kids_party_medium: [
    { category: 'decorator', label: '🎈 Cartoon Theme Decor', note: 'Kids theme decoration', link: '/vendors?category=decorator' },
    { category: 'magician', label: '🪄 Magician / Entertainer', note: 'Magic show for kids', link: '/vendors?category=magician' },
    { category: 'bakery', label: '🎂 Theme Cake', note: 'Fun character cake', link: '/vendors?category=bakery' },
  ],
}

function getBudgetTier(budget) {
  const b = parseInt(budget)
  if (b <= 5000) return 'low'
  if (b <= 15000) return 'medium'
  return 'high'
}

function getSuggestions(eventType, budgetTier) {
  const key = `${eventType}_${budgetTier}`
  return (
    SUGGESTIONS[key] ||
    SUGGESTIONS[`${eventType}_medium`] ||
    SUGGESTIONS.birthday_medium
  )
}

export default function AIVendorSuggestions() {
  const [form, setForm] = useState({ eventType: '', budget: '', guests: '' })
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = () => {
    if (!form.eventType || !form.budget) return
    setLoading(true)
    setTimeout(() => {
      const tier = getBudgetTier(form.budget)
      const suggestions = getSuggestions(form.eventType, tier)
      setResults({ suggestions, tier, eventType: form.eventType, budget: form.budget, guests: form.guests })
      setLoading(false)
    }, 800)
  }

  return (
    <div className="card-glass p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center">
          <FiZap className="text-primary-400" size={16} />
        </div>
        <div>
          <h3 className="font-display font-semibold text-white">AI Vendor Suggestions</h3>
          <p className="text-white/30 text-xs">Get smart vendor picks for your event</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="text-white/50 text-xs block mb-1">Event Type</label>
          <select
            value={form.eventType}
            onChange={(e) => setForm((p) => ({ ...p, eventType: e.target.value }))}
            className="input-field text-sm py-2"
          >
            <option value="" className="bg-[#1a1a2e]">Select event...</option>
            {EVENT_TYPES.map((e) => (
              <option key={e.id} value={e.id} className="bg-[#1a1a2e]">{e.label}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-white/50 text-xs block mb-1">
              <FiDollarSign className="inline" size={11} /> Budget (₹)
            </label>
            <input
              type="number"
              placeholder="e.g. 10000"
              value={form.budget}
              onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
              className="input-field text-sm py-2"
            />
          </div>
          <div>
            <label className="text-white/50 text-xs block mb-1">
              <FiUsers className="inline" size={11} /> Guests
            </label>
            <input
              type="number"
              placeholder="e.g. 30"
              value={form.guests}
              onChange={(e) => setForm((p) => ({ ...p, guests: e.target.value }))}
              className="input-field text-sm py-2"
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={!form.eventType || !form.budget || loading}
        className="btn-primary w-full flex items-center justify-center gap-2 text-sm py-2.5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <FiZap size={15} />
            Suggest Vendors
          </>
        )}
      </button>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 space-y-2"
          >
            <p className="text-white/40 text-xs mb-2">
              Best picks for a{' '}
              <span className="text-primary-300 font-medium capitalize">
                {results.eventType.replace(/_/g, ' ')}
              </span>{' '}
              under ₹{parseInt(results.budget).toLocaleString()}
              {results.guests && ` for ${results.guests} guests`}:
            </p>

            {results.suggestions.map((s, i) => (
              <motion.div
                key={s.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={s.link}
                  className="flex items-center justify-between p-3 bg-white/3 hover:bg-white/6 border border-white/8 hover:border-primary-500/20 rounded-xl transition-all group"
                >
                  <div>
                    <div className="text-white text-sm font-medium">{s.label}</div>
                    <div className="text-white/30 text-xs">{s.note}</div>
                  </div>
                  <FiArrowRight size={14} className="text-white/20 group-hover:text-primary-400 transition-colors" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
