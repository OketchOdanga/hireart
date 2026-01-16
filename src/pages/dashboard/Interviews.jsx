export default function Interviews() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 16px',
      }}
    >
      {/* Illustration */}
      {/* <img
        src="/interviews-empty.svg"
        alt="No interviews"
        style={{
          width: 260,
          maxWidth: '100%',
          marginBottom: 32,
        }}
      /> */}

      {/* Title */}
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>
        You don’t have any interviews.
      </h1>

      {/* Description */}
      <p
        style={{
          fontSize: 16,
          color: '#555',
          maxWidth: 480,
          lineHeight: 1.6,
        }}
      >
        Want to apply to more jobs? Explore other opportunities on the{' '}
        <a
          href="#"
          style={{ color: '#0a66c2', fontWeight: 600 }}
        >
          Browse jobs
        </a>{' '}
        page.
      </p>
    </div>
  )
}
