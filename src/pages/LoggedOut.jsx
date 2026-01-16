import { Link } from 'react-router-dom'
import MarketingLayout from '../layouts/MarketingLayout'
import Container from '../components/Container'

export default function LoggedOut() {
  return (
    <MarketingLayout>
      <section
        style={{
          background: 'var(--navy)',
          padding: '120px 0',
          color: '#fff',
        }}
      >
        <Container>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: 56, marginBottom: 28 }}>
              You have been logged out
            </h1>

            <div
              style={{
                display: 'flex',
                gap: 16,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link to="/" style={{ textDecoration: 'none' }}>
                <button
                  className="cta-primary"
                >
                  Homepage
                </button>
              </Link>

              <Link to="/signin" style={{ textDecoration: 'none' }}>
                <button 
                  className="cta-primary"
                >
                  Sign In
                </button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </MarketingLayout>
  )
}
