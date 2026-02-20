import { Search } from 'lucide-react'
import { useState } from 'react'

const chains = ['All', 'EVM', 'L2', 'Solana', 'Cosmos', 'Bitcoin']

export default function FilterBar({ onFilterChange, onSearchChange }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
    onFilterChange(filter)
  }

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    onSearchChange(value)
  }

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center">
      {/* Search */}
      <div className="flex-1 w-full relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
        <input
          type="text"
          placeholder="Search chains..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full bg-dark-card border border-dark-border rounded-lg pl-10 pr-4 py-2 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-neon-purple"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {chains.map((chain) => (
          <button
            key={chain}
            onClick={() => handleFilterClick(chain)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              activeFilter === chain
                ? 'bg-neon-purple text-white'
                : 'bg-dark-card border border-dark-border text-gray-400 hover:text-gray-100 hover:border-neon-purple/50'
            }`}
          >
            {chain}
          </button>
        ))}
      </div>
    </div>
  )
}