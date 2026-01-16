export default function Offers() {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>Offers</h1>

      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderRadius: 12,
          padding: 16,
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '60px 2fr 1fr 1fr 1fr',
            fontWeight: 600,
            padding: '12px 8px',
            borderBottom: '1px solid #e6e8ef',
            fontSize: 14,
          }}
        >
          <div />
          <div>Role</div>
          <div>Company</div>
          <div>Status</div>
          <div>Actions</div>
        </div>

        {/* Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '60px 2fr 1fr 1fr 1fr',
            alignItems: 'center',
            padding: '16px 8px',
            fontSize: 14,
          }}
        >
          {/*Logo*/}
          <div>
            {/* <img
              src="/hireart-logo.svg"
              alt="HireArt"
              style={{ width: 36, height: 36, borderRadius: '50%' }}
            /> */}
          </div>

          {/* Role */}
          <div style={{ fontWeight: 600 }}>
            Data Annotator – Phaedra (Task-Based)
          </div>

          {/* Company */}
          <div>Snorkel AI</div>

          {/* Status */}
          <div>
            <span
              style={{
                padding: '4px 10px',
                borderRadius: 20,
                background: '#e6f4ea',
                color: '#137333',
                fontWeight: 600,
                fontSize: 12,
              }}
            >
              Ready to work
            </span>
          </div>

          {/* Action */}
          <div>
            <a
              href="#"
              style={{
                color: '#0a66c2',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              View onboarding
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
