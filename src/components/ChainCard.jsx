import { TrendingUp, TrendingDown } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

export default function ChainCard({ chain, onClick }) {
  const isPositive = chain.change24h >= 0
  const sparkData = Array.from({ length: 7 }, (_, i) => ({
    value: Math.random() * 100
  }))

  return (
    <div
      onClick={onClick}
      className="card-hover cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          {chain.logo ? (
            <img src={chain.logo} alt={chain.name} className="w-10 h-10 rounded-full" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple font-bold text-xs">
              {chain.name.substring(0, 2)}
            </div>
          )}
          <div>
            <h4 className="font-bold text-gray-100">{chain.name}</h4>
            <p className="text-gray-500 text-xs">{chain.type}</p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-gray-500 text-xs mb-1">TVL</p>
          <p className="text-lg font-bold text-gray-100">${(chain.tvl / 1e9).toFixed(2)}B</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs mb-1">24h Change</p>
          <p className={`text-lg font-bold flex items-center gap-1 ${isPositive ? 'text-gain' : 'text-loss'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {chain.change24h.toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-gray-500 text-xs mb-1">Gas</p>
          <p className="text-lg font-bold text-gray-100">${chain.gasPrice.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs mb-1">TPS</p>
          <p className="text-lg font-bold text-neon-green">{chain.tps}</p>
        </div>
      </div>

      {/* Sparkline */}
      <div className="h-12 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparkData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke="#0ff"
              dot={false}
              strokeWidth={2}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}