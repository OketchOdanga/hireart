import { Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import DashboardSidebar from '../components/DashboardSidebar'
import ConfirmModal from '../components/ConfirmModal'

export default function DashboardLayout() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const menuRef = useRef(null)

  const email = localStorage.getItem('userEmail') || 'angawamerceline91@gmail.com'

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const handleLogoutConfirm = () => {
    localStorage.removeItem('auth')
    localStorage.removeItem('userEmail')
    setConfirmOpen(false)
    setMenuOpen(false)
    navigate('/logged-out', { replace: true })
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header
        style={{
          height: 56,
          background: '#fff',
          borderBottom: '1px solid #e6e8ef',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          fontWeight: 700,
        }}
      >
        <div>HireArt</div>

        {/* User menu */}
        <div ref={menuRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen(v => !v)}
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              color: '#083b44',
            }}
          >
            {email} ▾
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 40,
                width: 220,
                background: '#fff',
                border: '1px solid #e6e8ef',
                borderRadius: 8,
                boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                overflow: 'hidden',
                zIndex: 1000,
              }}
            >
              <div style={menuItem}>Account settings</div>
              <div style={{ height: 1, background: '#e6e8ef' }} />
              <div
                style={menuItem}
                onClick={() => setConfirmOpen(true)}
              >
                Log out
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Body */}
      <div style={{ display: 'flex', flex: 1 }}>
        <DashboardSidebar />
        <main style={{ flex: 1, padding: 24, background: '#f7f8fa' }}>
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: '#3a3a3a',
          color: '#fff',
          padding: '16px 24px',
          fontSize: 13,
          textAlign: 'center',
        }}
      >
        HireArt © 2026. All rights reserved.
      </footer>

      {/* Logout confirmation modal */}
      <ConfirmModal
        open={confirmOpen}
        title="Log out"
        message="Are you sure you want to log out?"
        confirmText="Log out"
        cancelText="Cancel"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleLogoutConfirm}
      />
    </div>
  )
}

const menuItem = {
  padding: '14px 16px',
  fontWeight: 600,
  cursor: 'pointer',
}
