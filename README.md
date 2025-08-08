# 🏪 Sistema de Gestión de Productos - Microservicios

Sistema completo de gestión de productos desarrollado con arquitectura de microservicios usando Docker, Node.js, React y MySQL.

## 🏗️ Arquitectura del Sistema

```
┌─────────────────┐    HTTP/REST    ┌──────────────────┐
│   Frontend      │ ──────────────> │  Auth Service    │
│   (React)       │                 │  (Node.js)       │
│   Puerto 3000   │ <────────────── │  Puerto 3001     │
└─────────────────┘                 └──────────────────┘
         │                                     │
         │          HTTP/REST                  │
         │                                     │
         v                                     v
┌─────────────────┐                 ┌──────────────────┐
│ Products Service│ <──────────────>│    MySQL DB      │
│   (Node.js)     │                 │    Puerto 3306   │
│   Puerto 3002   │                 │                  │
└─────────────────┘                 └──────────────────┘
```

## 🚀 Características Principales

- **Autenticación JWT**: Login y registro de usuarios
- **CRUD Completo**: Crear, leer, actualizar y eliminar productos
- **Microservicios**: Arquitectura distribuida y escalable
- **Contenedores Docker**: Fácil despliegue y gestión
- **Interfaz Moderna**: Frontend responsivo con React
- **Base de Datos**: MySQL para persistencia de datos

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web
- **MySQL**: Base de datos relacional
- **JWT**: Autenticación por tokens
- **bcrypt**: Encriptación de contraseñas

### Frontend
- **React**: Biblioteca de interfaz de usuario
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para APIs
- **CSS3**: Estilos modernos y responsivos

### Infraestructura
- **Docker**: Contenedorización
- **Docker Compose**: Orquestación de servicios
- **Nginx**: Servidor web para frontend

## 📋 Requisitos Previos

- **Docker**: versión 20.0 o superior
- **Docker Compose**: versión 2.0 o superior
- **Git**: Para clonar el repositorio

## 🔧 Instalación y Configuración

### 1. Clonar el Repositorio
```bash
git clone [URL_DEL_REPOSITORIO]
cd productos-microservicios
```

### 2. Construir y Ejecutar con Docker
```bash
# Construir todas las imágenes y ejecutar servicios
docker-compose up --build

# Para ejecutar en segundo plano
docker-compose up --build -d
```

### 3. Verificar Servicios
- **Frontend**: http://localhost:3000
- **Auth Service**: http://localhost:3001/health
- **Products Service**: http://localhost:3002/health
- **MySQL**: localhost:3306

## 👤 Credenciales de Acceso

### Usuario de Prueba
- **Email**: admin@test.com
- **Contraseña**: 123456

### Base de Datos
- **Host**: localhost
- **Puerto**: 3306
- **Usuario**: root
- **Contraseña**: root
- **Base de Datos**: productos_db

## 📚 API Endpoints

### Servicio de Autenticación (Puerto 3001)
```
POST /login          - Iniciar sesión
POST /register       - Registrar usuario
GET  /verify         - Verificar token
GET  /health         - Estado del servicio
```

### Servicio de Productos (Puerto 3002)
```
GET    /products     - Obtener todos los productos
GET    /products/:id - Obtener producto por ID
POST   /products     - Crear nuevo producto
PUT    /products/:id - Actualizar producto
DELETE /products/:id - Eliminar producto
GET    /health       - Estado del servicio
```

## 🔄 Comandos Útiles de Docker

```bash
# Iniciar servicios
docker-compose up

# Parar servicios
docker-compose down

# Ver logs
docker-compose logs

# Reconstruir servicios
docker-compose up --build
```

## 🧪 Ejecutar el Sistema

1. **Ejecutar con Docker:**
   ```bash
   docker-compose up --build
   ```

2. **Acceder a:**
   - Frontend: http://localhost:3000
   - Usar credenciales: admin@test.com / 123456

---

**Desarrollado para cumplir con los requisitos de arquitectura cliente-servidor con microservicios y Docker.**