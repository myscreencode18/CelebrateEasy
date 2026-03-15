import { clsx } from 'clsx'

export const cn = (...inputs) => clsx(inputs)

export const formatPrice = (price) => {
  if (!price && price !== 0) return '—'
  return `₹${Number(price).toLocaleString('en-IN')}`
}

export const formatDate = (date, opts = {}) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...opts,
  })
}

export const truncate = (str, n = 100) =>
  str && str.length > n ? str.slice(0, n) + '...' : str

export const getCategoryLabel = (category) => {
  const map = {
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
  return map[category] || category
}

export const getEventLabel = (eventType) => {
  const map = {
    birthday: '🎂 Birthday',
    baby_shower: '👶 Baby Shower',
    anniversary: '💍 Anniversary',
    house_party: '🎉 House Party',
    office_celebration: '🏢 Office Party',
    kids_party: '🎪 Kids Party',
    wedding: '💒 Wedding',
  }
  return map[eventType] || eventType
}

export const getStatusColor = (status) => {
  const map = {
    pending: 'text-yellow-400 bg-yellow-500/10',
    confirmed: 'text-green-400 bg-green-500/10',
    in_progress: 'text-blue-400 bg-blue-500/10',
    completed: 'text-primary-400 bg-primary-500/10',
    cancelled: 'text-red-400 bg-red-500/10',
  }
  return map[status] || 'text-white/50 bg-white/5'
}

export const generateWhatsAppLink = (number, vendorName) => {
  const cleaned = number?.replace(/\D/g, '')
  const msg = encodeURIComponent(
    `Hi ${vendorName}! I found you on CelebrateEasy and I'm interested in booking your services. Could you please share more details?`
  )
  return `https://wa.me/${cleaned}?text=${msg}`
}
