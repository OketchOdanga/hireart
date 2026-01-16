export default function ProductMock() {
  return (
    <div
      style={{
        height: '100%',
        background: '#fff',
        borderRadius: 20,
        padding: 24,
        boxShadow: '0 30px 80px rgba(0,0,0,0.15)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
      className="float"
    >
      <div style={{ fontWeight: 700, marginBottom: 16 }}>HireArt</div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '64px 1fr',
          gap: 20,
        }}
      >
        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: '#eef1f6',
              }}
            />
          ))}
        </div>

        {/* Main content */}
        <div
          style={{
            border: '1px solid #e6e8ef',
            borderRadius: 14,
            padding: 20,
          }}
        >
          <p style={{ fontWeight: 600, marginBottom: 12 }}>
            Good morning Jennifer!
          </p>

          <div
            style={{
              background: '#0d1430ff',
              borderRadius: 12,
              padding: 16,
            }}
          >
            <strong>Onboarding</strong>
            <ul style={{ paddingLeft: 18, fontSize: 14 }}>
              <li>Offer letter</li>
              <li>Required screenings</li>
              <li>I-9 work authorization</li>
              <li>Work location</li>
              <li>Start date</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
