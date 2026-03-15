import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight, FiX } from 'react-icons/fi'

const THEMES = [
  {
    id: 1,
    name: 'Princess Royal',
    category: 'Birthday',
    emoji: '👑',
    colors: ['#FFD700', '#FF69B4', '#FFFFFF'],
    tags: ['princess', 'pink', 'royal', 'girls'],
    desc: 'Crown & castle backdrops, pink & gold balloons, tiara props and fairy-tale magic for your little queen.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
    vendors: ['decorator', 'bakery', 'photographer'],
    gradient: 'from-pink-500/30 to-yellow-500/20',
  },
  {
    id: 2,
    name: 'Superhero Blast',
    category: 'Kids Party',
    emoji: '🦸',
    colors: ['#DC143C', '#FFD700', '#1a1a2e'],
    tags: ['superheroes', 'action', 'boys birthday'],
    desc: 'Superhero capes, masks, cityscape backdrops and action-theme cakes for your little hero.',
    image: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=600&q=80',
    vendors: ['decorator', 'magician', 'bakery'],
    gradient: 'from-red-500/30 to-blue-500/20',
  },
  {
    id: 3,
    name: 'Minimal Chic',
    category: 'Birthday',
    emoji: '🤍',
    colors: ['#f5f5f0', '#c8a97e', '#333333'],
    tags: ['minimal', 'elegant', 'adult', 'gold'],
    desc: 'White & gold palette, dried flowers, geometric decor and warm mood lighting for a sophisticated adult celebration.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    vendors: ['decorator', 'florist', 'photographer'],
    gradient: 'from-amber-500/20 to-stone-500/20',
  },
  {
    id: 4,
    name: 'Tropical Paradise',
    category: 'House Party',
    emoji: '🌴',
    colors: ['#00C9A7', '#F7971E', '#2ECC71'],
    tags: ['tropical', 'summer', 'colorful', 'fun'],
    desc: 'Palm leaves, tropical fruits, flamingos, neon drinks and the ultimate Hawaiian summer vibes.',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&q=80',
    vendors: ['decorator', 'caterer', 'musician'],
    gradient: 'from-green-500/30 to-orange-500/20',
  },
  {
    id: 5,
    name: 'Romantic Roses',
    category: 'Anniversary',
    emoji: '🌹',
    colors: ['#8B0000', '#FFB6C1', '#FFF5F5'],
    tags: ['romantic', 'roses', 'anniversary', 'intimate'],
    desc: 'Red roses, fairy lights, scented candles, heart petal arrangements and a private couple setup.',
    image: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600&q=80',
    vendors: ['decorator', 'florist', 'photographer'],
    gradient: 'from-red-500/30 to-pink-500/20',
  },
  {
    id: 6,
    name: 'Pastel Dreams',
    category: 'Baby Shower',
    emoji: '🌸',
    colors: ['#FFD3E8', '#B5EAD7', '#C7CEEA'],
    tags: ['pastel', 'baby shower', 'soft', 'cute'],
    desc: 'Pastel balloon clouds, adorable baby props, soft styling and a magical welcome for the little one.',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80',
    vendors: ['decorator', 'bakery', 'photographer'],
    gradient: 'from-pink-500/20 to-blue-500/20',
  },
  {
    id: 7,
    name: 'Galaxy Night',
    category: 'Birthday',
    emoji: '🌌',
    colors: ['#0D0221', '#6A0572', '#A8EDEA'],
    tags: ['galaxy', 'space', 'neon', 'glow', 'unique'],
    desc: 'Dark cosmic backdrop, glowing stars, neon accents, a space-theme cake and glow-in-the-dark props.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80',
    vendors: ['decorator', 'bakery', 'balloon_artist'],
    gradient: 'from-purple-500/30 to-cyan-500/20',
  },
  {
    id: 8,
    name: 'Bollywood Masti',
    category: 'House Party',
    emoji: '💃',
    colors: ['#FF8C00', '#FFD700', '#FF1493'],
    tags: ['bollywood', 'desi', 'colorful', 'indian'],
    desc: 'Marigold flowers, vibrant drapes, Bollywood props, dhol and the most energetic desi party vibes.',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80',
    vendors: ['decorator', 'caterer', 'musician'],
    gradient: 'from-orange-500/30 to-yellow-500/20',
  },
  {
    id: 9,
    name: 'Enchanted Forest',
    category: 'Birthday',
    emoji: '🌿',
    colors: ['#2D6A4F', '#95D5B2', '#F8F3E9'],
    tags: ['nature', 'forest', 'whimsical', 'green'],
    desc: 'Lush green foliage, mushroom props, fairy lights woven through branches and an earthy magical atmosphere.',
    image: 'https://images.unsplash.com/photo-1487530811576-3780be265b75?w=600&q=80',
    vendors: ['decorator', 'florist', 'photographer'],
    gradient: 'from-green-500/30 to-emerald-500/20',
  },
  {
    id: 10,
    name: 'Retro Disco',
    category: 'House Party',
    emoji: '🪩',
    colors: ['#FF00FF', '#00FFFF', '#FFD700'],
    tags: ['retro', 'disco', '70s', 'neon', 'dance'],
    desc: 'Mirror balls, neon lights, retro props, a funky DJ set and the grooviest party atmosphere ever.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80',
    vendors: ['decorator', 'musician', 'photographer'],
    gradient: 'from-fuchsia-500/30 to-cyan-500/20',
  },
  {
    id: 11,
    name: 'Unicorn Magic',
    category: 'Kids Party',
    emoji: '🦄',
    colors: ['#FF9CE4', '#C2A8F0', '#A8F0E8'],
    tags: ['unicorn', 'magical', 'rainbow', 'kids', 'girls'],
    desc: 'Rainbow balloons, unicorn horns, pastel everything, glitter, and pure childhood magic.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
    vendors: ['decorator', 'bakery', 'balloon_artist'],
    gradient: 'from-pink-500/30 to-purple-500/20',
  },
  {
    id: 12,
    name: 'Corporate Elegant',
    category: 'Office Party',
    emoji: '🏆',
    colors: ['#1a1a2e', '#C0A060', '#FFFFFF'],
    tags: ['corporate', 'elegant', 'professional', 'awards'],
    desc: 'Sleek black & gold setup, trophy props, branded elements and a polished professional vibe.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80',
    vendors: ['decorator', 'caterer', 'photographer'],
    gradient: 'from-yellow-500/20 to-slate-500/20',
  },
]

