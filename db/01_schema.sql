-- ============================================================
-- EcoHome Store – Script de base de datos completo
-- Base de datos: ecohome_db
-- Puerto: 5433
-- ============================================================

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(150) NOT NULL,
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role          VARCHAR(20) DEFAULT 'cliente',
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos con trazabilidad
CREATE TABLE IF NOT EXISTS products (
    id           SERIAL PRIMARY KEY,
    name         VARCHAR(255) NOT NULL,
    price        NUMERIC(10,2) NOT NULL CHECK (price > 0),
    description  TEXT,
    in_stock     BOOLEAN DEFAULT TRUE,
    created_by   INTEGER REFERENCES users(id) ON DELETE SET NULL,
    creator_name VARCHAR(150),
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de mensajes del chat
CREATE TABLE IF NOT EXISTS messages (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    username   VARCHAR(150) NOT NULL,
    text       TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices para rendimiento
CREATE INDEX IF NOT EXISTS idx_products_created_by ON products(created_by);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);

-- Vista de estadísticas por usuario
CREATE OR REPLACE VIEW user_product_stats AS
SELECT
    u.id,
    u.name,
    u.email,
    u.role,
    COUNT(p.id) AS product_count
FROM users u
LEFT JOIN products p ON p.created_by = u.id
GROUP BY u.id, u.name, u.email, u.role;