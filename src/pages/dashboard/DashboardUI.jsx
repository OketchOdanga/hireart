import { useNavigate } from 'react-router-dom'

/* ---------------- Page Wrapper ---------------- */

export const Page = ({ title, children }) => (
  <div>
    <h1 style={{ marginBottom: 24 }}>{title}</h1>
    {children}
  </div>
)

/* ---------------- Reusable Card ---------------- */

export const Card = ({ title, content }) => (
  <div
    style={{
      background: '#fff',
      border: '1px solid #e6e8ef',
      borderRadius: 4,
      marginBottom: 16,
    }}
  >
    <div
      style={{
        padding: '12px 16px',
        borderBottom: '2px solid #000',
        display: 'flex',
        justifyContent: 'space-between',
        fontWeight: 600,
      }}
    >
      {title}
      <span style={{ fontSize: 13 }}>view</span>
    </div>
    <div style={{ padding: '12px 16px' }}>{content}</div>
  </div>
)

