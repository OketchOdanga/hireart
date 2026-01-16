import { useState } from 'react'
import { Page } from './DashboardUI'
import ConfirmModal from '../../components/ConfirmModal'

export default function PaymentSetup() {
  const [show2FA, setShow2FA] = useState(false)

  return (
    <Page title="Payment setup">
      {/* Subtitle row with Edit button */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
          maxWidth: 900,
        }}
      >
        <p style={{ color: '#555', margin: 0 }}>
          View and edit your payment information
        </p>

        <button
          onClick={() => setShow2FA(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: 6,
            border: '1px solid #0b5c6b',
            background: '#fff',
            color: '#0b5c6b',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ✏️ Edit
        </button>
      </div>

      {/* Card */}
      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderRadius: 4,
          maxWidth: 900,
        }}
      >
        {/* Card Header */}
        <div
          style={{
            padding: '12px 16px',
            borderBottom: '4px solid #0b5c6b',
            fontWeight: 600,
          }}
        >
          Payment Method
        </div>

        {/* Card Content */}
        <div style={{ padding: 16 }}>
          {/* Payment Method */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
              Payment Method
            </label>

            <label style={{ marginRight: 16 }}>
              <input type="radio" checked readOnly /> PayPal
            </label>

            <label>
              <input type="radio" disabled /> Paper check
            </label>
          </div>

          {/* PayPal Email */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontWeight: 600, display: 'block' }}>
              PayPal Email
            </label>
            <input
              value="angawamerceline91@gmail.com"
              disabled
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* 2FA Confirm Modal */}
      <ConfirmModal
        open={show2FA}
        variant="2fa"
        confirmText="Continue"
        cancelText="Cancel"
        onCancel={() => setShow2FA(false)}
        onConfirm={() => {
          setShow2FA(false)
          // proceed to edit flow
        }}
      />
    </Page>
  )
}

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 4,
  border: '1px solid #ccc',
  background: '#f7f7f7',
  marginTop: 4,
}
