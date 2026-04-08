import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { donorApi } from '../lib/api'

function HomePage() {
  const [dashboard, setDashboard] = useState({
    count: 0,
    donors: [],
    loading: true,
    error: '',
  })

  useEffect(() => {
    let active = true

    donorApi
      .getAllDonors()
      .then((data) => {
        if (!active) {
          return
        }

        setDashboard({
          count: data.count,
          donors: data.donors,
          loading: false,
          error: '',
        })
      })
      .catch((error) => {
        if (!active) {
          return
        }

        setDashboard((current) => ({
          ...current,
          loading: false,
          error: error.message,
        }))
      })

    return () => {
      active = false
    }
  }, [])

  const cityCount = new Set(dashboard.donors.map((donor) => donor.location)).size
  const bloodGroupCount = new Set(dashboard.donors.map((donor) => donor.blood_group)).size
  const featuredDonors = dashboard.donors.slice(0, 4)

  return (
    <div className="page-shell">
      <section className="hero-grid">
        <article className="panel hero-panel">
          <p className="eyebrow">Dark Theme Donation Platform</p>
          <h1 className="page-title">Connect donors and urgent blood requests in real time.</h1>
          <p className="page-intro">
            This system stores donors and blood requests persistently, helps patients search
            by blood group and city, and triggers an alert when a new donor matches a pending
            request.
          </p>

          <div className="action-row">
            <Link className="button" to="/search">
              Find a donor
            </Link>
            <Link className="button-secondary" to="/register">
              Become a donor
            </Link>
          </div>
        </article>

        <aside className="panel stack">
          <div>
            <p className="eyebrow">How It Works</p>
            <h2 className="section-heading">One system for donors and requesters</h2>
          </div>
          <ul className="notification-list">
            <li>Register donor details with persistent storage in Django and SQLite.</li>
            <li>Search donors by blood group and city from the React frontend.</li>
            <li>Save unmatched requests so future donors can trigger notifications.</li>
          </ul>
        </aside>
      </section>

      <section className="stats-grid">
        <article className="panel stat-card">
          <span className="stat-label">Registered Donors</span>
          <span className="stat-value">{dashboard.loading ? '...' : dashboard.count}</span>
          <p className="muted">Data remains available after restarts because it is stored in the database.</p>
        </article>

        <article className="panel stat-card">
          <span className="stat-label">Cities Covered</span>
          <span className="stat-value">{dashboard.loading ? '...' : cityCount}</span>
          <p className="muted">Location-based matching makes urgent donor discovery faster.</p>
        </article>

        <article className="panel stat-card">
          <span className="stat-label">Blood Groups Live</span>
          <span className="stat-value">{dashboard.loading ? '...' : bloodGroupCount}</span>
          <p className="muted">Search stays focused on the exact blood group a requester needs.</p>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel">
          <h2 className="section-heading">Recent donor registrations</h2>
          <p className="section-copy">
            Newly registered donors become immediately searchable and can satisfy pending
            requests.
          </p>

          {dashboard.error ? (
            <div className="status-banner error">{dashboard.error}</div>
          ) : featuredDonors.length > 0 ? (
            <div className="results-grid">
              {featuredDonors.map((donor) => (
                <article className="panel donor-card" key={donor.id}>
                  <div className="pill">{donor.blood_group}</div>
                  <h3 className="card-title">{donor.name}</h3>
                  <div className="meta-line">
                    <span>{donor.location}</span>
                    <span>{donor.phone}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-text">
              No donor records yet. Register the first donor to activate the network.
            </p>
          )}
        </article>

        <article className="panel stack">
          <div>
            <h2 className="section-heading">Built for a meaningful use case</h2>
            <p className="section-copy">
              The project demonstrates a simple but socially impactful workflow between donors
              and patients with a clean, responsive interface.
            </p>
          </div>

          <div className="feature-grid">
            <article className="panel info-card">
              <h3 className="card-title">Persistent Data</h3>
              <p className="muted">Donors and requests are stored in the database, not only in memory.</p>
            </article>
            <article className="panel info-card">
              <h3 className="card-title">Fallback Requests</h3>
              <p className="muted">If no donor is found, the requester can leave contact details for later matching.</p>
            </article>
            <article className="panel info-card">
              <h3 className="card-title">Notification Trigger</h3>
              <p className="muted">New donor registration checks pending requests and raises an alert in the UI.</p>
            </article>
          </div>
        </article>
      </section>
    </div>
  )
}

export default HomePage
