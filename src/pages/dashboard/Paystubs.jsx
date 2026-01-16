import { Page } from './DashboardUI'
import paystubsData from './paystubs.json'

export default function Paystubs() {
  const paystubs = paystubsData.paystubs

  return (
    <Page title="Paystubs">
      <p style={{ maxWidth: 800, marginBottom: 24 }}>
        Paystubs will be available each week by Thursday afternoon following the
        end of the work week. Direct deposits or digital payments will show up in
        your account by Friday afternoon. If you are not signed up for either,
        paper checks will be mailed out by Friday.
      </p>

      <div
        style={{
          background: '#fff',
          border: '1px solid #e6e8ef',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1.2fr 1fr 0.6fr 0.8fr 0.8fr',
            padding: '12px 16px',
            fontWeight: 600,
            borderBottom: '2px solid #000',
            fontSize: 14,
          }}
        >
          <div>Job</div>
          <div>Pay Period</div>
          <div>Pay Date</div>
          <div>PDF</div>
          <div>Net pay</div>
          <div>Status</div>
        </div>

        {/* Rows */}
        {paystubs.map((row, i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1.2fr 1fr 0.6fr 0.8fr 0.8fr',
              padding: '14px 16px',
              borderBottom: '1px solid #eee',
              fontSize: 14,
            }}
          >
            <div>{row.job}</div>
            <div>{row.payPeriod}</div>
            <div>{row.payDate}</div>

            {/* PDF icon */}
            <div style={{ cursor: 'pointer' }}>⬇</div>

            {/* Net pay */}
            <div>
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: row.currency,
              }).format(row.netPay)}
            </div>

            {/* Status */}
            <div>{row.status}</div>
          </div>
        ))}
      </div>
    </Page>
  )
}
