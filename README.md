# ChainPulse

Real-time multi-chain Web3 ecosystem dashboard for the entire community.

## Overview

ChainPulse provides a beautiful, fast, and functional dashboard for monitoring the entire Web3 ecosystem in real-time. Track TVL across chains, monitor gas prices, discover opportunities, and stay connected to the pulse of decentralized finance.

**Features:**
- Live chain metrics (TVL, 24h change, gas prices, TPS)
- Multi-chain support (Ethereum, L2s, Solana, Cosmos, and more)
- Smart opportunities (yields, airdrops, testnets)
- Advanced filtering and sorting
- Dark-mode professional UI with neon accents
- Fully responsive and mobile-friendly
- Lightning-fast performance

## Framework

Built with React 19, Vite 6, Tailwind CSS, Recharts, and Lucide icons.

## Architecture

```
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── ChainCard.jsx
│   │   ├── OpportunitiesGrid.jsx
│   │   ├── FilterBar.jsx
│   │   └── SortBar.jsx
│   ├── pages/            # Page components
│   │   ├── Dashboard.jsx
│   │   └── About.jsx
│   ├── styles/           # Global styles
│   │   └── global.css
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── package.json          # Dependencies
```

## Data Sources

- **DefiLlama API** - TVL and chain metrics
- **Mock Data** - Opportunities and live chain data (ready for real API integration)
- **Real-time Updates** - Refresh button for manual data updates

## Preview

The dashboard is configured to run on `0.0.0.0:8080` for k8s HTTPRoute access with secure subdomain whitelisting (`.nodeops.app`).

## Theme

Modern dark theme with deep black background (`#0f0f14`) and neon accents:
- Neon green (`#0ff`) for positive metrics
- Neon purple (`#a855f7`) for primary UI elements
- Neon pink (`#ec4899`) for highlights
- Professional card-based layout with subtle shadows and hover effects

## Key Components

**Dashboard**
- Summary cards showing total TVL, active chains, avg gas price
- Live chain grid with TVL, 24h change, gas prices, TPS
- Sortable and filterable chains
- Top opportunities section with yields and airdrops

**Sidebar Navigation**
- Dashboard, Chains, Opportunities, About sections
- Responsive navigation with active state indicators

**Header**
- "Web3 Pulse Right Now" title with last updated timestamp
- Refresh button for manual data updates

## Next Steps

Ready for:
- Real DefiLlama API integration
- WebSocket live data streaming
- User authentication and saved preferences
- Advanced charting and analytics
- Mobile app expansion