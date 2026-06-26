// src/pages/Chat.jsx
import { useState, useEffect, useRef } from 'react'
import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:3001'

export default function Chat({ token, user, onLogout }) {
  const [messages,   setMessages]   = useState([])
  const [text,       setText]       = useState('')
  const [connected,  setConnected]  = useState(false)
  const [notices,    setNotices]    = useState([]) // conexiones/desconexiones
  const socketRef  = useRef(null)
  const bottomRef  = useRef(null)

  // ── Conexión a Socket.IO al montar el componente ──────────────
  useEffect(() => {
    // Crear conexión enviando el token en el handshake
    const socket = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: { token }          // Token JWT para autenticación
    })

    socketRef.current = socket

    // Conexión exitosa
    socket.on('connect', () => {
      setConnected(true)
      console.log('✅ Conectado al chat. Socket ID:', socket.id)
    })

    // Error de conexión (JWT inválido, etc.)
    socket.on('connect_error', (err) => {
      console.error('❌ Error de conexión:', err.message)
      setConnected(false)
    })

    // Recibir historial de los últimos 10 mensajes
    socket.on('messages', (history) => {
      console.log(`📜 Historial recibido: ${history.length} mensajes`)
      setMessages(history)
    })

    // Recibir nuevo mensaje en tiempo real
    socket.on('new-message', (msg) => {
      setMessages(prev => [...prev, msg])
    })

    // Notificación de usuario conectado
    socket.on('user-connected', (data) => {
      addNotice(`🟢 ${data.message}`)
    })

    // Notificación de usuario desconectado
    socket.on('user-disconnected', (data) => {
      addNotice(`🔴 ${data.message}`)
    })

    // Error al enviar mensaje
    socket.on('error-message', (data) => {
      addNotice(`⚠️ ${data.error}`)
    })

    // Desconexión
    socket.on('disconnect', () => {
      setConnected(false)
      console.log('❌ Desconectado del chat')
    })

    // Limpiar al desmontar
    return () => {
      socket.disconnect()
    }
  }, [token])

  // ── Scroll automático al último mensaje ───────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, notices])

  // ── Agregar notificación de sistema ──────────────────────────
  function addNotice(msg) {
    setNotices(prev => [...prev, { id: Date.now(), text: msg }])
    // Eliminar después de 4 segundos
    setTimeout(() => {
      setNotices(prev => prev.filter(n => n.text !== msg))
    }, 4000)
  }

  // ── Enviar mensaje ────────────────────────────────────────────
  function sendMessage(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || !socketRef.current) return

    socketRef.current.emit('new-message', { text: trimmed })
    setText('')
  }

  // ── Logout ────────────────────────────────────────────────────
  function handleLogout() {
    socketRef.current?.disconnect()
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    onLogout()
  }

  // ── Formatear hora ────────────────────────────────────────────
  function formatTime(dateStr) {
    return new Date(dateStr).toLocaleTimeString('es-CO', {
      hour:   '2-digit',
      minute: '2-digit'
    })
  }

  // ── Determinar si el mensaje es del usuario actual ────────────
  function isOwnMessage(msg) {
    return msg.user_id === user.id || msg.username === user.name
  }

  return (
    <div style={styles.container}>

      {/* ── Header ─────────────────────────────────────────── */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.logo}>🌿</span>
          <div>
            <h2 style={styles.chatTitle}>EcoHome Store</h2>
            <p style={styles.chatSubtitle}>Chat Interno Corporativo</p>
          </div>
        </div>
        <div style={styles.headerRight}>
          <div style={{
            ...styles.statusDot,
            background: connected ? '#4ade80' : '#ef4444'
          }} />
          <span style={styles.statusText}>
            {connected ? 'Conectado' : 'Desconectado'}
          </span>
          <span style={styles.userName}>👤 {user.name}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Salir
          </button>
        </div>
      </div>

      {/* ── Área de mensajes ───────────────────────────────── */}
      <div style={styles.messagesArea}>

        {/* Mensaje de bienvenida cuando no hay mensajes */}
        {messages.length === 0 && connected && (
          <div style={styles.emptyState}>
            <p style={{ fontSize: '32px' }}>💬</p>
            <p>Sé el primero en escribir un mensaje</p>
          </div>
        )}

        {/* Lista de mensajes */}
        {messages.map((msg) => {
          const own = isOwnMessage(msg)
          return (
            <div
              key={msg.id}
              style={{
                ...styles.messageRow,
                justifyContent: own ? 'flex-end' : 'flex-start'
              }}
            >
              <div style={{
                ...styles.messageBubble,
                background:   own ? '#166534' : '#1e293b',
                borderColor:  own ? '#4ade80' : '#334155',
                borderRadius: own
                  ? '16px 16px 4px 16px'
                  : '16px 16px 16px 4px'
              }}>
                {/* Nombre del remitente (solo en mensajes de otros) */}
                {!own && (
                  <p style={styles.senderName}>{msg.username}</p>
                )}
                <p style={styles.messageText}>{msg.text}</p>
                <p style={styles.messageTime}>{formatTime(msg.created_at)}</p>
              </div>
            </div>
          )
        })}

        {/* Notificaciones de sistema */}
        {notices.map(n => (
          <div key={n.id} style={styles.notice}>{n.text}</div>
        ))}

        {/* Ancla para scroll automático */}
        <div ref={bottomRef} />
      </div>

      {/* ── Formulario de envío ────────────────────────────── */}
      <form onSubmit={sendMessage} style={styles.inputArea}>
        <input
          type="text"
          placeholder={connected ? 'Escribe un mensaje...' : 'Conectando...'}
          value={text}
          onChange={e => setText(e.target.value)}
          disabled={!connected}
          style={{
            ...styles.input,
            opacity: connected ? 1 : 0.5
          }}
          maxLength={500}
        />
        <button
          type="submit"
          disabled={!connected || !text.trim()}
          style={{
            ...styles.sendBtn,
            opacity: (!connected || !text.trim()) ? 0.5 : 1
          }}
        >
          Enviar ➤
        </button>
      </form>
    </div>
  )
}

