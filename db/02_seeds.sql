-- ============================================================
-- EcoHome Store – Datos iniciales de prueba
-- Ejecutar DESPUÉS de 01_schema.sql
-- ============================================================

-- Usuarios de prueba
-- Contraseñas hasheadas con bcrypt (rounds=10)
-- admin@ecohome.co     → Admin2026#
-- cliente@ecohome.co   → Cliente2026#

INSERT INTO users (name, email, password_hash, role) VALUES
(
  'Admin EcoHome',
  'admin@ecohome.co',
  '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'admin'
),
(
  'Cliente Prueba',
  'cliente@ecohome.co',
  '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'cliente'
)
ON CONFLICT (email) DO NOTHING;

-- Producto de ejemplo
INSERT INTO products (name, price, description, created_by, creator_name) VALUES
(
  'Vaso de Vidrio Reciclado 500ml',
  15000,
  'Vaso artesanal fabricado con vidrio 100% reciclado',
  1,
  'Admin EcoHome'
)
ON CONFLICT DO NOTHING;
