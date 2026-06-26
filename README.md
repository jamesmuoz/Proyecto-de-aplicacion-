# 🌿 EcoHome Store – Proyecto de Aplicación Final

Ecosistema multiplataforma de e-commerce para productos ecológicos.
Desarrollado como proyecto final de la materia 
 Optimización y Desarrollo Avanzado de Aplicaciones Multiplataforma 
 – Asturias Corporación Universitaria.

---

## 📁 Estructura del Repositorio
ecohome-store/

├── backend/          → API REST (Express.js + PostgreSQL + JWT)

├── chat-backend/     → Chat en tiempo real (Socket.IO + PostgreSQL)

├── web-react/        → Frontend web (React + Vite)

├── mobile-flutter/   → App móvil (Flutter + Dart)

└── db/               → Scripts SQL de base de datos

---

## ⚙️ Requisitos Previos

- Node.js v18 o superior
- PostgreSQL 16 (puerto 5433)
- Flutter 3.44.2
- Android Studio (para compilar la app móvil)

---

## 🗄️ Configuración de la Base de Datos

1. Crear la base de datos en PostgreSQL:
```sql
CREATE DATABASE ecohome_db;
```

2. Ejecutar los scripts en orden:
```bash
psql -U postgres -p 5433 -d ecohome_db -f db/01_schema.sql
psql -U postgres -p 5433 -d ecohome_db -f db/02_seeds.sql
```

---

## 🚀 Instalación y Ejecución

### Backend (Puerto 3000)
```bash
cd backend
cp .env.example .env
# Editar .env con tus credenciales
npm install
node src/app.js
```

### Chat Backend (Puerto 3001)
```bash
cd chat-backend
cp .env.example .env
# Editar .env con tus credenciales
npm install
node src/app.js
```

### Frontend React (Puerto 5173)
```bash
cd web-react
npm install
npm run dev
```

### App Flutter
```bash
cd mobile-flutter
flutter pub get
# Editar lib/services/api_config.dart con la IP de tu PC
flutter run
```

---

## 🔐 Variables de Entorno

Cada backend tiene un archivo `.env.example`. Copiar como `.env` y completar:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_USER=postgres
DB_PASS=tu_contraseña
DB_NAME=ecohome_db
JWT_SECRET=SuperSecureKey2026#EcoHomeStore$
JWT_EXPIRES_IN=1h
```

---

## 👥 Credenciales de Prueba

| Usuario        | Email              | Contraseña   | Rol     |
|----------------|-------|------------|--------------|---------|
| Admin EcoHome  | admin@ecohome.co   | Admin2026#   | admin   |
| Cliente Prueba | cliente@ecohome.co | Cliente2026# | cliente |

---

## 🔗 Endpoints Principales

### Autenticación
| Método | Ruta         | Descripción |
|--------|--------------|-------------|
| POST   | /auth/signup | Registro de usuario |
| POST   | /auth/login  | Login → JWT |

### Productos (requieren JWT)
| Método | Ruta      | Descripción |
|--------|-----------|-------------|
| GET    | /products | Listar productos con creador |
| POST   | /products | Crear producto (trazabilidad automática) |
| PUT    | /products/:id | Actualizar producto |
| DELETE | /products/:id | Eliminar producto |

### Usuarios (requieren JWT)
| Método | Ruta         | Descripción |
|--------|--------------|-------------|
| GET | /users/me/stats | Contador de productos del usuario |
| GET | /users/stats    | Estadísticas de todos (solo admin) |

### Chat (Socket.IO – Puerto 3001)
| Evento      | Dirección          | Descripción |
|-------------|--------------------|-------------|
| connection  | Cliente → Servidor | Handshake con JWT |
| messages    | Servidor → Cliente | Historial últimos 10 mensajes |
| new-message | Bidireccional      | Enviar/recibir mensajes |
| user-connected | Servidor → Cliente | Notificación de conexión |

---

## 📱 Configuración App Flutter (Celular Físico)

Editar `mobile-flutter/lib/services/api_config.dart`:

```dart
// Usar la IP del PC en la red WiFi (verificar con ipconfig)
static const String host = '192.168.X.X';
```

---

## 🛠️ Tecnologías Utilizadas

- **Backend:** Node.js, Express.js, PostgreSQL, JWT, bcrypt, Socket.IO
- **Frontend Web:** React 18, Vite, socket.io-client
- **App Móvil:** Flutter 3.44.2, Dart 3.12.2, http, socket_io_client, shared_preferences
- **Base de Datos:** PostgreSQL 16

---

## 👨‍💻 Autor

James andrey muñoz valeriano –
 Asturias Corporación Universitaria – 2026