import { LayoutDashboard, Layers, Zap, Info } from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'chains', label: 'Chains', icon: Layers },
  { id: 'opportunities', label: 'Opportunities', icon: Zap },
  { id: 'about', label: 'About', icon: Info },
]

export default function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="w-64 bg-dark-card border-r border-dark-border h-full flex flex-col p-6">
      {/* Logo */}
      <div className="mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-neon-purple rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">⚡</span>
          </div>
          <h1 className="text-2xl font-bold glow-text">ChainPulse</h1>
        </div>
        <p className="text-gray-400 text-xs mt-2">Web3 Ecosystem Pulse</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-neon-purple text-white'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-dark-border'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="pt-6 border-t border-dark-border">
        <p className="text-gray-500 text-xs text-center">
          Multi-Chain Real-Time Data
        </p>
      </div>
    </aside>
  )
}