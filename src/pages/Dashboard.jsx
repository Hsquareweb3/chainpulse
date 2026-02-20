import { useState, useEffect } from 'react'
import { Zap, Layers, Wind } from 'lucide-react'
import SummaryCard from '../components/SummaryCard'
import ChainCard from '../components/ChainCard'
import OpportunitiesGrid from '../components/OpportunitiesGrid'
import FilterBar from '../components/FilterBar'
import SortBar from '../components/SortBar'

const mockChains = [
  {
    id: 'ethereum',
    name: 'Ethereum',
    type: 'L1',
    tvl: 45200000000,
    change24h: 2.5,
    gasPrice: 28.45,
    tps: 15,
  },
  {
    id: 'arbitrum',
    name: 'Arbitrum',
    type: 'L2',
    tvl: 8540000000,
    change24h: 5.2,
    gasPrice: 0.15,
    tps: 4000,
  },
  {
    id: 'optimism',
    name: 'Optimism',
    type: 'L2',
    tvl: 5230000000,
    change24h: 3.8,
    gasPrice: 0.18,
    tps: 4000,
  },
  {
    id: 'polygon',
    name: 'Polygon',
    type: 'L2',
    tvl: 3120000000,
    change24h: -1.2,
    gasPrice: 0.05,
    tps: 7000,
  },
  {
    id: 'solana',
    name: 'Solana',
    type: 'L1',
    tvl: 6850000000,
    change24h: 4.1,
    gasPrice: 0.00025,
    tps: 1000,
  },
  {
    id: 'avalanche',
    name: 'Avalanche',
    type: 'L1',
    tvl: 2430000000,
    change24h: -0.5,
    gasPrice: 0.8,
    tps: 4500,
  },
  {
    id: 'base',
    name: 'Base',
    type: 'L2',
    tvl: 1890000000,
    change24h: 8.3,
    gasPrice: 0.12,
    tps: 4000,
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    type: 'L1',
    tvl: 1200000000,
    change24h: 2.1,
    gasPrice: 0.35,
    tps: 5000,
  },
]

export default function Dashboard() {
  const [chains, setChains] = useState(mockChains)
  const [filteredChains, setFilteredChains] = useState(mockChains)
  const [loading, setLoading] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    filterAndSearchChains()
  }, [activeFilter, searchQuery, chains])

  const filterAndSearchChains = () => {
    let filtered = chains

    // Apply type filter
    if (activeFilter !== 'All') {
      if (activeFilter === 'EVM') {
        filtered = filtered.filter(c => c.type === 'L1' || c.type === 'L2')
      } else if (activeFilter === 'L2') {
        filtered = filtered.filter(c => c.type === 'L2')
      } else {
        filtered = filtered.filter(c => c.name.toLowerCase().includes(activeFilter.toLowerCase()))
      }
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredChains(filtered)
  }

  const handleFilterChange = (filter) => {
    setActiveFilter(filter)
  }

  const handleSearchChange = (query) => {
    setSearchQuery(query)
  }

  const handleSortChange = (sortType) => {
    let sorted = [...chains]
    switch (sortType) {
      case 'tvl-desc':
        sorted.sort((a, b) => b.tvl - a.tvl)
        break
      case 'change-desc':
        sorted.sort((a, b) => b.change24h - a.change24h)
        break
      case 'default':
        sorted = mockChains
        break
      default:
        break
    }
    setChains(sorted)
  }

  // Calculate summary metrics
  const totalTVL = chains.reduce((sum, c) => sum + c.tvl, 0)
  const avgGas = chains.reduce((sum, c) => sum + c.gasPrice, 0) / chains.length
  const activeChains = chains.length

  return (
    <div className="p-8 space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total DeFi TVL"
          value={`$${(totalTVL / 1e9).toFixed(2)}`}
          suffix="B"
          change={3.2}
          icon={Zap}
          loading={loading}
        />
        <SummaryCard
          title="Active Chains"
          value={activeChains}
          change={0}
          icon={Layers}
          loading={loading}
        />
        <SummaryCard
          title="Avg Gas Price"
          value={`$${avgGas.toFixed(2)}`}
          change={-1.5}
          icon={Wind}
          loading={loading}
        />
      </div>

      {/* Live Chains Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-gray-100 mb-4">Live Chain Metrics</h3>

          {/* Filters and Sort */}
          <div className="space-y-4 mb-6">
            <FilterBar
              onFilterChange={handleFilterChange}
              onSearchChange={handleSearchChange}
            />
            <SortBar onSortChange={handleSortChange} />
          </div>

          {/* Chains Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredChains.length > 0 ? (
              filteredChains.map((chain) => (
                <ChainCard
                  key={chain.id}
                  chain={chain}
                  onClick={() => console.log(`Clicked ${chain.name}`)}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-400">No chains found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Opportunities Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-gray-100 mb-4">Top Opportunities</h3>
          <OpportunitiesGrid />
        </div>
      </div>
    </div>
  )
}