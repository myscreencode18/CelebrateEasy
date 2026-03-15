import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a18] border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm">🎉</div>
              <span className="font-display font-bold text-lg"><span className="gradient-text">Celebrate</span><span className="text-white">Easy</span></span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Your go-to platform for discovering and booking local vendors for every celebration. Making every small moment unforgettable.
            </p>
            <div className="flex gap-4 mt-6">
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/vendors', label: 'Find Vendors' },
                { to: '/bundles', label: 'Party Bundles' },
                { to: '/themes', label: 'Theme Ideas' },
                { to: '/vendors?category=decorator', label: 'Decorators' },
                { to: '/vendors?category=bakery', label: 'Cake Shops' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-white/40 hover:text-white/70 text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">For Vendors</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/register?role=vendor', label: 'List Your Business' },
                { to: '/vendor-dashboard', label: 'Vendor Dashboard' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-white/40 hover:text-white/70 text-sm transition-colors">{label}</Link>
                </li>
              ))}
              <li>
                <p className="text-white/20 text-xs mt-4">Basic Plan: ₹499/month<br />Premium Plan: ₹1999/month</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">© 2024 CelebrateEasy. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-white/20 text-xs hover:text-white/40 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-white/20 text-xs hover:text-white/40 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
