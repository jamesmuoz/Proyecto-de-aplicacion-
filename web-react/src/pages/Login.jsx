// src/pages/Login.jsx
import { useState } from 'react'

const API = 'http://localhost:3001'

export default function Login({ onLogin }) {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch(`${API}/auth/login`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Error al iniciar sesión')
        return
      }

      // Guardar token en localStorage
      localStorage.setItem('token', data.token)
      localStorage.setItem('user',  JSON.stringify(data.user))

      // Notificar al componente padre
      onLogin(data.token, data.user)

    } catch (err) {
      setError('No se pudo conectar al servidor. Verifica que el backend esté corriendo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Logo / Header */}
        <div style={styles.header}>
          <div style={styles.logo}>🌿</div>
          <h1 style={styles.title}>EcoHome Store</h1>
          <p style={styles.subtitle}>Chat Interno Corporativo</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Correo electrónico</label>
            <input
              type="email"
              placeholder="usuario@ecohome.co"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          {error && (
            <div style={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Ingresando...' : 'Ingresar al Chat'}
          </button>
        </form>

        <p style={styles.hint}>
          Solo usuarios registrados pueden acceder al chat corporativo.
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight:      '100vh',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    background:     'linear-gradient(135deg, #0f172a 0%, #1e3a2f 100%)',
    padding:        '20px'
  },
  card: {
    background:   '#1e293b',
    borderRadius: '16px',
    padding:      '40px',
    width:        '100%',
    maxWidth:     '420px',
    boxShadow:    '0 25px 50px rgba(0,0,0,0.5)',
    border:       '1px solid #334155'
  },
  header: {
    textAlign:    'center',
    marginBottom: '32px'
  },
  logo: {
    fontSize:     '48px',
    marginBottom: '12px'
  },
  title: {
    fontSize:     '24px',
    fontWeight:   '700',
    color:        '#4ade80',
    marginBottom: '6px'
  },
  subtitle: {
    fontSize: '14px',
    color:    '#94a3b8'
  },
  form: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '20px'
  },
  field: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '8px'
  },
  label: {
    fontSize:   '14px',
    fontWeight: '500',
    color:      '#cbd5e1'
  },
  input: {
    background:   '#0f172a',
    border:       '1px solid #334155',
    borderRadius: '8px',
    padding:      '12px 16px',
    color:        '#e2e8f0',
    fontSize:     '14px',
    transition:   'border-color 0.2s'
  },
  errorBox: {
    background:   '#450a0a',
    border:       '1px solid #dc2626',
    borderRadius: '8px',
    padding:      '12px',
    fontSize:     '13px',
    color:        '#fca5a5'
  },
  button: {
    background:   '#4ade80',
    color:        '#0f172a',
    border:       'none',
    borderRadius: '8px',
    padding:      '14px',
    fontSize:     '15px',
    fontWeight:   '700',
    transition:   'all 0.2s'
  },
  hint: {
    textAlign:  'center',
    fontSize:   '12px',
    color:      '#475569',
    marginTop:  '20px'
  }
}
