import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { FiCalendar, FiClock, FiMapPin, FiCheckCircle, FiXCircle, FiAlertCircle, FiHeart, FiUser } from 'react-icons/fi'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import EventChecklist from '../components/event/EventChecklist'

const statusConfig = {
  pending: { label: 'Pending', icon: FiClock, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
  confirmed: { label: 'Confirmed', icon: FiCheckCircle, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  in_progress: { label: 'In Progress', icon: FiAlertCircle, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  completed: { label: 'Completed', icon: FiCheckCircle, color: 'text-primary-400', bg: 'bg-primary-500/10 border-primary-500/20' },
  cancelled: { label: 'Cancelled', icon: FiXCircle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
}

const eventEmojis = {
  birthday: '🎂', baby_shower: '👶', anniversary: '💍', house_party: '🎉',
  office_celebration: '🏢', kids_party: '🎪',
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('bookings')

  const { data: bookings, isLoading } = useQuery(
    'myBookings',
    () => api.get('/bookings/my').then(r => r.data.bookings),
    { enabled: !!user }
  )

  const stats = {
    total: bookings?.length || 0,
    upcoming: bookings?.filter(b => new Date(b.eventDate) >= new Date() && b.status !== 'cancelled').length || 0,
    completed: bookings?.filter(b => b.status === 'completed').length || 0,
    cancelled: bookings?.filter(b => b.status === 'cancelled').length || 0,
  }

  return (
    <div className="min-h-screen bg-[#0f0f1a] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Hey, {user?.name?.split(' ')[0]}! 👋</h1>
              <p className="text-white/40 text-sm">{user?.email}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Bookings', value: stats.total, icon: '📋' },
              { label: 'Upcoming', value: stats.upcoming, icon: '⏳' },
              { label: 'Completed', value: stats.completed, icon: '✅' },
              { label: 'Cancelled', value: stats.cancelled, icon: '❌' },
            ].map(s => (
              <div key={s.label} className="card-glass p-4 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-white/30 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
          {[
            { id: 'bookings', label: '📋 My Bookings' },
            { id: 'wishlist', label: '❤️ Wishlist' },
            { id: 'profile', label: '👤 Profile' },
            { id: 'checklist', label: '✅ Checklist' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="card-glass h-28 animate-pulse" />
              ))
            ) : bookings?.length > 0 ? (
              bookings.map((booking, i) => {
                const status = statusConfig[booking.status] || statusConfig.pending
                const StatusIcon = status.icon

                return (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="card-glass p-5 flex flex-col sm:flex-row gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xl">{eventEmojis[booking.eventType] || '🎉'}</span>
                            <h3 className="text-white font-semibold">
                              {booking.vendor?.businessName || 'Vendor'}
                            </h3>
                          </div>
                          <p className="text-white/40 text-sm capitalize">
                            {booking.eventType?.replace(/_/g, ' ')} · {booking.vendor?.category}
                          </p>
                        </div>
                        <span className={`badge ${status.bg} ${status.color} border flex items-center gap-1`}>
                          <StatusIcon size={11} /> {status.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 text-xs text-white/40">
                        <span className="flex items-center gap-1">
                          <FiCalendar size={11} />
                          {new Date(booking.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                        {booking.venue && (
                          <span className="flex items-center gap-1">
                            <FiMapPin size={11} /> {booking.venue}
                          </span>
                        )}
                        {booking.package?.name && (
                          <span className="flex items-center gap-1">
                            📦 {booking.package.name}
                          </span>
                        )}
                        {booking.totalAmount > 0 && (
                          <span className="text-primary-400 font-medium">₹{booking.totalAmount.toLocaleString()}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link to={`/vendors/${booking.vendor?._id}`} className="text-xs text-white/40 hover:text-white border border-white/10 hover:border-white/20 px-3 py-2 rounded-lg transition-all">
                        View Vendor
                      </Link>
                    </div>
                  </motion.div>
                )
              })
            ) : (
              <div className="text-center py-20 text-white/30">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-lg mb-4">No bookings yet</p>
                <Link to="/vendors" className="btn-primary">Find Vendors</Link>
              </div>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="text-center py-20 text-white/30">
            <div className="text-6xl mb-4">❤️</div>
            <p>Your wishlist is empty</p>
            <Link to="/vendors" className="btn-outline mt-4 inline-block">Browse Vendors</Link>
          </div>
        )}

        {/* Checklist Tab */}
        {activeTab === 'checklist' && (
          <div className="max-w-md">
            <EventChecklist eventType="birthday" />
          </div>
        )}
          <div className="card-glass p-6 max-w-md">
            <h2 className="font-display text-xl font-semibold text-white mb-4">Profile Details</h2>
            <div className="space-y-4">
              {[
                { label: 'Name', value: user?.name },
                { label: 'Email', value: user?.email },
                { label: 'Phone', value: user?.phone || 'Not added' },
                { label: 'City', value: user?.city || 'Not added' },
                { label: 'Account Type', value: user?.role },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between border-b border-white/5 pb-3">
                  <span className="text-white/40 text-sm">{label}</span>
                  <span className="text-white/80 text-sm capitalize">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
