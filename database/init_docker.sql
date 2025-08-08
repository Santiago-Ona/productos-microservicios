-- database/init_docker.sql - SCRIPT DEFINITIVO
-- Inicialización completa para Docker MySQL

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS productos_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE productos_db;

-- Tabla de usuarios
DROP TABLE IF EXISTS usuarios;
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de productos
DROP TABLE IF EXISTS productos;
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    categoria VARCHAR(50),
    imagen VARCHAR(255),
    usuario_id INT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
    INDEX idx_categoria (categoria),
    INDEX idx_usuario_id (usuario_id),
    INDEX idx_fecha_creacion (fecha_creacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar usuario administrador (contraseña: 123456)
INSERT INTO usuarios (email, password, nombre, apellido) VALUES 
('admin@test.com', '123456', 'Admin', 'Sistema');

-- Insertar usuarios adicionales para pruebas
INSERT INTO usuarios (email, password, nombre, apellido) VALUES 
('user1@test.com', '123456', 'Juan', 'Pérez'),
('user2@test.com', '123456', 'María', 'García');

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, descripcion, precio, stock, categoria, usuario_id) VALUES 
('Laptop Dell Inspiron 15', 'Laptop Dell Inspiron 15 - Intel Core i5, 8GB RAM, 256GB SSD', 899.99, 10, 'Electrónicos', 1),
('Mouse Inalámbrico Logitech', 'Mouse óptico inalámbrico con batería de larga duración', 25.50, 50, 'Accesorios', 1),
('Teclado Mecánico RGB', 'Teclado mecánico con iluminación RGB personalizable', 75.00, 20, 'Accesorios', 1),
('Monitor LED 24 pulgadas', 'Monitor LED Full HD 1920x1080, 75Hz', 199.99, 15, 'Electrónicos', 1),
('Smartphone Samsung Galaxy S24', 'Teléfono inteligente con cámara de 50MP y 128GB de almacenamiento', 799.99, 25, 'Electrónicos', 2),
('Audífonos Bluetooth Sony', 'Audífonos inalámbricos con cancelación de ruido activa', 149.99, 30, 'Audio', 2),
('Tablet iPad Air', 'Tablet Apple iPad Air con pantalla de 10.9 pulgadas', 549.99, 12, 'Electrónicos', 2),
('Cámara Canon EOS', 'Cámara DSLR profesional con lente de 18-55mm', 449.99, 8, 'Fotografía', 3),
('Impresora HP LaserJet', 'Impresora láser monocromática para oficina', 129.99, 18, 'Oficina', 3),
('Disco Duro Externo 1TB', 'Disco duro portátil USB 3.0 de 1TB de capacidad', 59.99, 35, 'Almacenamiento', 3),
('Router WiFi 6', 'Router inalámbrico de alta velocidad con tecnología WiFi 6', 89.99, 22, 'Redes', 1),
('Webcam HD 1080p', 'Cámara web con resolución Full HD para videoconferencias', 39.99, 40, 'Accesorios', 1);

-- Verificar datos insertados
SELECT 'USUARIOS INSERTADOS:' as info;
SELECT id, email, nombre, apellido, fecha_creacion FROM usuarios;

SELECT 'PRODUCTOS INSERTADOS:' as info;  
SELECT id, nombre, precio, stock, categoria FROM productos ORDER BY categoria, nombre;

SELECT 'ESTADÍSTICAS:' as info;
SELECT 
    (SELECT COUNT(*) FROM usuarios) as total_usuarios,
    (SELECT COUNT(*) FROM productos) as total_productos,
    (SELECT COUNT(DISTINCT categoria) FROM productos) as categorias;

-- Configurar permisos
SET FOREIGN_KEY_CHECKS = 1;

-- Mensaje de confirmación
SELECT 'Base de datos productos_db inicializada correctamente con datos de prueba' as mensaje;