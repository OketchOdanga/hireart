// src/pages/dashboard/Documents.jsx
import { useState } from 'react'
import { Page } from './DashboardUI'
import ConfirmModal from '../../components/ConfirmModal'

export default function Documents() {
  const [open, setOpen] = useState(false)
  const [selectedDocs, setSelectedDocs] = useState([])

  const documents = [
    'Snorkel AI - Non-Disclosure Agreement',
    'OFAC/Consolidated Screening List',
    'Consent to Personal Disclosure',
    'Independent Contractor Agreement',
  ]

  const toggleDoc = (doc) => {
    setSelectedDocs((prev) =>
      prev.includes(doc)
        ? prev.filter((d) => d !== doc)
        : [...prev, doc]
    )
  }

  return (
    <Page title="Documents">
      {/* Full-width table container */}
      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderRadius: 6,
          width: '100%',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '40px 3fr 1fr',
            padding: '14px 20px',
            fontWeight: 700,
            borderBottom: '3px solid #000',
            alignItems: 'center',
          }}
        >
          <div />
          <div>Document</div>
          <div>Status</div>
        </div>

        {/* Rows */}
        {documents.map((doc) => (
          <div
            key={doc}
            style={{
              display: 'grid',
              gridTemplateColumns: '40px 3fr 1fr',
              padding: '16px 20px',
              borderBottom: '1px solid #eee',
              alignItems: 'center',
            }}
          >
            <input
              type="checkbox"
              checked={selectedDocs.includes(doc)}
              onChange={() => toggleDoc(doc)}
            />

            <div>{doc}</div>
            <div>Done</div>
          </div>
        ))}
      </div>

      {/* Two-factor authentication modal */}
      <ConfirmModal
        open={open}
        title="Two factor authentication required"
        message={
          <div>
            <p style={{ marginBottom: 12 }}>
              For your security, we need to confirm your identity before
              downloading the selected documents.
            </p>

            <label style={{ display: 'block', marginBottom: 8 }}>
              <input type="radio" checked readOnly /> Send me a text (SMS)
            </label>

            <label style={{ display: 'block' }}>
              <input type="radio" disabled /> Call me
            </label>
          </div>
        }
        confirmText="Continue"
        cancelText="Cancel"
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setOpen(false)
          console.log('Downloading:', selectedDocs)
        }}
      />
    </Page>
  )
}