const CATEGORIES = ['All', 'Birthday', 'Kids Party', 'Anniversary', 'Baby Shower', 'House Party', 'Office Party']

const vendorCategoryMap = {
  decorator: { label: 'Decorator', emoji: '🎈' },
  bakery: { label: 'Bakery', emoji: '🎂' },
  photographer: { label: 'Photographer', emoji: '📸' },
  musician: { label: 'DJ / Music', emoji: '🎵' },
  caterer: { label: 'Caterer', emoji: '🍽️' },
  balloon_artist: { label: 'Balloon Artist', emoji: '🎉' },
  magician: { label: 'Magician', emoji: '🪄' },
  florist: { label: 'Florist', emoji: '🌸' },
}

export default function ThemesPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedTheme, setSelectedTheme] = useState(null)

  const filtered =
    activeCategory === 'All' ? THEMES : THEMES.filter((t) => t.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20 pb-16">
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-[#1a0533]/60 to-transparent py-16 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-40" />
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-accent-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 text-accent-300 px-4 py-2 rounded-full text-sm mb-4">
              ✨ Pinterest-style inspiration board
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Theme <span className="gradient-text">Inspiration</span>
            </h1>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Browse curated party themes and instantly discover the vendors to bring each vision to life
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? 'bg-primary-500/20 border-primary-500/40 text-primary-300'
                  : 'border-white/10 text-white/50 hover:text-white hover:border-white/20 bg-white/3'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Theme Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((theme, i) => (
            <motion.div
              key={theme.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedTheme(selectedTheme?.id === theme.id ? null : theme)}
              className="vendor-card group cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={theme.image}
                  alt={theme.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-60`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Color palette overlay */}
                <div className="absolute top-3 right-3 flex gap-1.5">
                  {theme.colors.map((color, j) => (
                    <div
                      key={j}
                      className="w-4 h-4 rounded-full border-2 border-white/40 shadow-lg"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{theme.emoji}</span>
                    <div>
                      <h3 className="font-display font-bold text-white text-base leading-tight">
                        {theme.name}
                      </h3>
                      <span className="text-white/60 text-xs">{theme.category}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-white/50 text-xs leading-relaxed mb-3 line-clamp-2">
                  {theme.desc}
                </p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {theme.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-white/5 text-white/25 rounded-full border border-white/8">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Vendor pills */}
                <div className="flex flex-wrap gap-1.5">
                  {theme.vendors.map((v) => (
                    <span key={v} className="text-xs bg-primary-500/10 text-primary-300/70 px-2 py-1 rounded-lg border border-primary-500/10">
                      {vendorCategoryMap[v]?.emoji} {vendorCategoryMap[v]?.label}
                    </span>
                  ))}
                </div>

                {/* Expanded: vendor links */}
                <AnimatePresence>
                  {selectedTheme?.id === theme.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-white/10"
                    >
                      <p className="text-white/40 text-xs mb-2">Find vendors for this theme →</p>
                      <div className="flex flex-wrap gap-2">
                        {theme.vendors.map((v) => (
                          <Link
                            key={v}
                            to={`/vendors?category=${v}`}
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1.5 text-xs bg-gradient-to-r from-primary-500/20 to-accent-500/20 hover:from-primary-500/30 hover:to-accent-500/30 text-primary-300 px-3 py-1.5 rounded-lg transition-all border border-primary-500/20 font-medium"
                          >
                            {vendorCategoryMap[v]?.emoji} {vendorCategoryMap[v]?.label}
                            <FiArrowRight size={10} />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center card-glass p-10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5" />
          <div className="relative z-10">
            <div className="text-5xl mb-4">🎨</div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              Have a Custom Theme in Mind?
            </h2>
            <p className="text-white/40 mb-6 max-w-md mx-auto">
              Contact vendors directly and describe your dream theme. Our verified vendors love bringing unique visions to life.
            </p>
            <Link to="/vendors" className="btn-primary inline-flex items-center gap-2">
              Browse All Vendors <FiArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
