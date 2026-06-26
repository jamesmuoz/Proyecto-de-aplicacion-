-- ============================================================
-- Script: chat.sql
-- Descripción: Tabla de mensajes del chat interno EcoHome Store
-- Se agrega a la base de datos existente ecohome_db
-- ============================================================

-- Tabla de mensajes del chat
CREATE TABLE IF NOT EXISTS messages (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    username   VARCHAR(150) NOT NULL,
    text       TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índice para consultas rápidas de historial (últimos N mensajes)
CREATE INDEX IF NOT EXISTS idx_messages_created_at
    ON messages(created_at DESC);
