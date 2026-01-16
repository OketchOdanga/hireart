import { NavLink } from 'react-router-dom'

export default function DashboardSidebar() {
  const item = (label, to) => (
    <NavLink
      to={to}
      end={to === '/dashboard'}
      style={({ isActive }) => ({
        padding: '10px 16px',
        borderRadius: 20,
        marginBottom: 4,
        display: 'block',
        textDecoration: 'none',
        color: '#000',
        background: isActive ? '#eef4ff' : 'transparent',
        fontWeight: isActive ? 600 : 400,
      })}
    >
      {label}
    </NavLink>
  )

  const section = (title) => (
    <div
      style={{
        marginTop: 16,
        marginBottom: 6,
        fontSize: 13,
        fontWeight: 600,
        color: '#555',
      }}
    >
      {title}
    </div>
  )

  return (
    <aside
      style={{
        width: 260,
        background: '#fff',
        borderRight: '1px solid #e6e8ef',
        padding: 16,
        fontSize: 14,
      }}
    >
      {item('Home', '/dashboard')}

      {section('My applications')}
      {item('Applications', '/dashboard/applications')}
      {item('Interviews', '/dashboard/interviews')}
      {item('Offers', '/dashboard/offers')}

      {section('My jobs')}
      {item('Time & attendance', '/dashboard/time-attendance')}
      {item('Paystubs', '/dashboard/paystubs')}
      {item('Assignments', '/dashboard/assignments')}

      {item('Personal information', '/dashboard/personal-info')}
      {item('Payment setup', '/dashboard/payment-setup')}
      {item('Documents', '/dashboard/documents')}
 
      {section('Get Help')}
      <NavLink
        to="/dashboard/contact-us"
        style={({ isActive }) => ({
        padding: '10px 16px',
        borderRadius: 20,
        display: 'block',
        textDecoration: 'none',
        color: '#000',
        background: isActive ? '#eef4ff' : 'transparent',
        fontWeight: isActive ? 600 : 400,
      })}
>
  Contact Us
</NavLink>
    </aside>
  )
}
