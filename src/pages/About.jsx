import { ExternalLink, Github, Twitter } from 'lucide-react'

export default function About() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="card space-y-8">
        {/* Header */}
        <div className="border-b border-dark-border pb-8">
          <h1 className="text-4xl font-bold text-gray-100 mb-4">ChainPulse</h1>
          <p className="text-xl text-gray-400 mb-6">
            Real-time multi-chain Web3 ecosystem dashboard for the entire community
          </p>
          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-2 text-neon-purple hover:text-neon-purple/80 transition-colors">
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-neon-purple hover:text-neon-purple/80 transition-colors">
              <Twitter size={20} />
              <span>Twitter</span>
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-100 mb-4">Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-dark-border/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-neon-purple mb-2">Live Chain Data</h3>
                <p className="text-gray-400">Real-time TVL, gas prices, TPS, and 24h changes across all major chains</p>
              </div>
              <div className="bg-dark-border/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-neon-purple mb-2">Multi-Chain Support</h3>
                <p className="text-gray-400">Ethereum, L2s, Solana, Cosmos, and more all in one dashboard</p>
              </div>
              <div className="bg-dark-border/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-neon-purple mb-2">Smart Opportunities</h3>
                <p className="text-gray-400">Discover yields, airdrops, and testnet programs with real-time updates</p>
              </div>
              <div className="bg-dark-border/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-neon-purple mb-2">Advanced Filtering</h3>
                <p className="text-gray-400">Search and sort chains by TVL, 24h change, gas price, and more</p>
              </div>
              <div className="bg-dark-border/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-neon-purple mb-2">Beautiful UI</h3>
                <p className="text-gray-400">Dark-mode professional interface with neon accents and smooth animations</p>
              </div>
              <div className="bg-dark-border/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-neon-purple mb-2">Performance First</h3>
                <p className="text-gray-400">Lightning-fast data loading with minimal jank and instant responsiveness</p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Sources */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-100">Data Sources</h2>
          <div className="bg-dark-border/50 rounded-lg p-6">
            <p className="text-gray-300 mb-4">
              ChainPulse aggregates data from trusted sources:
            </p>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <span className="text-neon-green">✓</span>
                <span><strong>DefiLlama</strong> - TVL and chain metrics</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-neon-green">✓</span>
                <span><strong>Public RPC Providers</strong> - Gas prices and network stats</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-neon-green">✓</span>
                <span><strong>Community Data</strong> - Yields, airdrops, and opportunities</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-100">Built With</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'React 19', desc: 'UI Library' },
              { name: 'Vite', desc: 'Build Tool' },
              { name: 'Tailwind CSS', desc: 'Styling' },
              { name: 'Recharts', desc: 'Charts' },
              { name: 'Lucide Icons', desc: 'Icons' },
              { name: 'TypeScript', desc: 'Type Safety' },
              { name: 'DefiLlama API', desc: 'Data' },
              { name: 'Responsive', desc: 'Design' },
            ].map((tech, i) => (
              <div key={i} className="bg-dark-border/50 rounded-lg p-4 text-center">
                <p className="font-semibold text-neon-purple">{tech.name}</p>
                <p className="text-xs text-gray-500 mt-1">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-100 mb-4">Contribute</h3>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            ChainPulse is community-driven. Help improve the dashboard, add new chains, or suggest features.
          </p>
          <a
            href="#"
            className="btn-primary inline-flex items-center gap-2"
          >
            <span>Open on GitHub</span>
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </div>
  )
}