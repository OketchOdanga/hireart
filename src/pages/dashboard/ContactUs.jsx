// src/pages/dashboard/ContactUs.jsx
import { Page } from './DashboardUI'

export default function ContactUs() {
  return (
    <Page title="Get help from HireArt">
      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderRadius: 6,
          width: '100%',
        }}
      >
        {/* Header bar */}
        <div
          style={{
            padding: '14px 20px',
            borderBottom: '3px solid #000',
            fontWeight: 700,
            fontSize: 16,
            color: '#0b5c6b',
          }}
        >
          EMPLOYEE CONTACTS
        </div>

        {/* Content */}
        <div style={{ padding: '18px 20px', fontSize: 14 }}>
          <p style={{ marginBottom: 16 }}>
            Any questions related to your employment (onboarding, pay, paid
            time off, HR, etc.)
          </p>

          <div
            style={{
              padding: '14px 0',
              borderTop: '1px solid #eee',
              borderBottom: '1px solid #eee',
              fontWeight: 600,
            }}
          >
            Live support available Mon–Fri, 8am to 8pm ET
          </div>

          <div style={{ paddingTop: 16 }}>
            <a
              href="mailto:hr@hireart.com"
              style={{
                color: '#000',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              hr@hireart.com
            </a>
          </div>
        </div>
      </div>
    </Page>
  )
}
