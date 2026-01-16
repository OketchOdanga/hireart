import Container from './Container'
import { Link } from 'react-router-dom'


export default function Navbar() {
  return (
    <header
      style={{
        background: '#fff',
        borderBottom: '1px solid #e6e8ef',
      }}
    >
      <Container>
        <nav
          style={{
            height: 72,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <div style={{ fontWeight: 700, fontSize: 20 }}>
            <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/63f359d56a46b07fb388ecc3_Logo.svg" loading="lazy" alt="" class="c-nav_logo"/>
          </div>

          {/* Center Nav */}
          <div style={{ display: 'flex', gap: 28 }}>
            <span className="nav-link">Platform ▾</span>
            <span className="nav-link">Use Cases ▾</span>
            <span className="nav-link">Why HireArt ▾</span>
            <span className="nav-link">Customers ▾</span>
            <span className="nav-link">Resources ▾</span>
          </div>

          {/* Right */}
          <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
            <span className="nav-link">Browse Jobs</span>
            <Link to="/signin" className="nav-link">
              Sign In
            </Link>
            <button
              className="demo-btn"
            >
              Schedule a Demo
            </button>
          </div>
        </nav>
      </Container>
    </header>
  )
}
