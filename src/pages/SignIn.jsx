import { useState } from 'react'
import AuthLayout from '../layouts/AuthLayout'
import { useNavigate } from 'react-router-dom'



export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()


  const isValid =
    email.includes('@') &&
    password.length >= 6

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid || loading) return

    setError('')
    setLoading(true)

    // Simulated API call
    setTimeout(() => {
      if (email === 'angawamerceline91@gmail.com' && password === '@password123') {
        navigate('/dashboard')
      } else {
        setError('Invalid email or password.')
      }

      setLoading(false)
    }, 1200)
  }

  return (
    <AuthLayout>
      <div
        style={{
          width: 420,
          background: '#fff',
          borderRadius: 6,
          padding: 32,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          textAlign: 'center',
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: '#f0f0f0',
            margin: '0 auto 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
          }}
        >
          🦒
        </div>

        <h2 style={{ marginBottom: 16 }}>Welcome to HireArt.</h2>

        {/* Signed out alert */}
        <div
          style={{
            background: '#fdecea',
            color: '#611a15',
            border: '1px solid #f5c6cb',
            padding: '12px 16px',
            borderRadius: 4,
            marginBottom: 16,
            textAlign: 'left',
            fontSize: 14,
          }}
        >
          ⚠️ Signed out successfully.
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            style={inputStyle}
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />

          {/* Remember me */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 16,
              fontSize: 14,
              color: '#555',
            }}
          >
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
            />
            <label htmlFor="remember" style={{ marginLeft: 8 }}>
              Remember me
            </label>
          </div>

          {/* Error message */}
          {error && (
            <div
              style={{
                background: '#fdecea',
                color: '#611a15',
                border: '1px solid #f5c6cb',
                padding: '10px 12px',
                borderRadius: 4,
                marginBottom: 12,
                fontSize: 14,
                textAlign: 'left',
              }}
            >
              {error}
            </div>
          )}

          {/* Sign in button */}
          <button
            type="submit"
            disabled={!isValid || loading}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 4,
              border: 'none',
              background: isValid && !loading ? '#083b44' : '#9fbcc3',
              color: '#fff',
              fontWeight: 600,
              cursor: isValid && !loading ? 'pointer' : 'not-allowed',
              transition: 'background 0.2s ease',
            }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {/* Forgot password */}
        <div style={{ marginTop: 16 }}>
          <a
            href="#"
            style={{ fontSize: 14, color: '#777' }}
          >
            Forgot your password?
          </a>
        </div>
      </div>
    </AuthLayout>
  )
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: 4,
  border: '1px solid #ccc',
  marginBottom: 12,
  fontSize: 14,
}
