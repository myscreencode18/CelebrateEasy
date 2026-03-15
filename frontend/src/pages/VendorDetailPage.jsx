import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery } from 'react-query'
import { FiStar, FiMapPin, FiPhone, FiCheckCircle, FiHeart, FiShare2, FiArrowLeft, FiMessageSquare, FiCheck, FiCamera } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const categoryLabels = {
  decorator: '🎈 Decorator', bakery: '🎂 Bakery', photographer: '📸 Photographer',
  musician: '🎵 DJ / Music', caterer: '🍽️ Caterer', balloon_artist: '🎉 Balloon Artist',
  magician: '🪄 Magician', florist: '🌸 Florist', entertainer: '🎭 Entertainer', venue: '🏠 Venue',
}

export default function VendorDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' })

  const { data, isLoading } = useQuery(
    ['vendor', id],
    () => api.get(`/vendors/${id}`).then(r => r.data),
    { staleTime: 1000 * 60 * 2 }
  )

  const vendor = data?.vendor
  const reviews = data?.reviews || []

  const handleWhatsApp = () => {
    const number = vendor?.whatsapp?.replace(/\D/g, '')
    const msg = encodeURIComponent(`Hi! I found you on CelebrateEasy and I'm interested in your services.`)
    window.open(`https://wa.me/${number}?text=${msg}`, '_blank')
  }

  const handleBook = () => {
    if (!user) {
      toast('Please login to book', { icon: '🔒' })
      navigate('/login')
      return
    }
    navigate(`/book/${id}`, { state: { selectedPackage } })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied!')
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!user) { toast('Login to review', { icon: '🔒' }); return }
    try {
      await api.post(`/reviews/${id}`, reviewData)
      toast.success('Review submitted!')
      setShowReviewForm(false)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review')
    }
  }

  if (isLoading) return (
    <div className="min-h-screen bg-[#0f0f1a] pt-24 flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!vendor) return (
    <div className="min-h-screen bg-[#0f0f1a] pt-24 flex items-center justify-center text-white/40">
      Vendor not found
    </div>
  )

  const allImages = [vendor.coverImage, ...(vendor.images || [])].filter(Boolean)

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/vendors" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors">
          <FiArrowLeft size={14} /> Back to Vendors
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="rounded-2xl overflow-hidden">
              <div className="relative h-80 sm:h-96">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={allImages[activeImage] || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800'}
                    alt={vendor.businessName}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Image counter */}
                {allImages.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    <FiCamera size={11} /> {activeImage + 1}/{allImages.length}
                  </div>
                )}
              </div>

              {allImages.length > 1 && (
                <div className="flex gap-2 mt-2">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${i === activeImage ? 'border-primary-500' : 'border-transparent opacity-50 hover:opacity-80'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Vendor Info */}
            <div className="card-glass p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="badge bg-primary-500/20 text-primary-300">{categoryLabels[vendor.category]}</span>
                {vendor.isVerified && <span className="badge bg-green-500/20 text-green-400 flex items-center gap-1"><FiCheckCircle size={10} /> Verified</span>}
                {vendor.isFeatured && <span className="badge bg-yellow-500/20 text-yellow-400">⭐ Featured</span>}
              </div>

              <h1 className="font-display text-3xl font-bold text-white mb-2">{vendor.businessName}</h1>
              {vendor.tagline && <p className="text-white/50 mb-4 italic">{vendor.tagline}</p>}

              <div className="flex flex-wrap items-center gap-6 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} size={16} className={s <= Math.round(vendor.rating) ? 'text-fest-yellow fill-current' : 'text-white/20'} />
                    ))}
                  </div>
                  <span className="text-white font-semibold">{vendor.rating?.toFixed(1)}</span>
                  <span className="text-white/40 text-sm">({vendor.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-white/40 text-sm">
                  <FiMapPin size={14} />
                  {vendor.area && `${vendor.area}, `}{vendor.city}
                </div>
                {vendor.completedEvents > 0 && (
                  <span className="text-white/40 text-sm">🎊 {vendor.completedEvents}+ events</span>
                )}
              </div>

              <p className="text-white/60 leading-relaxed">{vendor.description}</p>

              {/* Tags */}
              {vendor.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {vendor.tags.map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 bg-white/5 text-white/40 rounded-full border border-white/10">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Packages */}
            <div className="card-glass p-6">
              <h2 className="font-display text-xl font-semibold text-white mb-4">Packages & Pricing</h2>
              <div className="space-y-4">
                {vendor.packages?.length > 0 ? vendor.packages.map((pkg) => (
                  <motion.div
                    key={pkg._id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedPackage(selectedPackage?._id === pkg._id ? null : pkg)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedPackage?._id === pkg._id
                        ? 'border-primary-500/50 bg-primary-500/10'
                        : 'border-white/10 bg-white/3 hover:border-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-white font-semibold">{pkg.name}</h3>
                          {pkg.isPopular && <span className="badge bg-orange-500/20 text-orange-400 text-xs">Popular</span>}
                        </div>
                        {pkg.description && <p className="text-white/40 text-sm mt-1">{pkg.description}</p>}
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <div className="text-primary-400 font-bold text-xl">₹{pkg.price?.toLocaleString()}</div>
                      </div>
                    </div>
                    {pkg.includes?.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-3">
                        {pkg.includes.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-white/50">
                            <FiCheck size={11} className="text-green-400 flex-shrink-0" /> {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {selectedPackage?._id === pkg._id && (
                      <div className="mt-3 flex items-center gap-2 text-primary-400 text-sm font-medium">
                        <FiCheckCircle size={14} /> Selected
                      </div>
                    )}
                  </motion.div>
                )) : (
                  <p className="text-white/30 text-sm">Contact vendor for pricing details</p>
                )}
              </div>
            </div>

            {/* Reviews */}
            <div className="card-glass p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold text-white">Reviews ({reviews.length})</h2>
                {user && (
                  <button onClick={() => setShowReviewForm(!showReviewForm)} className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
                    + Write Review
                  </button>
                )}
              </div>

              {showReviewForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  onSubmit={handleReviewSubmit}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6"
                >
                  <div className="flex gap-2 mb-3">
                    {[1,2,3,4,5].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setReviewData(p => ({ ...p, rating: s }))}
                        className={`text-2xl ${s <= reviewData.rating ? 'text-fest-yellow' : 'text-white/20'} transition-colors`}
                      >★</button>
                    ))}
                  </div>
                  <textarea
                    value={reviewData.comment}
                    onChange={e => setReviewData(p => ({ ...p, comment: e.target.value }))}
                    placeholder="Share your experience..."
                    className="input-field text-sm resize-none"
                    rows={3}
                    required
                  />
                  <div className="flex justify-end gap-2 mt-3">
                    <button type="button" onClick={() => setShowReviewForm(false)} className="text-sm text-white/40 hover:text-white px-3 py-2 rounded-lg transition-colors">Cancel</button>
                    <button type="submit" className="btn-primary text-sm py-2 px-4">Submit</button>
                  </div>
                </motion.form>
              )}

              <div className="space-y-4">
                {reviews.length > 0 ? reviews.map((review) => (
                  <div key={review._id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500/40 to-accent-500/40 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                        {review.customer?.name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <span className="text-white font-medium text-sm">{review.customer?.name || 'Anonymous'}</span>
                          <div className="flex gap-0.5">
                            {[1,2,3,4,5].map(s => (
                              <span key={s} className={`text-xs ${s <= review.rating ? 'text-fest-yellow' : 'text-white/20'}`}>★</span>
                            ))}
                          </div>
                        </div>
                        {review.title && <p className="text-white/70 text-sm font-medium mt-1">{review.title}</p>}
                        <p className="text-white/50 text-sm mt-1">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <p className="text-white/30 text-sm text-center py-6">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="card-glass p-6">
                <div className="mb-4">
                  {vendor.priceRange?.min > 0 && (
                    <div>
                      <span className="text-white/40 text-sm">Starting from</span>
                      <div className="text-3xl font-bold text-primary-400 mt-1">
                        ₹{vendor.priceRange.min.toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>

                {selectedPackage && (
                  <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-3 mb-4 text-sm">
                    <div className="text-primary-300 font-medium">Selected: {selectedPackage.name}</div>
                    <div className="text-primary-400 font-bold text-lg mt-1">₹{selectedPackage.price?.toLocaleString()}</div>
                  </div>
                )}

                <div className="space-y-3">
                  <button onClick={handleBook} className="btn-primary w-full flex items-center justify-center gap-2">
                    Book Now
                  </button>

                  {vendor.whatsapp && (
                    <button
                      onClick={handleWhatsApp}
                      className="w-full flex items-center justify-center gap-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400 font-semibold px-6 py-3 rounded-xl transition-all"
                    >
                      <FaWhatsapp size={18} /> Chat on WhatsApp
                    </button>
                  )}

                  <button onClick={handleShare} className="w-full flex items-center justify-center gap-2 border border-white/10 text-white/50 hover:text-white hover:border-white/20 font-medium px-6 py-3 rounded-xl transition-all text-sm">
                    <FiShare2 size={15} /> Share Profile
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="card-glass p-4">
                <h3 className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Contact</h3>
                {vendor.phone && (
                  <div className="flex items-center gap-3 text-white/60 text-sm">
                    <FiPhone size={13} className="text-primary-400" />
                    {vendor.phone}
                  </div>
                )}
                {vendor.address && (
                  <div className="flex items-start gap-3 text-white/60 text-sm mt-2">
                    <FiMapPin size={13} className="text-primary-400 mt-0.5 flex-shrink-0" />
                    {vendor.address}
                  </div>
                )}
              </div>

              {/* Quick Stats */}
              <div className="card-glass p-4 grid grid-cols-3 gap-3 text-center">
                {[
                  { value: vendor.rating?.toFixed(1) || '—', label: 'Rating' },
                  { value: vendor.reviewCount || 0, label: 'Reviews' },
                  { value: `${vendor.completedEvents || 0}+`, label: 'Events' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-white/30 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
