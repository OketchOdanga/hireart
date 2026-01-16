import { Card } from './DashboardUI'

export default function DashboardHome() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {/* LEFT COLUMN */}
      <div>
        <h1 style={{ marginBottom: 16 }}>My applications</h1>

        <Card title="Applications" content="1 active application" />
        <Card title="Interviews" content="0 interviews" />
        <Card title="Offers" content="1 offer" />
      </div>

      {/* RIGHT COLUMN */}
      <div>
        <h1 style={{ marginBottom: 16 }}>My jobs</h1>

        <Card title="Time & attendance" content="—" />
        <Card title="Assignments" content="1 active assignment" />
        <Card
          title="Payments"
          content="Latest payment for Dec 29, 2025 – Jan 4, 2026"
        />
        <Card title="Personal info" content="—" />
        <Card title="Payment setup" content="—" />
      </div>
    </div>
  )
}
