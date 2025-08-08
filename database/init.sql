-- Crear base de datos
CREATE DATABASE IF NOT EXISTS productos_db;
USE productos_db;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    rol ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    categoria VARCHAR(50) NOT NULL,
    imagen_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar usuario administrador
INSERT INTO usuarios (email, password, nombre, rol) VALUES 
('admin@test.com', '$2b$10$K8p.Hf5jQ6KzKjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'Administrador', 'admin');

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url) VALUES
('Laptop Dell Inspiron 15', 'Laptop potente para trabajo y estudio', 899.99, 15, 'Electrónicos', 'https://via.placeholder.com/300x200'),
('Mouse Inalámbrico Logitech', 'Mouse ergonómico con conectividad Bluetooth', 29.99, 50, 'Accesorios', 'https://via.placeholder.com/300x200'),
('Teclado Mecánico RGB', 'Teclado gaming con switches mecánicos', 79.99, 25, 'Accesorios', 'https://via.placeholder.com/300x200'),
('Monitor 24" Full HD', 'Monitor IPS con excelente calidad de imagen', 199.99, 12, 'Electrónicos', 'https://via.placeholder.com/300x200'),
('Silla Ergonómica', 'Silla de oficina con soporte lumbar', 159.99, 8, 'Muebles', 'https://via.placeholder.com/300x200'),
('Escritorio de Madera', 'Escritorio espacioso para home office', 249.99, 6, 'Muebles', 'https://via.placeholder.com/300x200'),
('Auriculares Bluetooth', 'Auriculares inalámbricos con cancelación de ruido', 89.99, 30, 'Accesorios', 'https://via.placeholder.com/300x200'),
('Tablet Samsung', 'Tablet de 10 pulgadas para entretenimiento', 299.99, 18, 'Electrónicos', 'https://via.placeholder.com/300x200'),
('Webcam HD 1080p', 'Webcam para videollamadas profesionales', 59.99, 22, 'Accesorios', 'https://via.placeholder.com/300x200'),
('Impresora Multifuncional', 'Impresora que escanea, copia e imprime', 129.99, 10, 'Oficina', 'https://via.placeholder.com/300x200');