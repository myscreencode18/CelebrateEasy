import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useQuery } from 'react-query'
import { FiSearch, FiMapPin, FiArrowRight, FiStar, FiCheckCircle, FiTrendingUp } from 'react-icons/fi'
import api from '../services/api'
import VendorCard from '../components/vendor/VendorCard'
import BundleCard from '../components/event/BundleCard'

const EVENT_TYPES = [
  { id: 'birthday', label: 'Birthday', emoji: '🎂', color: 'from-pink-500/20 to-rose-500/20', border: 'border-pink-500/30' },
  { id: 'baby_shower', label: 'Baby Shower', emoji: '👶', color: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/30' },
  { id: 'anniversary', label: 'Anniversary', emoji: '💍', color: 'from-yellow-500/20 to-amber-500/20', border: 'border-yellow-500/30' },
  { id: 'house_party', label: 'House Party', emoji: '🎉', color: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/30' },
  { id: 'office_celebration', label: 'Office Party', emoji: '🏢', color: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-500/30' },
  { id: 'kids_party', label: "Kids Party", emoji: '🎪', color: 'from-orange-500/20 to-amber-500/20', border: 'border-orange-500/30' },
]

const CITIES = ['Bhopal', 'Indore', 'Jaipur', 'Delhi', 'Mumbai', 'Pune', 'Bangalore', 'Hyderabad']

const STATS = [
  { value: '500+', label: 'Verified Vendors', icon: '🏪' },
  { value: '10K+', label: 'Happy Customers', icon: '😊' },
  { value: '25K+', label: 'Events Completed', icon: '🎉' },
  { value: '15+', label: 'Cities Covered', icon: '📍' },
]

const TESTIMONIALS = [
  { name: 'Sneha Verma', city: 'Bhopal', text: 'Found an amazing decorator for my son\'s birthday in under 5 minutes! The whole process was seamless.', rating: 5, event: 'Birthday Party' },
  { name: 'Rahul Patel', city: 'Indore', text: 'Booked a photographer and caterer as a bundle – saved ₹2000 and everything was perfectly coordinated!', rating: 5, event: 'Anniversary' },
  { name: 'Meera Joshi', city: 'Jaipur', text: 'The magic show vendor was incredible. My kids are still talking about it weeks later!', rating: 5, event: 'Kids Party' },
]

// Floating particle component
function Particle({ x, y, size, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3] }}
      transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-500/40 to-accent-500/40 blur-sm" />
    </motion.div>
  )
}

const particles = Array.from({ length: 12 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 4 + Math.random() * 8,
  delay: i * 0.4,
}))

