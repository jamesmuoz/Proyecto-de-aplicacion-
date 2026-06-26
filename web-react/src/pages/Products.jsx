// src/pages/Products.jsx
import { useState, useEffect } from 'react'

const API = 'http://localhost:3000'

export default function Products({ token, user }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statsDisplay, setStatsDisplay] = useState('')
  const [statsCount, setStatsCount] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [creating, setCreating] = useState(false)

  async function loadAll() {
    setLoading(true)
    setError('')
    try {
      const [prodRes, statsRes] = await Promise.all([
        fetch(`${API}/products`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch(`${API}/users/me/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ])
      if (!prodRes.ok || !statsRes.ok) throw new Error('Error al cargar datos')
      const prodData = await prodRes.json()
      const statsData = await statsRes.json()
      setProducts(prodData)
      setStatsDisplay(statsData.stats.display)
      setStatsCount(statsData.stats.product_count)
    } catch (err) {
      setError('No se pudieron cargar los productos.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  async function handleCreate(e) {
    e.preventDefault()
    setCreating(true)
    try {
      const res = await fetch(`${API}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name,
          price: parseFloat(price),
          description: description || undefined
        })
      })
      const data = await res.json()
      if (!res.ok) { alert(data.error || 'Error'); return }
      setName(''); setPrice(''); setDescription(''); setShowForm(false)
      await loadAll()
    } catch { alert('Error al crear producto') }
    finally { setCreating(false) }
  }

  async function handleDelete(id) {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return
    try {
      const res = await fetch(`${API}/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      if (!res.ok) {
        const data = await res.json()
        alert(data.error || 'Error al eliminar')
        return
      }
      await loadAll()
    } catch { alert('Error al eliminar producto') }
  }

  if (loading) return <div style={styles.center}>Cargando productos...</div>
  if (error) return <div style={{ ...styles.center, color: '#fca5a5' }}>{error}</div>

  return (
    <div style={styles.container}>
      <div style={styles.statsHeader}>
        <div style={styles.statsLeft}>
          <span style={{ fontSize: 20 }}>👤</span>
          <span style={styles.statsName}>{statsDisplay}</span>
        </div>
        <div style={styles.statsBadge}>{statsCount} productos creados</div>
      </div>

      {user.role === 'admin' && (
        <button onClick={() => setShowForm(!showForm)} style={styles.toggleBtn}>
          {showForm ? '✕ Cancelar' : '+ Nuevo producto'}
        </button>
      )}

      {showForm && (
        <form onSubmit={handleCreate} style={styles.form}>
          <input type="text" placeholder="Nombre" value={name}
            onChange={e => setName(e.target.value)} required style={styles.input} />
          <input type="number" placeholder="Precio" value={price}
            onChange={e => setPrice(e.target.value)} required min="0" style={styles.input} />
          <input type="text" placeholder="Descripción (opcional)" value={description}
            onChange={e => setDescription(e.target.value)} style={styles.input} />
          <button type="submit" disabled={creating} style={styles.submitBtn}>
            {creating ? 'Creando...' : 'Crear producto'}
          </button>
        </form>
      )}

      <div style={styles.list}>
        {products.map(p => (
          <div key={p.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardName}>{p.name}</span>
              <span style={styles.cardPrice}>${Number(p.price).toLocaleString('es-CO')}</span>
            </div>
            {p.description && <p style={styles.cardDesc}>{p.description}</p>}
            <div style={styles.cardFooter}>
              <p style={styles.cardCreator}>
                Creado por: {p.creator_name || '(sin registrar)'}
              </p>
              {user.role === 'admin' && (
                <button
                  onClick={() => handleDelete(p.id)}
                  style={styles.deleteBtn}
                >
                  🗑️ Eliminar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: { maxWidth: 700, margin: '0 auto', padding: 20 },
  center: { textAlign: 'center', padding: 40, color: '#94a3b8' },
  statsHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: '#1e293b', padding: '14px 20px', borderRadius: 10,
    marginBottom: 16, border: '1px solid #334155'
  },
  statsLeft: { display: 'flex', alignItems: 'center', gap: 10 },
  statsName: { color: '#fff', fontWeight: 700, fontSize: 16 },
  statsBadge: { background: '#166534', color: '#4ade80', padding: '4px 12px', borderRadius: 20, fontSize: 12 },
  toggleBtn: {
    background: '#4ade80', color: '#0f172a', border: 'none',
    borderRadius: 8, padding: '10px 18px', fontWeight: 700, marginBottom: 16, cursor: 'pointer'
  },
  form: {
    display: 'flex', flexDirection: 'column', gap: 10,
    background: '#1e293b', padding: 16, borderRadius: 10,
    marginBottom: 16, border: '1px solid #334155'
  },
  input: {
    background: '#0f172a', border: '1px solid #334155',
    borderRadius: 8, padding: '10px 14px', color: '#e2e8f0', fontSize: 14
  },
  submitBtn: {
    background: '#4ade80', color: '#0f172a', border: 'none',
    borderRadius: 8, padding: '10px 14px', fontWeight: 700, cursor: 'pointer'
  },
  list: { display: 'flex', flexDirection: 'column', gap: 10 },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 4 },
  cardName: { color: '#fff', fontWeight: 600 },
  cardPrice: { color: '#4ade80', fontWeight: 700 },
  cardDesc: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  cardCreator: { color: '#64748b', fontSize: 12, margin: 0 },
  deleteBtn: {
    background: '#450a0a', color: '#fca5a5', border: '1px solid #dc2626',
    borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer'
  }
}