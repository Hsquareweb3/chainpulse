import { RefreshCw } from 'lucide-react'

export default function Header({ lastUpdated, onRefresh }) {
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  return (
    <header className="bg-dark-card border-b border-dark-border px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-100">Web3 Pulse Right Now</h2>
        <p className="text-gray-400 text-sm mt-1">
          Last updated: {formatTime(lastUpdated)}
        </p>
      </div>
      <button
        onClick={onRefresh}
        className="btn-secondary flex items-center gap-2 group"
        title="Refresh data"
      >
        <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
        Refresh
      </button>
    </header>
  )
}