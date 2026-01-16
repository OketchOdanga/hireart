import { Page } from './DashboardUI'

export default function Assignments() {
  return (
    <Page title="Assignments">
      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderRadius: 8,
          padding: 16,
        }}
      >
        {/* Table Header */}
        <div style={headerStyle}>
          <div></div>
          <div>Role</div>
          <div>Company</div>
          <div>Start date</div>
          <div>Pay Rate</div>
          <div>Status</div>
        </div>

        {/* Row */}
        <div style={rowStyle}>
          {/* Logo */}
          <div>
            {/* <img
              src="/snorkel-logo.png"
              alt="Snorkel AI"
              style={{ width: 40, height: 40 }}
            /> */}
          </div>

          {/* Role */}
          <div>
            Data Annotator – Phaedra (Task-Based) at Snorkel AI, Inc.
          </div>

          {/* Company */}
          <div>A Pioneering AI Data Company</div>

          {/* Start date */}
          <div>February 5, 2025</div>

          {/* Pay rate (intentionally blank like screenshot) */}
          <div>—</div>

          {/* Status */}
          <div style={statusStyle}>paused</div>
        </div>
      </div>
    </Page>
  )
}

/* ---------- Styles ---------- */

const headerStyle = {
  display: 'grid',
  gridTemplateColumns: '60px 2fr 1.5fr 1fr 0.8fr 0.8fr',
  padding: '12px 8px',
  fontSize: 13,
  fontWeight: 600,
  borderBottom: '1px solid #e6e8ef',
  color: '#444',
}

const rowStyle = {
  display: 'grid',
  gridTemplateColumns: '60px 2fr 1.5fr 1fr 0.8fr 0.8fr',
  padding: '14px 8px',
  alignItems: 'center',
  fontSize: 14,
}

const statusStyle = {
  color: '#f0ae13ff',
  fontWeight: 600,
  textTransform: 'lowercase',
}
