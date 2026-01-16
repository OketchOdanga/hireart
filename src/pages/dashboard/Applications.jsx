import { useState } from 'react'

export default function Applications() {
  const [tab, setTab] = useState('active')

  return (
    <div>
      {/* Page title */}
      <h1 style={{ marginBottom: 16 }}>Applications</h1>

      {/* Tabs + Search */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderBottom: '1px solid #e6e8ef',
          marginBottom: 16,
        }}
      >
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8 }}>
          <Tab
            label="Active"
            count={1}
            active={tab === 'active'}
            onClick={() => setTab('active')}
          />

          <Tab
            label="Inactive"
            count={9}
            badge="1 new"
            active={tab === 'inactive'}
            onClick={() => setTab('inactive')}
          />
        </div>

        {/* Search */}
        <input
          placeholder="Search..."
          style={{
            padding: '8px 12px',
            borderRadius: 6,
            border: '1px solid #ccc',
            fontSize: 14,
            width: 220,
          }}
        />
      </div>

      {/* Table header */}
      <Row header>
        <div>Role</div>
        <div>Status</div>
        <div>Details</div>
      </Row>

      {/* TAB CONTENT */}
      {tab === 'active' && <ActiveApplications />}
      {tab === 'inactive' && <InactiveApplications />}

      {/* Other jobs */}
      <div style={{ marginTop: 32 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>
          Other recommended jobs
        </div>

        <div
          style={{
            border: '1px solid #0a66c2',
            padding: 16,
            borderRadius: 6,
            color: '#0a66c2',
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
          }}
        >
          Explore 133 more jobs on hireart.com
          <span style={{ fontSize: 18 }}>→</span>
        </div>
      </div>
    </div>
  )
}

/* ---------- Tab content ---------- */

function ActiveApplications() {
  return (
    <Row>
      <div>
        <strong>AI Data Annotator Expert – Engineering (Remote)</strong>
        <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>
          at Snorkel AI in United States (Remote)
        </div>
        <div style={{ fontSize: 13, color: '#0a66c2', marginTop: 4 }}>
          See job details
        </div>
      </div>

      <div>
        <Status checked>Submitted</Status>
        <Status checked>HireArt review</Status>
        <Status pending>Company review</Status>
      </div>

      <div>
        Snorkel AI is reviewing your application
      </div>
    </Row>
  )
}

function InactiveApplications() {
  return (
    <>
      <Row>
        <div>
          <strong>Data Annotation Specialist</strong>
          <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>
            Application closed
          </div>
        </div>
        <div>Application closed</div>
        <div>An Innovative Mobility Technology…</div>
      </Row>

      <Row>
        <div>
          <strong>Technical RCA Annotator (Telecom Logs)</strong>
          <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>
            Application closed
          </div>
        </div>
        <div>Application closed</div>
        <div>A Leader in Retrieval-Augmented…</div>
      </Row>
    </>
  )
}

/* ---------- UI helpers ---------- */

const Tab = ({ label, count, badge, active, onClick }) => (
  <div
    onClick={onClick}
    style={{
      padding: '10px 14px',
      border: '1px solid #e6e8ef',
      borderBottom: active ? '2px solid #000' : '1px solid #e6e8ef',
      fontWeight: active ? 600 : 400,
      background: active ? '#fff' : '#f7f8fa',
      cursor: 'pointer',
      userSelect: 'none',
    }}
  >
    {label} {count}
    {badge && (
      <span
        style={{
          marginLeft: 8,
          fontSize: 12,
          padding: '2px 6px',
          borderRadius: 12,
          border: '1px solid #0a66c2',
          color: '#0a66c2',
          fontWeight: 600,
        }}
      >
        {badge}
      </span>
    )}
  </div>
)

const Row = ({ children, header }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1.2fr',
      padding: '16px 0',
      borderBottom: '1px solid #e6e8ef',
      fontWeight: header ? 600 : 400,
      color: header ? '#555' : '#000',
      fontSize: 14,
    }}
  >
    {children}
  </div>
)

const Status = ({ children, checked, pending }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      marginBottom: 6,
    }}
  >
    {checked && <span style={{ color: '#0a66c2' }}>✔</span>}
    {pending && <span style={{ color: '#f5a623' }}>•••</span>}
    {children}
  </div>
)
