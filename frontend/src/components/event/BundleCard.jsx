import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUsers, FiClock, FiCheck } from 'react-icons/fi'

const eventEmojis = {
  birthday: '🎂',
  baby_shower: '👶',
  anniversary: '💍',
  house_party: '🎉',
  office_celebration: '🏢',
  kids_party: '🎪',
}

export default function BundleCard({ bundle, index = 0 }) {
  const { _id, name, description, eventType, coverImage, originalPrice, discountedPrice, discount, includes, maxGuests, duration, bookingCount } = bundle

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="vendor-card group"
    >
      {/* Cover */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={coverImage || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {discount > 0 && (
          <div className="absolute top-3 right-3">
            <div className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              {discount}% OFF
            </div>
          </div>
        )}

        <div className="absolute bottom-3 left-3">
          <span className="text-2xl">{eventEmojis[eventType] || '🎉'}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-white text-base mb-1 group-hover:text-primary-300 transition-colors">
          {name}
        </h3>
        <p className="text-white/40 text-xs mb-3 line-clamp-2">{description}</p>

        {/* Includes */}
        <ul className="space-y-1 mb-4">
          {includes?.slice(0, 3).map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-white/50 text-xs">
              <FiCheck size={11} className="text-green-400 flex-shrink-0" />
              <span className="line-clamp-1">{item}</span>
            </li>
          ))}
          {includes?.length > 3 && (
            <li className="text-primary-400 text-xs ml-4">+{includes.length - 3} more included</li>
          )}
        </ul>

        {/* Meta */}
        <div className="flex gap-3 mb-3 text-xs text-white/30">
          {maxGuests && <span className="flex items-center gap-1"><FiUsers size={11} /> Up to {maxGuests} guests</span>}
          {duration && <span className="flex items-center gap-1"><FiClock size={11} /> {duration}</span>}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            {originalPrice !== discountedPrice && (
              <span className="text-white/30 text-xs line-through mr-2">₹{originalPrice?.toLocaleString()}</span>
            )}
            <span className="text-primary-400 font-bold text-lg">₹{discountedPrice?.toLocaleString()}</span>
          </div>
          <Link
            to={`/bundles`}
            className="text-xs bg-primary-500/20 hover:bg-primary-500/40 text-primary-300 px-3 py-1.5 rounded-lg transition-all"
          >
            View Details
          </Link>
        </div>

        {bookingCount > 0 && (
          <p className="text-white/20 text-xs mt-2">🔥 {bookingCount} bookings</p>
        )}
      </div>
    </motion.div>
  )
}
