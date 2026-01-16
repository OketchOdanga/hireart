export default function TimeAttendance() {
  return (
    <div>
      {/* Page title */}
      <h1 style={{ marginBottom: 16 }}>Time & attendance</h1>

      {/* Date selector bar */}
      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderTop: '4px solid #000',
          padding: '12px 16px',
          marginBottom: 16,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        Hours for Monday, Jan 5 to Sunday, Jan 11
        <span style={{ fontSize: 12 }}>▾</span>
      </div>

      {/* Empty state */}
      <div
        style={{
          background: '#f6fcfd',
          border: '1px solid #9fd7e5',
          borderRadius: 4,
          padding: '16px 20px',
          color: '#0b5f75',
        }}
      >
        <strong>No active assignments</strong>
        <div style={{ marginTop: 4, fontSize: 14 }}>
          You don&apos;t have any active hourly assignments for the period.
          Try a different period.
        </div>
      </div>
    </div>
  )
}
