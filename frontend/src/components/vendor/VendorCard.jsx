import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiStar, FiMapPin, FiCheckCircle, FiHeart } from 'react-icons/fi'

const categoryLabels = {
  decorator: '🎈 Decorator',
  bakery: '🎂 Bakery',
  photographer: '📸 Photographer',
  musician: '🎵 DJ / Music',
  caterer: '🍽️ Caterer',
  balloon_artist: '🎉 Balloon Artist',
  magician: '🪄 Magician',
  florist: '🌸 Florist',
  entertainer: '🎭 Entertainer',
  venue: '🏠 Venue',
}

export default function VendorCard({ vendor, index = 0 }) {
  const { _id, businessName, tagline, category, city, area, rating, reviewCount, priceRange, coverImage, isVerified, isFeatured, completedEvents } = vendor

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="vendor-card group"
    >
      <Link to={`/vendors/${_id}`}>
        {/* Cover Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={coverImage || `https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600`}
            alt={businessName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {isFeatured && (
              <span className="badge bg-primary-500/90 text-white backdrop-blur-sm">⭐ Featured</span>
            )}
            {isVerified && (
              <span className="badge bg-green-500/80 text-white backdrop-blur-sm flex items-center gap-1">
                <FiCheckCircle size={10} /> Verified
              </span>
            )}
          </div>

          {/* Category */}
          <div className="absolute bottom-3 left-3">
            <span className="badge bg-black/60 text-white/90 backdrop-blur-sm text-xs">
              {categoryLabels[category] || category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-display font-semibold text-white text-base leading-tight line-clamp-1 group-hover:text-primary-300 transition-colors">
              {businessName}
            </h3>
          </div>

          {tagline && (
            <p className="text-white/40 text-xs mb-3 line-clamp-1">{tagline}</p>
          )}

          <div className="flex items-center gap-1 text-white/50 text-xs mb-3">
            <FiMapPin size={11} />
            <span>{area ? `${area}, ` : ''}{city}</span>
          </div>

          {/* Stats row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <FiStar size={13} className="text-fest-yellow fill-current" />
              <span className="text-white font-semibold text-sm">{rating?.toFixed(1) || '—'}</span>
              <span className="text-white/40 text-xs">({reviewCount || 0})</span>
            </div>

            <div className="text-right">
              {priceRange?.min ? (
                <div>
                  <span className="text-white/40 text-xs">from </span>
                  <span className="text-primary-400 font-semibold text-sm">₹{priceRange.min.toLocaleString()}</span>
                </div>
              ) : (
                <span className="text-white/30 text-xs">Contact for price</span>
              )}
            </div>
          </div>

          {completedEvents > 0 && (
            <p className="text-white/25 text-xs mt-2">{completedEvents}+ events completed</p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
