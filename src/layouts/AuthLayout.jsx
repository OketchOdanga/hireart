export default function AuthLayout({ children }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f5f7',
      }}
    >
      {/* Top bar */}
      <div
        style={{
          height: 56,
          background: '#083b44',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          color: '#fff',
          fontWeight: 700,
        }}
      >
        HireArt
      </div>

      {/* Centered content */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          paddingTop: 80,
        }}
      >
        {children}
      </div>
    </div>
  )
}
