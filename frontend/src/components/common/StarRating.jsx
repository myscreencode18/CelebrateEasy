import { useState } from 'react'
import { FiStar } from 'react-icons/fi'

export function StarDisplay({ rating = 0, size = 14, showNumber = true, reviewCount }) {
  const rounded = Math.round(rating * 2) / 2 // round to nearest 0.5
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <FiStar
            key={s}
            size={size}
            className={s <= rounded ? 'text-yellow-400 fill-current' : 'text-white/20'}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-white font-semibold text-sm">{rating?.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="text-white/30 text-xs">({reviewCount})</span>
      )}
    </div>
  )
}

export function StarInput({ value = 0, onChange }) {
  const [hover, setHover] = useState(0)

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange?.(s)}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
        >
          <FiStar
            size={24}
            className={`transition-colors ${
              s <= (hover || value) ? 'text-yellow-400 fill-current' : 'text-white/20'
            }`}
          />
        </button>
      ))}
    </div>
  )
}
