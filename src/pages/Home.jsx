import MarketingLayout from '../layouts/MarketingLayout'
import Container from '../components/Container'
import ProductMock from '../components/ProductMock'
import Features from '../components/Features'


export default function Home() {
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
          <div
            className="hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: 64,
              alignItems: 'center',
            }}
          >
            {/* LEFT */}
            <div className="fade-up fade-delay-1">
              <h1
                style={{
                  fontSize: 52,
                  lineHeight: 1.15,
                  marginBottom: 24,
                }}
              >
                Everything you need
                <br />
                to manage your own
                <br />
                contract workforce
              </h1>

              <p
                className="fade-up fade-delay-2"
                style={{
                  fontSize: 18,
                  maxWidth: 520,
                  opacity: 0.95,
                }}
              >
                Build and manage a modern contract workforce with a single tool.
                Employer of Record, On-Demand Sourcing, Vendor Management, and
                Freelancer Management, all in the same self-serve UI.
              </p>

              <button
                className="fade-up fade-delay-3"
                style={{
                  marginTop: 32,
                  background: 'var(--green)',
                  border: 'none',
                  borderRadius: 999,
                  padding: '14px 32px',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#002b1b',
                  boxShadow: '0 10px 30px rgba(29,216,130,0.35)',
                }}
              >
                See The Platform In Action
              </button>
            </div>

            {/* RIGHT */}
            <ProductMock
              style={{
                background: '#fff',
                borderRadius: 20,
                height: 460,
                boxShadow: '0 30px 80px rgba(0,0,0,0.15)',
              }}
            />
          </div>

          {/* TRUSTED BY – MARQUEE */}
          <div className="c-container cc-ptb_2">
            <div className="c-3x1 cc-logos">
              <h2 className="c-text_work">
                Trusted by amazing teams at companies like:
              </h2>

              <div className="c-line" />

              <div className="c-logos_marquee-container">
                <div className="c-logos_marquee-track">
                  {/* SET 1 */}
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401d63ff684449467073bae_toyota-white.svg" alt="Toyota" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/63f34e2d13c6d36967bc99f0_Group%201000001754.svg" alt="VIA" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401d7d1a043692a551aaeb7_maymobilitywhite.svg" alt="May Mobility" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401da22b6c95fd1906eee35_scalewhite.svg" alt="Scale AI" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401d6f034cc1145200dcade_dropbox-white.svg" alt="Dropbox" className="c-logo" />

                  {/* SET 2 (duplicate for seamless scroll) */}
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401d63ff684449467073bae_toyota-white.svg" alt="" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/63f34e2d13c6d36967bc99f0_Group%201000001754.svg" alt="" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401d7d1a043692a551aaeb7_maymobilitywhite.svg" alt="" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401da22b6c95fd1906eee35_scalewhite.svg" alt="" className="c-logo" />
                  <img src="https://cdn.prod.website-files.com/63f29b56cdf34e4836b59fda/6401d6f034cc1145200dcade_dropbox-white.svg" alt="" className="c-logo" />
                </div>

                <div className="c-logos_marquee-gradient" />
              </div>
            </div>
          </div>
          <Features />
        </Container>
      </section>
    </MarketingLayout>
  )
}
