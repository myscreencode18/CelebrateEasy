import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import { FiSearch, FiFilter, FiX, FiGrid, FiList } from 'react-icons/fi'
import api from '../services/api'
import VendorCard from '../components/vendor/VendorCard'
import AIVendorSuggestions from '../components/vendor/AIVendorSuggestions'

const CATEGORIES = [
  { id: '', label: 'All Categories', icon: '🎊' },
  { id: 'decorator', label: 'Decorator', icon: '🎈' },
  { id: 'bakery', label: 'Bakery', icon: '🎂' },
  { id: 'photographer', label: 'Photographer', icon: '📸' },
  { id: 'musician', label: 'DJ / Music', icon: '🎵' },
  { id: 'caterer', label: 'Caterer', icon: '🍽️' },
  { id: 'balloon_artist', label: 'Balloon Artist', icon: '🎉' },
  { id: 'magician', label: 'Magician', icon: '🪄' },
  { id: 'florist', label: 'Florist', icon: '🌸' },
]

const EVENT_TYPES = [
  { id: '', label: 'All Events' },
  { id: 'birthday', label: '🎂 Birthday' },
  { id: 'baby_shower', label: '👶 Baby Shower' },
  { id: 'anniversary', label: '💍 Anniversary' },
  { id: 'house_party', label: '🎉 House Party' },
  { id: 'office_celebration', label: '🏢 Office Party' },
  { id: 'kids_party', label: '🎪 Kids Party' },
]

const CITIES = ['', 'Bhopal', 'Indore', 'Jaipur', 'Delhi', 'Mumbai', 'Pune', 'Bangalore']
const SORTS = [
  { id: 'rating', label: 'Top Rated' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'price_low', label: 'Price: Low to High' },
  { id: 'price_high', label: 'Price: High to Low' },
  { id: 'newest', label: 'Newest First' },
]

export default function VendorsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [search, setSearch] = useState('')

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    eventType: searchParams.get('eventType') || '',
    city: searchParams.get('city') || '',
    sort: 'rating',
    minPrice: '',
    maxPrice: '',
    rating: '',
    page: 1,
  })

  const queryKey = ['vendors', filters]
  const { data, isLoading } = useQuery(
    queryKey,
    () => {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
      if (search) params.set('search', search)
      return api.get(`/vendors?${params.toString()}`).then(r => r.data)
    },
    { keepPreviousData: true }
  )

  const updateFilter = (key, value) => {
    setFilters(p => ({ ...p, [key]: value, page: 1 }))
  }

  const clearFilters = () => {
    setFilters({ category: '', eventType: '', city: '', sort: 'rating', minPrice: '', maxPrice: '', rating: '', page: 1 })
    setSearch('')
  }

  const hasFilters = filters.category || filters.eventType || filters.city || filters.minPrice || filters.maxPrice || filters.rating || search

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1a0533]/50 to-transparent py-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl font-bold text-white mb-2">Find Vendors</h1>
            <p className="text-white/40">Discover and book trusted local vendors for your celebration</p>
          </motion.div>

          {/* Search + Filter bar */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              <input
                type="text"
                placeholder="Search vendors, services..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && updateFilter('page', 1)}
                className="input-field pl-10"
              />
            </div>
            <select
              value={filters.city}
              onChange={e => updateFilter('city', e.target.value)}
              className="input-field sm:w-40"
            >
              <option value="">All Cities</option>
              {CITIES.filter(Boolean).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={filters.sort}
              onChange={e => updateFilter('sort', e.target.value)}
              className="input-field sm:w-44"
            >
              {SORTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${showFilters ? 'bg-primary-500/20 border-primary-500/40 text-primary-300' : 'border-white/10 text-white/60 hover:text-white hover:border-white/20'}`}
            >
              <FiFilter size={16} />
              <span className="text-sm">Filters</span>
              {hasFilters && <span className="w-2 h-2 bg-primary-500 rounded-full" />}
            </button>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => updateFilter('category', cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm transition-all border ${
                  filters.category === cat.id
                    ? 'bg-primary-500/20 border-primary-500/40 text-primary-300'
                    : 'border-white/5 text-white/50 hover:text-white hover:border-white/10 bg-white/3'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 p-4 bg-white/3 border border-white/8 rounded-xl grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              <div>
                <label className="text-white/40 text-xs mb-1 block">Event Type</label>
                <select value={filters.eventType} onChange={e => updateFilter('eventType', e.target.value)} className="input-field text-sm py-2">
                  {EVENT_TYPES.map(e => <option key={e.id} value={e.id} className="bg-[#1a1a2e]">{e.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-white/40 text-xs mb-1 block">Min Rating</label>
                <select value={filters.rating} onChange={e => updateFilter('rating', e.target.value)} className="input-field text-sm py-2">
                  <option value="">Any Rating</option>
                  {[4.5, 4, 3.5, 3].map(r => <option key={r} value={r}>⭐ {r}+</option>)}
                </select>
              </div>
              <div>
                <label className="text-white/40 text-xs mb-1 block">Min Price (₹)</label>
                <input type="number" placeholder="0" value={filters.minPrice} onChange={e => updateFilter('minPrice', e.target.value)} className="input-field text-sm py-2" />
              </div>
              <div>
                <label className="text-white/40 text-xs mb-1 block">Max Price (₹)</label>
                <input type="number" placeholder="100000" value={filters.maxPrice} onChange={e => updateFilter('maxPrice', e.target.value)} className="input-field text-sm py-2" />
              </div>
            </motion.div>
          )}

          {hasFilters && (
            <button onClick={clearFilters} className="mt-3 flex items-center gap-1 text-sm text-white/40 hover:text-white transition-colors">
              <FiX size={14} /> Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="hidden xl:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <AIVendorSuggestions />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/40 text-sm">
            {isLoading ? 'Loading...' : `${data?.total || 0} vendors found`}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="vendor-card h-72 animate-pulse">
                <div className="h-48 bg-white/5" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                  <div className="h-3 bg-white/5 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : data?.vendors?.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.vendors.map((vendor, i) => (
                <VendorCard key={vendor._id} vendor={vendor} index={i} />
              ))}
            </div>

            {/* Pagination */}
            {data.pages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {Array.from({ length: data.pages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setFilters(p => ({ ...p, page }))}
                    className={`w-10 h-10 rounded-xl text-sm transition-all ${
                      filters.page === page
                        ? 'bg-primary-500 text-white'
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-white/60 text-xl font-display mb-2">No vendors found</h3>
            <p className="text-white/30 text-sm mb-6">Try adjusting your filters or search in a different city</p>
            <button onClick={clearFilters} className="btn-outline">Clear Filters</button>
          </div>
        )}
          </div>{/* end main content */}
        </div>{/* end flex */}
      </div>
    </div>
  )
}
