// PersonalInfo.jsx
import { Page } from './DashboardUI'

const styles = {
  panel: {
    background: '#fff',
    border: '1px solid #e6e8ef',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 18,
    maxWidth: 760,
  },
  panelTopLine: {
    height: 4,
    background: '#0b6b75', // teal line like screenshot
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderBottom: '1px solid #eef0f5',
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: '#222',
  },
  panelHeaderRight: {
    fontSize: 13,
    color: '#333',
  },
  form: {
    padding: '14px 16px 16px',
  },
  label: {
    fontSize: 12,
    color: '#8a8f98',
    fontWeight: 600,
    marginBottom: 6,
  },
  input: {
    width: '100%',
    height: 40,
    borderRadius: 4,
    border: '1px solid #c9cdd6',
    padding: '0 12px',
    fontSize: 16,
    background: '#f7f7f8',
    color: '#666',
    outline: 'none',
  },
  row2: {
    display: 'grid',
    gridTemplateColumns: '1fr 120px',
    gap: 12,
  },
  row3: {
    display: 'grid',
    gridTemplateColumns: '1fr 90px 110px',
    gap: 12,
  },
  spacer: { height: 14 },
  radioRow: {
    display: 'flex',
    gap: 18,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  radioItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: '#333',
  },
  smallNoteLink: {
    fontSize: 14,
    color: '#111',
    textDecoration: 'none',
    fontWeight: 600,
  },
  editLink: {
    fontSize: 14,
    color: '#111',
    textDecoration: 'none',
    fontWeight: 600,
  },
}

function Field({ label, value, disabled = true, style }) {
  return (
    <div style={style}>
      <div style={styles.label}>{label}</div>
      <input style={styles.input} value={value} disabled={disabled} readOnly />
    </div>
  )
}

export default function PersonalInfo() {
  return (
    <Page title="Personal information">
      <div style={{ paddingTop: 6 }}>
        {/* Basic Info */}
        <div style={styles.panel}>
          <div style={styles.panelTopLine} />
          <div style={styles.panelHeader}>
            <div style={styles.panelTitle}>Basic Info</div>
            <div style={styles.panelHeaderRight}>To edit this information, contact us</div>
          </div>

          <div style={styles.form}>
            <Field label="Preferred First Name" value="Merceline" />
            <div style={styles.spacer} />
            <Field label="Legal First Name" value="Merceline" />
            <div style={styles.spacer} />
            <Field label="Legal Last Name" value="Angawa" />

            <div style={styles.spacer} />

            <div>
              <div style={styles.label}>Legal gender</div>
              <div style={styles.radioRow}>
                <label style={styles.radioItem}>
                  <input type="radio" checked={false} readOnly /> Male
                </label>
                <label style={styles.radioItem}>
                  <input type="radio" checked readOnly /> Female
                </label>
                <label style={styles.radioItem}>
                  <input type="radio" checked={false} readOnly /> Non-binary / X
                </label>
                <label style={styles.radioItem}>
                  <input type="radio" checked={false} readOnly /> Unspecified
                </label>
              </div>
            </div>

            <div style={styles.spacer} />

            <div style={{ maxWidth: 220 }}>
              <div style={styles.label}>Date of birth</div>
              <div style={{ position: 'relative' }}>
                <input style={styles.input} value="27/07/1984" disabled readOnly />
                <span
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#777',
                    fontSize: 16,
                  }}
                >
                  📅
                </span>
              </div>
            </div>

            <div style={styles.spacer} />

            <div>
              <div style={styles.label}>Tax ID number</div>
              <div style={styles.radioRow}>
                <label style={styles.radioItem}>
                  <input type="radio" checked readOnly /> Social Security Number (SSN)
                </label>
                <label style={styles.radioItem}>
                  <input type="radio" checked={false} readOnly /> Employer Identification Number
                </label>
              </div>
              <div style={{ marginTop: 10, maxWidth: 420 }}>
                <input style={styles.input} value="***-**-2666" disabled readOnly />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div style={styles.panel}>
          <div style={styles.panelTopLine} />
          <div style={styles.panelHeader}>
            <div style={styles.panelTitle}>Contact Info</div>
            <a href="#" style={styles.editLink} onClick={(e) => e.preventDefault()}>
              edit
            </a>
          </div>

          <div style={styles.form}>
            <div style={styles.label}>Address</div>

            <div style={styles.row2}>
              <input style={styles.input} value="1800 links blvd" disabled readOnly />
              <input style={styles.input} value="3706" disabled readOnly />
            </div>

            <div style={{ height: 10 }} />

            <div style={styles.row3}>
              <input style={styles.input} value="Tuscaloosa" disabled readOnly />
              <input style={styles.input} value="AL" disabled readOnly />
              <input style={styles.input} value="35405" disabled readOnly />
            </div>

            <div style={styles.spacer} />

            <div>
              <div style={styles.label}>Phone number</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', maxWidth: 520 }}>
                <div style={{ fontSize: 18, lineHeight: 1 }}>🇺🇸</div>
                <input style={styles.input} value="+1 216 699 1999" disabled readOnly />
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div style={styles.panel}>
          <div style={styles.panelTopLine} />
          <div style={styles.panelHeader}>
            <div style={styles.panelTitle}>Emergency Contacts</div>
            <a href="#" style={styles.editLink} onClick={(e) => e.preventDefault()}>
              edit
            </a>
          </div>

          <div style={styles.form}>
            <div style={{ fontWeight: 700, marginBottom: 10, color: '#222' }}>
              Primary contact
            </div>

            <Field label="Name" value="" />
            <div style={styles.spacer} />
            <Field label="Relationship" value="" />
            <div style={styles.spacer} />
            <Field label="Phone number" value="" />
            <div style={styles.spacer} />
            <Field label="Alternative phone number" value="" />

            <div style={{ height: 18 }} />

            <div style={{ fontWeight: 700, marginBottom: 10, color: '#222' }}>
              Secondary contact
            </div>

            <Field label="Name" value="" />
            <div style={styles.spacer} />
            <Field label="Relationship" value="" />
            <div style={styles.spacer} />
            <Field label="Phone number" value="" />
            <div style={styles.spacer} />
            <Field label="Alternative phone number" value="" />
          </div>
        </div>
      </div>
    </Page>
  )
}
