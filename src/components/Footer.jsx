import Container from './Container'

const data = {
  Platform: [
    'Vendor Management',
    'Sourcing & Recruitment',
    'Employer of Record',
    'Worker Classification',
    'Program Management',
    'Compliance',
  ],
  'Use Cases': [
    'HR Leaders',
    'Hiring Managers',
    'Talent & Recruiting',
    'Procurement & Finance',
  ],
  Customers: [
    'Leading AI Company Case Study',
    'Zoox',
    'Pony.ai',
    'Via',
    'See all customer stories',
  ],
  Resources: [
    'Exploring the MSP Landscape',
    'Understanding the VMS Landscape',
    'See all resources',
  ],
}

export default function Footer() {
  return (
    <footer style={{ padding: '80px 0 40px', background: '#fff' }}>
      <Container>
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 48,
          }}
        >
          {Object.entries(data).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ marginBottom: 16 }}>{title}</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {links.map(link => (
                  <li key={link} style={{ marginBottom: 10 }}>
                    <a href="#" style={{ color: '#0b1b3f' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr style={{ marginTop: 60, borderColor: '#e6e8ef' }} />
      </Container>
    </footer>
  )
}
