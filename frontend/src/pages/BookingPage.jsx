import { useState } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { FiCalendar, FiUsers, FiMapPin, FiCheckCircle, FiArrowLeft } from 'react-icons/fi'
import toast from 'react-hot-toast'
import api from '../services/api'

const EVENT_TYPES = [
  { id: 'birthday', label: '🎂 Birthday' },
  { id: 'baby_shower', label: '👶 Baby Shower' },
  { id: 'anniversary', label: '💍 Anniversary' },
  { id: 'house_party', label: '🎉 House Party' },
  { id: 'office_celebration', label: '🏢 Office Party' },
  { id: 'kids_party', label: '🎪 Kids Party' },
]

export default function BookingPage() {
  const { vendorId } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState(state?.selectedPackage || null)

  const { data } = useQuery(
    ['vendor-booking', vendorId],
    () => api.get(`/vendors/${vendorId}`).then(r => r.data.vendor)
  )
  const vendor = data

  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (formData) => {
    setSubmitting(true)
    try {
      const bookingPayload = {
        vendor: vendorId,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        eventTime: formData.eventTime,
        guestCount: formData.guestCount,
        venue: formData.venue,
        city: vendor?.city,
        specialRequests: formData.specialRequests,
        totalAmount: selectedPackage?.price || 0,
        package: selectedPackage ? {
          name: selectedPackage.name,
          price: selectedPackage.price,
          includes: selectedPackage.includes,
        } : undefined,
      }
      const { data: result } = await api.post('/bookings', bookingPayload)
      toast.success('Booking confirmed! 🎉')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (!vendor) return (
    <div className="min-h-screen bg-[#0f0f1a] pt-24 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-6">
          <Link to={`/vendors/${vendorId}`} className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors">
            <FiArrowLeft size={14} /> Back to Vendor
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glass p-6 sm:p-8"
            >
              <h1 className="font-display text-2xl font-bold text-white mb-2">Book Vendor</h1>
              <p className="text-white/40 text-sm mb-6">Fill in the event details to confirm your booking</p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Event Type */}
                <div>
                  <label className="text-white/60 text-sm block mb-1.5">Event Type *</label>
                  <select
                    {...register('eventType', { required: 'Please select event type' })}
                    className="input-field"
                  >
                    <option value="">Select event type</option>
                    {EVENT_TYPES.map(e => <option key={e.id} value={e.id}>{e.label}</option>)}
                  </select>
                  {errors.eventType && <p className="text-red-400 text-xs mt-1">{errors.eventType.message}</p>}
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/60 text-sm block mb-1.5">Event Date *</label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      {...register('eventDate', { required: 'Please select date' })}
                      className="input-field"
                    />
                    {errors.eventDate && <p className="text-red-400 text-xs mt-1">{errors.eventDate.message}</p>}
                  </div>
                  <div>
                    <label className="text-white/60 text-sm block mb-1.5">Preferred Time</label>
                    <input type="time" {...register('eventTime')} className="input-field" />
                  </div>
                </div>

                {/* Guest Count */}
                <div>
                  <label className="text-white/60 text-sm block mb-1.5">Number of Guests</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 30"
                    {...register('guestCount', { min: 1 })}
                    className="input-field"
                  />
                </div>

                {/* Venue */}
                <div>
                  <label className="text-white/60 text-sm block mb-1.5">Venue / Address</label>
                  <input
                    type="text"
                    placeholder="Where is the event?"
                    {...register('venue')}
                    className="input-field"
                  />
                </div>

                {/* Special Requests */}
                <div>
                  <label className="text-white/60 text-sm block mb-1.5">Special Requests</label>
                  <textarea
                    {...register('specialRequests')}
                    placeholder="Any specific requirements or details..."
                    className="input-field resize-none"
                    rows={3}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    <>
                      <FiCheckCircle size={16} />
                      Confirm Booking
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="card-glass p-5"
              >
                <h3 className="text-white/50 text-xs uppercase tracking-wider mb-4">Booking Summary</h3>

                <div className="flex gap-3 mb-4">
                  <img
                    src={vendor.coverImage || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=200'}
                    alt={vendor.businessName}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div>
                    <div className="text-white font-semibold text-sm">{vendor.businessName}</div>
                    <div className="text-white/40 text-xs flex items-center gap-1 mt-1">
                      <FiMapPin size={11} /> {vendor.city}
                    </div>
                  </div>
                </div>

                {/* Package Selection */}
                <div className="mb-4">
                  <label className="text-white/40 text-xs block mb-2">Select Package</label>
                  <div className="space-y-2">
                    <div
                      onClick={() => setSelectedPackage(null)}
                      className={`p-3 rounded-xl border cursor-pointer text-sm transition-all ${!selectedPackage ? 'border-primary-500/40 bg-primary-500/10 text-primary-300' : 'border-white/10 text-white/40 hover:border-white/20'}`}
                    >
                      Contact vendor for pricing
                    </div>
                    {vendor.packages?.map(pkg => (
                      <div
                        key={pkg._id}
                        onClick={() => setSelectedPackage(pkg)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${selectedPackage?._id === pkg._id ? 'border-primary-500/40 bg-primary-500/10' : 'border-white/10 hover:border-white/20'}`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-white text-sm">{pkg.name}</span>
                          <span className="text-primary-400 font-semibold text-sm">₹{pkg.price?.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">Total Amount</span>
                    <span className="text-white font-bold text-xl">
                      {selectedPackage ? `₹${selectedPackage.price?.toLocaleString()}` : 'TBD'}
                    </span>
                  </div>
                  <p className="text-white/20 text-xs mt-2">Payment to be made directly to vendor</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
