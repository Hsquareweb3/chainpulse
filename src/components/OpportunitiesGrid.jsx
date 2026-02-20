import { ArrowUpRight, Gift, Zap, Star } from 'lucide-react'

const opportunities = [
  {
    id: 1,
    title: 'Arbitrum Airdrop',
    description: 'Bridge to Arbitrum and stake for rewards',
    yield: '+15%',
    type: 'airdrop',
    icon: Gift,
    deadline: '2024-02-29',
    status: 'active'
  },
  {
    id: 2,
    title: 'Optimism Liquidity Mining',
    description: 'Provide liquidity on Uniswap V3',
    yield: '+28%',
    type: 'yield',
    icon: Zap,
    deadline: '2024-03-15',
    status: 'active'
  },
  {
    id: 3,
    title: 'Polygon Testnet Dev',
    description: 'Deploy on Polygon Mumbai and earn',
    yield: '+20%',
    type: 'testnet',
    icon: Star,
    deadline: '2024-03-30',
    status: 'active'
  },
  {
    id: 4,
    title: 'Base Bridge Incentives',
    description: 'Early adopter rewards for Base bridge',
    yield: '+12%',
    type: 'yield',
    icon: ArrowUpRight,
    deadline: '2024-02-28',
    status: 'active'
  },
  {
    id: 5,
    title: 'Solana Mobile Hackathon',
    description: 'Build dApps and win prizes',
    yield: '+50%',
    type: 'testnet',
    icon: Star,
    deadline: '2024-04-01',
    status: 'active'
  },
  {
    id: 6,
    title: 'Cosmos IBC Rewards',
    description: 'Stake and earn IBC protocol tokens',
    yield: '+18%',
    type: 'yield',
    icon: Zap,
    deadline: '2024-03-20',
    status: 'active'
  },
]

export default function OpportunitiesGrid() {
  const getTypeColor = (type) => {
    switch (type) {
      case 'airdrop': return 'bg-neon-pink/10 text-neon-pink'
      case 'yield': return 'bg-neon-green/10 text-neon-green'
      case 'testnet': return 'bg-neon-purple/10 text-neon-purple'
      default: return 'bg-gray-500/10 text-gray-400'
    }
  }

  const getTypeLabel = (type) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((opp) => {
        const Icon = opp.icon
        return (
          <div
            key={opp.id}
            className="card-hover group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-dark-border flex items-center justify-center group-hover:bg-neon-purple/20 transition-colors">
                <Icon size={24} className="text-neon-purple" />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getTypeColor(opp.type)}`}>
                {getTypeLabel(opp.type)}
              </span>
            </div>

            <h4 className="text-lg font-bold text-gray-100 mb-2">{opp.title}</h4>
            <p className="text-gray-400 text-sm mb-4">{opp.description}</p>

            <div className="flex items-center justify-between pt-4 border-t border-dark-border">
              <div>
                <p className="text-gray-500 text-xs mb-1">APY</p>
                <p className="text-xl font-bold text-neon-green">{opp.yield}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-xs mb-1">Deadline</p>
                <p className="text-sm text-gray-300">{opp.deadline}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}