const styles = {
  container: {
    display:       'flex',
    flexDirection: 'column',
    height:        '100vh',
    maxWidth:      '900px',
    margin:        '0 auto',
    background:    '#0f172a'
  },
  header: {
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'space-between',
    padding:         '16px 24px',
    background:      '#1e293b',
    borderBottom:    '1px solid #334155',
    flexShrink:      0
  },
  headerLeft: {
    display:    'flex',
    alignItems: 'center',
    gap:        '12px'
  },
  logo: {
    fontSize: '28px'
  },
  chatTitle: {
    fontSize:   '18px',
    fontWeight: '700',
    color:      '#4ade80'
  },
  chatSubtitle: {
    fontSize: '12px',
    color:    '#64748b'
  },
  headerRight: {
    display:    'flex',
    alignItems: 'center',
    gap:        '12px'
  },
  statusDot: {
    width:        '10px',
    height:       '10px',
    borderRadius: '50%'
  },
  statusText: {
    fontSize: '13px',
    color:    '#94a3b8'
  },
  userName: {
    fontSize:     '13px',
    color:        '#cbd5e1',
    background:   '#0f172a',
    padding:      '4px 12px',
    borderRadius: '20px',
    border:       '1px solid #334155'
  },
  logoutBtn: {
    background:   'transparent',
    border:       '1px solid #ef4444',
    color:        '#ef4444',
    borderRadius: '6px',
    padding:      '6px 14px',
    fontSize:     '13px'
  },
  messagesArea: {
    flex:        1,
    overflowY:   'auto',
    padding:     '20px 24px',
    display:     'flex',
    flexDirection: 'column',
    gap:         '8px'
  },
  emptyState: {
    flex:           1,
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    gap:            '12px',
    color:          '#475569',
    fontSize:       '15px',
    paddingTop:     '60px'
  },
  messageRow: {
    display: 'flex',
    width:   '100%'
  },
  messageBubble: {
    maxWidth:   '70%',
    padding:    '10px 14px',
    border:     '1px solid',
    boxShadow:  '0 2px 8px rgba(0,0,0,0.2)'
  },
  senderName: {
    fontSize:     '12px',
    fontWeight:   '600',
    color:        '#4ade80',
    marginBottom: '4px'
  },
  messageText: {
    fontSize:   '14px',
    color:      '#e2e8f0',
    lineHeight: '1.5',
    wordBreak:  'break-word'
  },
  messageTime: {
    fontSize:  '11px',
    color:     '#64748b',
    marginTop: '6px',
    textAlign: 'right'
  },
  notice: {
    textAlign:  'center',
    fontSize:   '12px',
    color:      '#64748b',
    padding:    '4px 0',
    fontStyle:  'italic'
  },
  inputArea: {
    display:      'flex',
    gap:          '12px',
    padding:      '16px 24px',
    background:   '#1e293b',
    borderTop:    '1px solid #334155',
    flexShrink:   0
  },
  input: {
    flex:         1,
    background:   '#0f172a',
    border:       '1px solid #334155',
    borderRadius: '8px',
    padding:      '12px 16px',
    color:        '#e2e8f0',
    fontSize:     '14px'
  },
  sendBtn: {
    background:   '#4ade80',
    color:        '#0f172a',
    border:       'none',
    borderRadius: '8px',
    padding:      '12px 20px',
    fontWeight:   '700',
    fontSize:     '14px',
    whiteSpace:   'nowrap'
  }
}
