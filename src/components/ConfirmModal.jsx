import { useEffect } from 'react'

export default function ConfirmModal({
  open,

  /* existing props (DO NOT REMOVE) */
  title = 'Confirm',
  message = 'Are you sure?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,

  /* NEW (optional) */
  variant, // '2fa'
}) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel?.()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onCancel])

  if (!open) return null

  const is2FA = variant === '2fa'

  return (
    <div
      onClick={onCancel}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: is2FA ? 520 : 420,
          background: '#fff',
          borderRadius: 8,
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ padding: 18, borderBottom: '1px solid #e6e8ef' }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>
            {is2FA ? 'Two factor authentication required' : title}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 18, color: '#333', fontSize: 14 }}>
          {is2FA ? (
            <>
              <p style={{ marginTop: 0 }}>
                For your security, we need to confirm your identity before
                editing this information.
              </p>

              <div style={{ marginTop: 16 }}>
                <label style={{ display: 'block', marginBottom: 10 }}>
                  <input type="radio" name="2fa" defaultChecked /> Send me a text
                  (SMS)
                </label>

                <label style={{ display: 'block' }}>
                  <input type="radio" name="2fa" /> Call me
                </label>
              </div>
            </>
          ) : (
            message
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: 18,
            borderTop: '1px solid #e6e8ef',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 10,
          }}
        >
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '10px 14px',
              borderRadius: 6,
              border: '1px solid #cfd6e4',
              background: '#fff',
              fontWeight: 600,
            }}
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            style={{
              padding: '10px 14px',
              borderRadius: 6,
              border: 'none',
              background: '#083b44',
              color: '#fff',
              fontWeight: 700,
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