export default function HomePage() {
  const [searchCity, setSearchCity] = useState('')
  const [searchEvent, setSearchEvent] = useState('')
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const navigate = useNavigate()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100])

  const { data: featuredVendors } = useQuery(
    'featuredVendors',
    () => api.get('/vendors/featured').then(r => r.data.vendors),
    { staleTime: 1000 * 60 * 5 }
  )

  const { data: bundles } = useQuery(
    'bundles',
    () => api.get('/bundles').then(r => r.data.bundles),
    { staleTime: 1000 * 60 * 5 }
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchCity) params.set('city', searchCity)
    if (searchEvent) params.set('eventType', searchEvent)
    navigate(`/vendors?${params.toString()}`)
  }

  return (
    <div className="bg-[#0f0f1a]">
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0533] via-[#0f0f23] to-[#0a1628]" />
          <div className="absolute inset-0 bg-mesh opacity-60" />

          {/* Glowing orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary-900/20 to-transparent rounded-full" />

          {/* Floating particles */}
          {particles.map((p, i) => <Particle key={i} {...p} />)}

          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <motion.div style={{ y: heroY }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 text-primary-300 px-4 py-2 rounded-full text-sm mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            India's #1 Platform for Small Celebrations
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
          >
            Make Every{' '}
            <span className="relative">
              <span className="gradient-text">Celebration</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              />
            </span>
            <br />Unforgettable
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Find trusted local vendors for birthdays, anniversaries, baby showers & more.
            Decorators, cakes, photographers — all in one place.
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex flex-col sm:flex-row gap-2 glow-orange">
              {/* Event Type */}
              <div className="flex-1 relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">🎉</div>
                <select
                  value={searchEvent}
                  onChange={e => setSearchEvent(e.target.value)}
                  className="w-full bg-transparent text-white pl-8 pr-4 py-3 focus:outline-none text-sm appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1a1a2e]">Select Event Type</option>
                  {EVENT_TYPES.map(e => (
                    <option key={e.id} value={e.id} className="bg-[#1a1a2e]">{e.emoji} {e.label}</option>
                  ))}
                </select>
              </div>

              <div className="w-px bg-white/10 hidden sm:block" />

              {/* City */}
              <div className="flex-1 relative">
                <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={15} />
                <select
                  value={searchCity}
                  onChange={e => setSearchCity(e.target.value)}
                  className="w-full bg-transparent text-white pl-8 pr-4 py-3 focus:outline-none text-sm appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1a1a2e]">Select City</option>
                  {CITIES.map(c => <option key={c} value={c} className="bg-[#1a1a2e]">{c}</option>)}
                </select>
              </div>

              <button
                onClick={handleSearch}
                className="btn-primary flex items-center gap-2 justify-center sm:min-w-[140px]"
              >
                <FiSearch size={16} />
                Find Vendors
              </button>
            </div>
          </motion.div>

          {/* Quick event pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-2 mt-6"
          >
            {EVENT_TYPES.map(e => (
              <button
                key={e.id}
                onClick={() => navigate(`/vendors?eventType=${e.id}`)}
                className={`px-4 py-1.5 rounded-full text-xs border bg-gradient-to-r ${e.color} ${e.border} text-white/70 hover:text-white transition-all hover:scale-105`}
              >
                {e.emoji} {e.label}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-display font-bold gradient-text">{stat.value}</div>
                <div className="text-white/40 text-sm mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENT TYPES SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title text-white mb-4">What Are You Celebrating?</h2>
            <p className="text-white/40 max-w-lg mx-auto">Find the perfect vendors for every type of celebration</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {EVENT_TYPES.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <Link
                  to={`/vendors?eventType=${event.id}`}
                  className={`block card-glass bg-gradient-to-br ${event.color} border ${event.border} p-6 text-center hover:shadow-lg transition-all duration-300`}
                >
                  <div className="text-4xl mb-3">{event.emoji}</div>
                  <div className="text-white/80 text-sm font-medium">{event.label}</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED VENDORS */}
      <section className="py-20 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FiTrendingUp className="text-primary-500" size={16} />
                <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Top Rated</span>
              </div>
              <h2 className="section-title text-white">Featured Vendors</h2>
            </div>
            <Link to="/vendors" className="hidden md:flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium">
              View all vendors <FiArrowRight size={16} />
            </Link>
          </motion.div>

          {featuredVendors?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredVendors.map((vendor, i) => (
                <VendorCard key={vendor._id} vendor={vendor} index={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Demo vendor cards when no data */}
              {[1,2,3,4].map(i => (
                <div key={i} className="vendor-card h-64 animate-pulse">
                  <div className="h-48 bg-white/5" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-white/5 rounded w-3/4" />
                    <div className="h-3 bg-white/5 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10 md:hidden">
            <Link to="/vendors" className="btn-outline">View All Vendors</Link>
          </div>
        </div>
      </section>

      {/* BUNDLES SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm mb-4">
              💰 Save up to 25% with bundles
            </div>
            <h2 className="section-title text-white mb-4">Ready-Made Party Bundles</h2>
            <p className="text-white/40 max-w-lg mx-auto">Curated packages that combine multiple vendors at discounted prices</p>
          </motion.div>

          {bundles?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bundles.slice(0, 4).map((bundle, i) => (
                <BundleCard key={bundle._id} bundle={bundle} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-white/30">
              <div className="text-6xl mb-4">📦</div>
              <p>Bundles coming soon!</p>
            </div>
          )}

          <div className="text-center mt-10">
            <Link to="/bundles" className="btn-outline">Explore All Bundles <FiArrowRight className="inline ml-1" /></Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title text-white mb-4">How It Works</h2>
            <p className="text-white/40">Book your dream vendor in 3 simple steps</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-500/30 to-accent-500/30" />

            {[
              { step: '01', icon: '🔍', title: 'Discover', desc: 'Search vendors by event type, city, and budget. Browse verified profiles with real reviews.' },
              { step: '02', icon: '📋', title: 'Choose Package', desc: 'Pick from ready-made packages or contact vendors for custom requirements.' },
              { step: '03', icon: '✅', title: 'Book & Celebrate', desc: 'Confirm your booking instantly and focus on enjoying your special day!' },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/10 flex items-center justify-center text-4xl">
                  {step.icon}
                </div>
                <div className="absolute top-0 right-1/2 translate-x-8 md:translate-x-0 md:right-auto md:left-1/2 md:-translate-x-4 bg-primary-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center -mt-1">
                  {i + 1}
                </div>
                <h3 className="font-display font-semibold text-white text-xl mb-3">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="section-title text-white mb-4">Loved by Thousands</h2>
            <p className="text-white/40">Real stories from happy customers</p>
          </motion.div>

          <div className="relative h-56">
            <AnimatePresence mode="wait">
              {TESTIMONIALS.map((t, i) => i === activeTestimonial && (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="card-glass p-8 text-center"
                >
                  <div className="flex justify-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <FiStar key={j} className="text-fest-yellow fill-current" size={18} />
                    ))}
                  </div>
                  <p className="text-white/70 text-lg italic mb-6 leading-relaxed">"{t.text}"</p>
                  <div>
                    <span className="text-white font-semibold">{t.name}</span>
                    <span className="text-white/30 text-sm"> · {t.city}</span>
                    <span className="ml-3 badge bg-primary-500/20 text-primary-300 text-xs">{t.event}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === activeTestimonial ? 'bg-primary-500 w-6' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 via-accent-900/30 to-[#0f0f1a]" />
        <div className="absolute inset-0 bg-mesh" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto px-4 text-center"
        >
          <div className="text-6xl mb-6">🎊</div>
          <h2 className="section-title text-white mb-4">
            Are You a Vendor?
          </h2>
          <p className="text-white/50 text-lg mb-8 leading-relaxed">
            Join 500+ local vendors already growing their business on CelebrateEasy.
            Get more leads, bookings, and visibility in your city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register?role=vendor" className="btn-primary text-base px-8 py-4">
              List Your Business Free
            </Link>
            <div className="flex items-center gap-3 text-white/40 text-sm">
              <FiCheckCircle className="text-green-400" />
              <span>Basic Plan: ₹499/month</span>
            </div>
          </div>
          <p className="text-white/30 text-xs mt-6">No hidden fees · Cancel anytime · 14-day free trial</p>
        </motion.div>
      </section>
    </div>
  )
}
