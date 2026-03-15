import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import { FiCheck, FiUsers, FiClock, FiZap } from 'react-icons/fi'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

const EVENT_FILTERS = [
  { id: '', label: 'All Bundles', emoji: '🎊' },
  { id: 'birthday', label: 'Birthday', emoji: '🎂' },
  { id: 'kids_party', label: "Kids Party", emoji: '🎪' },
  { id: 'anniversary', label: 'Anniversary', emoji: '💍' },
  { id: 'baby_shower', label: 'Baby Shower', emoji: '👶' },
  { id: 'house_party', label: 'House Party', emoji: '🎉' },
]

export default function BundlesPage() {
  const [filter, setFilter] = useState('')
  const navigate = useNavigate()

  const { data, isLoading } = useQuery(
    ['bundles', filter],
    () => api.get(`/bundles${filter ? `?eventType=${filter}` : ''}`).then(r => r.data.bundles),
    { staleTime: 60000 }
  )

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1a0533]/50 to-transparent py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm mb-4">
              <FiZap size={14} /> Save up to 25% with bundles
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Ready-Made Party <span className="gradient-text">Bundles</span>
            </h1>
            <p className="text-white/40 max-w-lg mx-auto text-lg">
              Curated packages combining multiple vendors at unbeatable prices. One booking, everything sorted.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {EVENT_FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all border ${
                filter === f.id
                  ? 'bg-primary-500/20 border-primary-500/40 text-primary-300'
                  : 'border-white/10 text-white/50 hover:text-white hover:border-white/20'
              }`}
            >
              {f.emoji} {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="vendor-card h-96 animate-pulse">
                <div className="h-44 bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-white/5 rounded w-3/4" />
                  <div className="h-3 bg-white/5 rounded w-full" />
                  <div className="h-3 bg-white/5 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : data?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((bundle, i) => (
              <motion.div
                key={bundle._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="vendor-card group overflow-hidden"
              >
                {/* Cover */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={bundle.coverImage || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600'}
                    alt={bundle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {bundle.discount > 0 && (
                    <div className="absolute top-3 left-3">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold px-3 py-1.5 rounded-lg">
                        {bundle.discount}% OFF
                      </div>
                    </div>
                  )}
                  {bundle.isFeatured && (
                    <div className="absolute top-3 right-3">
                      <div className="bg-primary-500/90 text-white text-xs px-2 py-1 rounded-lg">⭐ Featured</div>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3">
                    <h3 className="font-display text-xl font-bold text-white">{bundle.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-white/50 text-sm mb-4 line-clamp-2">{bundle.description}</p>

                  <ul className="space-y-1.5 mb-5">
                    {bundle.includes?.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-white/60 text-sm">
                        <FiCheck size={12} className="text-green-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-4 text-xs text-white/30 mb-4">
                    {bundle.maxGuests && (
                      <span className="flex items-center gap-1"><FiUsers size={11} /> Up to {bundle.maxGuests} guests</span>
                    )}
                    {bundle.duration && (
                      <span className="flex items-center gap-1"><FiClock size={11} /> {bundle.duration}</span>
                    )}
                    {bundle.bookingCount > 0 && (
                      <span>🔥 {bundle.bookingCount} booked</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      {bundle.originalPrice !== bundle.discountedPrice && (
                        <span className="text-white/30 text-sm line-through mr-2">₹{bundle.originalPrice?.toLocaleString()}</span>
                      )}
                      <span className="text-primary-400 font-bold text-2xl">₹{bundle.discountedPrice?.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={() => navigate('/vendors')}
                      className="btn-primary text-sm py-2.5 px-5"
                    >
                      Book Bundle
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white/30">
            <div className="text-6xl mb-4">📦</div>
            <p>No bundles found for this filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
