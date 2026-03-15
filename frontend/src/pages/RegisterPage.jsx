import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const CITIES = ['Bhopal', 'Indore', 'Jaipur', 'Delhi', 'Mumbai', 'Pune', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata']

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false)
  const [searchParams] = useSearchParams()
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { role: searchParams.get('role') || 'customer' },
  })

  const role = watch('role')

  const onSubmit = async (data) => {
    try {
      const result = await registerUser(data)
      toast.success(`Account created! Welcome ${result.user.name} 🎉`)
      navigate(result.user.role === 'vendor' ? '/vendor-dashboard' : '/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center px-4 py-24">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628]/60 via-transparent to-[#1a0533]/60" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary-600/8 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xl">
              🎉
            </div>
            <span className="font-display font-bold text-xl">
              <span className="gradient-text">Celebrate</span>
              <span className="text-white">Easy</span>
            </span>
          </Link>
          <h1 className="font-display text-3xl font-bold text-white">Create Account</h1>
          <p className="text-white/40 mt-2">Join thousands of happy celebrators</p>
        </div>

        <div className="card-glass p-8">
          {/* Role Toggle */}
          <div className="flex bg-white/5 rounded-xl p-1 mb-6 border border-white/8">
            {[
              { val: 'customer', label: '🎉 I\'m a Customer' },
              { val: 'vendor', label: '🏪 I\'m a Vendor' },
            ].map((r) => (
              <label key={r.val} className="flex-1 cursor-pointer">
                <input type="radio" value={r.val} {...register('role')} className="sr-only" />
                <div
                  className={`text-center py-2.5 px-2 rounded-lg text-sm font-medium transition-all ${
                    role === r.val
                      ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  {r.label}
                </div>
              </label>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-white/60 text-sm block mb-1.5">
                {role === 'vendor' ? 'Your Name / Owner Name' : 'Full Name'}
              </label>
              <input
                type="text"
                placeholder="Your name"
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name too short' } })}
                className="input-field"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="text-white/60 text-sm block mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                })}
                className="input-field"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="text-white/60 text-sm block mb-1.5">Phone Number</label>
              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                {...register('phone')}
                className="input-field"
              />
            </div>

            <div>
              <label className="text-white/60 text-sm block mb-1.5">City</label>
              <select {...register('city')} className="input-field">
                <option value="" className="bg-[#1a1a2e]">Select your city</option>
                {CITIES.map((c) => (
                  <option key={c} value={c} className="bg-[#1a1a2e]">{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-white/60 text-sm block mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Min 6 characters"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                  })}
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            {role === 'vendor' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-3 bg-primary-500/10 border border-primary-500/20 rounded-xl text-xs text-primary-300"
              >
                🏪 After registration, complete your vendor profile from the dashboard to start receiving bookings.
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : `Create ${role === 'vendor' ? 'Vendor ' : ''}Account`
              }
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/40 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <p className="text-white/20 text-xs text-center mt-4">
          By creating an account, you agree to our Terms of Service & Privacy Policy
        </p>
      </motion.div>
    </div>
  )
}
