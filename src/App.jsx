import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import './styles/global.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const handleRefresh = () => {
    setLastUpdated(new Date())
    window.location.reload()
  }

  return (
    <div className="flex h-screen bg-dark-bg">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header lastUpdated={lastUpdated} onRefresh={handleRefresh} />
        <main className="flex-1 overflow-y-auto">
          {currentPage === 'dashboard' && <Dashboard key={lastUpdated.getTime()} />}
          {currentPage === 'about' && <About />}
        </main>
      </div>
    </div>
  )
}