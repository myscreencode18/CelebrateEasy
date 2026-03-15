export default function Spinner({ size = 8, className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`w-${size} h-${size} border-2 border-primary-500 border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}

export function PageSpinner() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/30 text-sm">Loading...</p>
      </div>
    </div>
  )
}
