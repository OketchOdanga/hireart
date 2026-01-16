import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import SignIn from './pages/SignIn'

import DashboardLayout from './layouts/DashboardLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import LoggedOut from './pages/LoggedOut'

import {
  Applications,
  Interviews,
  Offers,
  TimeAttendance,
  Assignments,
  Paystubs,
  PersonalInfo,
  PaymentSetup,
  Documents,
  ContactUs
} from './pages/dashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/logged-out" element={<LoggedOut />} />


      <Route path="/dashboard" element={<DashboardLayout />}>
        {/* DEFAULT DASHBOARD PAGE */}
        <Route index element={<DashboardHome />} />

        <Route path="applications" element={<Applications />} />
        <Route path="interviews" element={<Interviews />} />
        <Route path="offers" element={<Offers />} />
        <Route path="time-attendance" element={<TimeAttendance />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="paystubs" element={<Paystubs />} />
        <Route path="personal-info" element={<PersonalInfo />} />
        <Route path="payment-setup" element={<PaymentSetup />} />
        <Route path="documents" element={<Documents />} />
        <Route path="contact-us" element={<ContactUs />} />
      </Route>
    </Routes>
  )
}
