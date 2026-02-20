import { TrendingUp, TrendingDown } from 'lucide-react'

export default function SummaryCard({ title, value, change, suffix = '', icon: Icon, loading = false }) {
  const isPositive = change >= 0

  return (
    <div className="card-hover">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        {Icon && <Icon size={20} className="text-neon-purple" />}
      </div>
      
      {loading ? (
        <div className="h-10 bg-dark-border rounded animate-pulse" />
      ) : (
        <>
          <p className="text-3xl font-bold text-gray-100 mb-2">
            {value}{suffix}
          </p>
          <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-gain' : 'text-loss'}`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>{isPositive ? '+' : ''}{change.toFixed(2)}%</span>
          </div>
        </>
      )}
    </div>
  )
}