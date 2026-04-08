import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import RegisterDonorPage from './pages/RegisterDonorPage'
import SearchDonorPage from './pages/SearchDonorPage'

function App() {
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true"></div>
      <div className="ambient ambient-two" aria-hidden="true"></div>

      <header className="site-header">
        <div className="brand-block">
          <div className="brand-mark">+</div>
          <div>
            <p className="eyebrow">Full-Stack Emergency Support</p>
            <p className="brand-name">Blood Donor Finder System</p>
          </div>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            end
            to="/"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Register Donor
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Search Donor
          </NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterDonorPage />} />
          <Route path="/search" element={<SearchDonorPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>Persistent donor and request tracking built with React, Django, and SQLite.</p>
      </footer>
    </div>
  )
}

export default App
