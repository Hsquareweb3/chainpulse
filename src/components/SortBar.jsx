import { ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react'

export default function SortBar({ onSortChange }) {
  const handleSort = (type) => {
    onSortChange(type)
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleSort('tvl-desc')}
        className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-gray-100 hover:border-neon-purple/50 transition-all duration-200"
        title="Sort by TVL (High to Low)"
      >
        <TrendingUp size={16} />
        <span className="text-sm font-medium">TVL</span>
      </button>

      <button
        onClick={() => handleSort('change-desc')}
        className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-gray-100 hover:border-neon-purple/50 transition-all duration-200"
        title="Sort by 24h Change (Highest)"
      >
        <TrendingDown size={16} />
        <span className="text-sm font-medium">24h %</span>
      </button>

      <button
        onClick={() => handleSort('default')}
        className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-gray-100 hover:border-neon-purple/50 transition-all duration-200"
        title="Reset sort"
      >
        <ArrowUpDown size={16} />
        <span className="text-sm font-medium">Reset</span>
      </button>
    </div>
  )
}