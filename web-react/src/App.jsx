// src/App.jsx
import { useState, useEffect } from 'react'
import Login from './pages/Login.jsx'
import Chat  from './pages/Chat.jsx'
import Products from './pages/Products.jsx'

export default function App() {
  const [token, setToken] = useState(null)
  const [user,  setUser]  = useState(null)
  const [tab,   setTab]   = useState('products')

  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser  = localStorage.getItem('user')
    if (savedToken && savedUser) {
      try {
        setToken(savedToken)
        setUser(JSON.parse(savedUser))
      } catch {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }, [])

  function handleLogin(newToken, newUser) {
    setToken(newToken)
    setUser(newUser)
  }

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  if (!token || !user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a' }}>
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <span style={{ fontSize: 22 }}>🌿</span>
          <span style={styles.brand}>EcoHome Store</span>
        </div>
        <div style={styles.navTabs}>
          <button
            onClick={() => setTab('products')}
            style={tab === 'products' ? styles.tabActive : styles.tab}
          >
            Catálogo
          </button>
          <button
            onClick={() => setTab('chat')}
            style={tab === 'chat' ? styles.tabActive : styles.tab}
          >
            Chat
          </button>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>Salir</button>
      </div>

      {tab === 'products'
        ? <Products token={token} user={user} />
        : <Chat token={token} user={user} onLogout={handleLogout} />
      }
    </div>
  )
}

const styles = {
  navbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 24px',
    background: '#1e293b',
    borderBottom: '1px solid #334155'
  },
  navLeft: { display: 'flex', alignItems: 'center', gap: 8 },
  brand: { color: '#4ade80', fontWeight: 700, fontSize: 16 },
  navTabs: { display: 'flex', gap: 8 },
  tab: {
    background: 'transparent',
    color: '#94a3b8',
    border: '1px solid #334155',
    borderRadius: 8,
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: 13
  },
  tabActive: {
    background: '#166534',
    color: '#4ade80',
    border: '1px solid #4ade80',
    borderRadius: 8,
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: 13,
    fontWeight: 700
  },
  logoutBtn: {
    background: 'transparent',
    border: '1px solid #ef4444',
    color: '#ef4444',
    borderRadius: 6,
    padding: '6px 14px',
    fontSize: 13,
    cursor: 'pointer'
  }
}