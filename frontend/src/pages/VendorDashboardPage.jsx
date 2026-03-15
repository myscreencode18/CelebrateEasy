import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { FiCalendar, FiCheck, FiX, FiPlus, FiEdit, FiTrendingUp, FiStar } from 'react-icons/fi'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const statusConfig = {
  pending: { color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  confirmed: { color: 'text-green-400', bg: 'bg-green-500/10' },
  completed: { color: 'text-primary-400', bg: 'bg-primary-500/10' },
  cancelled: { color: 'text-red-400', bg: 'bg-red-500/10' },
}

export default function VendorDashboardPage() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState('bookings')

  const { data: vendorData } = useQuery(
    'myVendorProfile',
    () => api.get('/vendors/me').then(r => r.data.vendor),
    { enabled: !!user }
  )

  const { data: bookings, isLoading } = useQuery(
    'vendorBookings',
    () => api.get('/bookings/vendor').then(r => r.data.bookings),
    { enabled: !!user }
  )

  const updateStatus = useMutation(
    ({ bookingId, status }) => api.put(`/bookings/${bookingId}/status`, { status }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('vendorBookings')
        toast.success('Booking updated!')
      },
    }
  )

  const pendingCount = bookings?.filter(b => b.status === 'pending').length || 0
  const confirmedCount = bookings?.filter(b => b.status === 'confirmed').length || 0
  const completedCount = bookings?.filter(b => b.status === 'completed').length || 0
  const totalRevenue = bookings?.filter(b => b.status === 'completed').reduce((s, b) => s + (b.totalAmount || 0), 0) || 0

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-8">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl">
                🏪
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-white">
                  {vendorData?.businessName || user?.name}
                </h1>
                <p className="text-white/40 text-sm">Vendor Dashboard</p>
              </div>
            </div>
            {vendorData?.isVerified && (
              <span className="badge bg-green-500/20 text-green-400 border border-green-500/30 flex items-center gap-1">
                <FiCheck size={12} /> Verified Vendor
              </span>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Pending', value: pendingCount, icon: '⏳', color: 'text-yellow-400' },
              { label: 'Confirmed', value: confirmedCount, icon: '✅', color: 'text-green-400' },
              { label: 'Completed', value: completedCount, icon: '🎉', color: 'text-primary-400' },
              { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: '💰', color: 'text-accent-400' },
            ].map(s => (
              <div key={s.label} className="card-glass p-4 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-white/30 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Vendor Profile Summary */}
        {vendorData && (
          <div className="card-glass p-5 mb-6 flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <FiStar key={s} size={14} className={s <= Math.round(vendorData.rating) ? 'text-fest-yellow fill-current' : 'text-white/20'} />
                ))}
              </div>
              <span className="text-white font-semibold">{vendorData.rating?.toFixed(1)}</span>
              <span className="text-white/30 text-sm">({vendorData.reviewCount} reviews)</span>
            </div>
            <div className="text-white/40 text-sm">{vendorData.completedEvents}+ events completed</div>
            <div className="text-white/40 text-sm capitalize">Plan: <span className="text-primary-400">{vendorData.plan}</span></div>
            <div className="text-white/40 text-sm">{vendorData.city}</div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/10 pb-4 overflow-x-auto">
          {[
            { id: 'bookings', label: '📋 Bookings' },
            { id: 'profile', label: '🏪 Profile' },
            { id: 'packages', label: '📦 Packages' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {tab.label}
              {tab.id === 'bookings' && pendingCount > 0 && (
                <span className="ml-2 bg-primary-500 text-white text-xs px-1.5 rounded-full">{pendingCount}</span>
              )}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => <div key={i} className="card-glass h-28 animate-pulse" />)
            ) : bookings?.length > 0 ? (
              bookings.map((booking, i) => {
                const sc = statusConfig[booking.status] || statusConfig.pending
                return (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="card-glass p-5 flex flex-col sm:flex-row gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center text-xs font-bold text-white">
                              {booking.customer?.name?.[0]?.toUpperCase()}
                            </div>
                            <span className="text-white font-semibold">{booking.customer?.name}</span>
                          </div>
                          <p className="text-white/40 text-sm mt-1 capitalize">
                            {booking.eventType?.replace(/_/g, ' ')} · {new Date(booking.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                        </div>
                        <span className={`badge ${sc.bg} ${sc.color} border border-current/20 capitalize`}>
                          {booking.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 text-xs text-white/30">
                        {booking.venue && <span>📍 {booking.venue}</span>}
                        {booking.guestCount && <span>👥 {booking.guestCount} guests</span>}
                        {booking.package?.name && <span>📦 {booking.package.name}</span>}
                        {booking.totalAmount > 0 && <span className="text-primary-400">₹{booking.totalAmount.toLocaleString()}</span>}
                        {booking.specialRequests && <span className="text-yellow-400/60">📝 Special requests</span>}
                      </div>

                      {booking.customer?.phone && (
                        <p className="text-white/30 text-xs mt-1">📞 {booking.customer.phone}</p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    {booking.status === 'pending' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateStatus.mutate({ bookingId: booking._id, status: 'confirmed' })}
                          className="flex items-center gap-1 text-xs bg-green-500/20 hover:bg-green-500/30 text-green-400 px-3 py-2 rounded-lg transition-all"
                        >
                          <FiCheck size={12} /> Confirm
                        </button>
                        <button
                          onClick={() => updateStatus.mutate({ bookingId: booking._id, status: 'cancelled' })}
                          className="flex items-center gap-1 text-xs bg-red-500/20 hover:bg-red-500/30 text-red-400 px-3 py-2 rounded-lg transition-all"
                        >
                          <FiX size={12} /> Decline
                        </button>
                      </div>
                    )}
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => updateStatus.mutate({ bookingId: booking._id, status: 'completed' })}
                        className="flex items-center gap-1 text-xs bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 px-3 py-2 rounded-lg transition-all"
                      >
                        <FiCheck size={12} /> Mark Done
                      </button>
                    )}
                  </motion.div>
                )
              })
            ) : (
              <div className="text-center py-20 text-white/30">
                <div className="text-6xl mb-4">📋</div>
                <p>No bookings yet. Share your profile to get more leads!</p>
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="card-glass p-6 max-w-lg">
            <h2 className="font-display text-xl font-semibold text-white mb-4">Business Profile</h2>
            {vendorData ? (
              <div className="space-y-3">
                {[
                  { label: 'Business Name', value: vendorData.businessName },
                  { label: 'Category', value: vendorData.category },
                  { label: 'City', value: vendorData.city },
                  { label: 'Phone', value: vendorData.phone },
                  { label: 'WhatsApp', value: vendorData.whatsapp },
                  { label: 'Plan', value: vendorData.plan },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between border-b border-white/5 pb-2.5">
                    <span className="text-white/40 text-sm">{label}</span>
                    <span className="text-white/80 text-sm capitalize">{value || '—'}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-white/30">
                <p className="mb-4">No vendor profile found</p>
                <p className="text-xs">Complete your profile to start receiving bookings</p>
              </div>
            )}
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === 'packages' && (
          <div>
            {vendorData?.packages?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {vendorData.packages.map(pkg => (
                  <div key={pkg._id} className="card-glass p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-white font-semibold">{pkg.name}</h3>
                      <span className="text-primary-400 font-bold">₹{pkg.price?.toLocaleString()}</span>
                    </div>
                    {pkg.description && <p className="text-white/40 text-xs mb-3">{pkg.description}</p>}
                    <ul className="space-y-1">
                      {pkg.includes?.map((inc, i) => (
                        <li key={i} className="flex items-center gap-2 text-white/40 text-xs">
                          <FiCheck size={10} className="text-green-400" /> {inc}
                        </li>
                      ))}
                    </ul>
                    {pkg.isPopular && <span className="mt-3 inline-block badge bg-orange-500/20 text-orange-400 text-xs">Popular</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-white/30">
                <div className="text-6xl mb-4">📦</div>
                <p>No packages yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
