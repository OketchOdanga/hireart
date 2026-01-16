import Container from './Container'

export default function Features() {
  return (
    <section className="features-section">
      <Container>
        {/* Header */}
        <div className="features-header">
          <span className="features-eyebrow">FEATURES</span>

          <h2 className="features-title">
            The only
            <br />
            complete platform for
            <br />
            all contract workforce
            <br />
            needs
          </h2>
        </div>

        {/* Grid */}
        <div className="features-grid">
          <FeatureCard
            icon="🔍"
            title="On-Demand Sourcing"
            description="Easily fill your roles while avoiding high markups."
          />

          <FeatureCard
            icon="💼"
            title="Employer of Record"
            description="The best employment experience (+77.3 worker NPS) that ensures global compliance."
            highlighted
          />

          <FeatureCard
            icon="⚙️"
            title="Vendor Management"
            description="Lightweight and simple — seamless workflows for any type of hire with embedded EOR/AOR."
          />

          <FeatureCard
            icon="🛡️"
            title="Worker Classification"
            description="Reliable and accurate compliance checks with experts on call."
          />

          <FeatureCard
            icon="📋"
            title="Program Management"
            description="HireArt is not just software — strategic guidance, compliance, and workforce support are all included."
          />

          <FeatureCard
            icon="👤"
            title="Freelancer Management"
            description="Manage freelancers end-to-end in the same tool as W2 workers."
          />
        </div>
      </Container>
    </section>
  )
}

function FeatureCard({ icon, title, description, highlighted }) {
  return (
    <div className={`feature-card ${highlighted ? 'is-highlighted' : ''}`}>
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}
