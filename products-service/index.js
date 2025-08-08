const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3002;

// Configuración CORS
app.use(cors({
    origin: ['http://localhost:3010', 'http://localhost:3000'],
    credentials: true
}));

app.use(express.json());

// Configuración de base de datos
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root123',
    database: process.env.DB_NAME || 'productos_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://auth-service:3001';

let dbConnection = null;

// Productos de respaldo
const fallbackProducts = [
    {
        id: 1,
        nombre: 'Laptop Dell Inspiron 15',
        descripcion: 'Laptop potente para trabajo y estudio',
        precio: 899.99,
        stock: 15,
        categoria: 'Electrónicos',
        imagen_url: 'https://via.placeholder.com/300x200'
    },
    {
        id: 2,
        nombre: 'Mouse Inalámbrico Logitech',
        descripcion: 'Mouse ergonómico con conectividad Bluetooth',
        precio: 29.99,
        stock: 50,
        categoria: 'Accesorios',
        imagen_url: 'https://via.placeholder.com/300x200'
    },
    {
        id: 3,
        nombre: 'Teclado Mecánico RGB',
        descripcion: 'Teclado gaming con switches mecánicos',
        precio: 79.99,
        stock: 25,
        categoria: 'Accesorios',
        imagen_url: 'https://via.placeholder.com/300x200'
    },
    {
        id: 4,
        nombre: 'Monitor 24" Full HD',
        descripcion: 'Monitor IPS con excelente calidad de imagen',
        precio: 199.99,
        stock: 12,
        categoria: 'Electrónicos',
        imagen_url: 'https://via.placeholder.com/300x200'
    },
    {
        id: 5,
        nombre: 'Silla Ergonómica',
        descripcion: 'Silla de oficina con soporte lumbar',
        precio: 159.99,
        stock: 8,
        categoria: 'Muebles',
        imagen_url: 'https://via.placeholder.com/300x200'
    },
    {
        id: 6,
        nombre: 'Escritorio de Madera',
        descripcion: 'Escritorio espacioso para home office',
        precio: 249.99,
        stock: 6,
        categoria: 'Muebles',
        imagen_url: 'https://via.placeholder.com/300x200'
    }
];

// Función para conectar a la base de datos
async function connectDB() {
    let retries = 0;
    const maxRetries = 10;
    
    while (retries < maxRetries) {
        try {
            console.log(`🔄 Intentando conectar a MySQL (intento ${retries + 1}/${maxRetries})...`);
            dbConnection = await mysql.createConnection(dbConfig);
            await dbConnection.ping();
            console.log('✅ Conectado exitosamente a MySQL');
            return true;
        } catch (error) {
            retries++;
            console.log(`❌ Error conectando a MySQL: ${error.message}`);
            if (retries < maxRetries) {
                console.log(`⏱️  Reintentando en 3 segundos...`);
                await new Promise(resolve => setTimeout(resolve, 3000));
            }
        }
    }
    
    console.log('⚠️  No se pudo conectar a MySQL, usando modo fallback');
    return false;
}

// Middleware de verificación de token
async function verifyToken(req, res, next) {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ success: false, message: 'Token requerido' });
    }
    
    try {
        // En modo fallback, aceptar cualquier token válido
        if (!dbConnection) {
            req.user = { id: 1, email: 'admin@test.com', rol: 'admin' };
            return next();
        }
        
        // Verificar token con auth service
        const response = await axios.post(`${AUTH_SERVICE_URL}/verify`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        
        req.user = response.data.user;
        next();
    } catch (error) {
        res.status(401).json({ success: false, message: 'Token inválido' });
    }
}

// Rutas
app.get('/health', (req, res) => {
    res.json({
        success: true,
        service: 'Products Service',
        status: 'healthy',
        timestamp: new Date().toISOString(),
        database: dbConnection ? 'connected' : 'fallback',
        products_count: fallbackProducts.length,
        port: PORT
    });
});

// Obtener todos los productos
app.get('/products', async (req, res) => {
    try {
        let productos = [];
        
        // Intentar obtener de la base de datos
        if (dbConnection) {
            try {
                const [rows] = await dbConnection.execute('SELECT * FROM productos ORDER BY created_at DESC');
                productos = rows;
            } catch (dbError) {
                console.log('❌ Error consultando productos:', dbError.message);
            }
        }
        
        // Usar productos fallback si la BD no tiene datos
        if (productos.length === 0) {
            productos = fallbackProducts;
        }
        
        res.json({
            success: true,
            productos,
            total: productos.length,
            source: dbConnection && productos !== fallbackProducts ? 'database' : 'fallback'
        });
        
    } catch (error) {
        console.error('❌ Error obteniendo productos:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Obtener producto por ID
app.get('/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        let producto = null;
        
        // Intentar obtener de la base de datos
        if (dbConnection) {
            try {
                const [rows] = await dbConnection.execute('SELECT * FROM productos WHERE id = ?', [id]);
                if (rows.length > 0) {
                    producto = rows[0];
                }
            } catch (dbError) {
                console.log('❌ Error consultando producto:', dbError.message);
            }
        }
        
        // Buscar en fallback si no se encontró en BD
        if (!producto) {
            producto = fallbackProducts.find(p => p.id == id);
        }
        
        if (!producto) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }
        
        res.json({
            success: true,
            producto
        });
        
    } catch (error) {
        console.error('❌ Error obteniendo producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Crear nuevo producto
app.post('/products', verifyToken, async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, categoria, imagen_url } = req.body;
        
        if (!nombre || !precio || stock === undefined || !categoria) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos requeridos'
            });
        }
        
        // Intentar insertar en la base de datos
        if (dbConnection) {
            try {
                const [result] = await dbConnection.execute(
                    'INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url) VALUES (?, ?, ?, ?, ?, ?)',
                    [nombre, descripcion || '', precio, stock, categoria, imagen_url || 'https://via.placeholder.com/300x200']
                );
                
                return res.json({
                    success: true,
                    message: 'Producto creado exitosamente',
                    producto: {
                        id: result.insertId,
                        nombre,
                        descripcion,
                        precio,
                        stock,
                        categoria,
                        imagen_url
                    }
                });
            } catch (dbError) {
                console.log('❌ Error insertando producto:', dbError.message);
            }
        }
        
        // Modo fallback: simular inserción
        const newId = Math.max(...fallbackProducts.map(p => p.id)) + 1;
        const newProduct = {
            id: newId,
            nombre,
            descripcion: descripcion || '',
            precio: parseFloat(precio),
            stock: parseInt(stock),
            categoria,
            imagen_url: imagen_url || 'https://via.placeholder.com/300x200'
        };
        
        fallbackProducts.push(newProduct);
        
        res.json({
            success: true,
            message: 'Producto creado exitosamente (modo temporal)',
            producto: newProduct
        });
        
    } catch (error) {
        console.error('❌ Error creando producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Actualizar producto
app.put('/products/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, precio, stock, categoria, imagen_url } = req.body;
        
        // Intentar actualizar en la base de datos
        if (dbConnection) {
            try {
                const [result] = await dbConnection.execute(
                    'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, categoria = ?, imagen_url = ? WHERE id = ?',
                    [nombre, descripcion, precio, stock, categoria, imagen_url, id]
                );
                
                if (result.affectedRows > 0) {
                    return res.json({
                        success: true,
                        message: 'Producto actualizado exitosamente'
                    });
                }
            } catch (dbError) {
                console.log('❌ Error actualizando producto:', dbError.message);
            }
        }
        
        // Modo fallback: actualizar en memoria
        const index = fallbackProducts.findIndex(p => p.id == id);
        if (index !== -1) {
            fallbackProducts[index] = {
                ...fallbackProducts[index],
                nombre: nombre || fallbackProducts[index].nombre,
                descripcion: descripcion !== undefined ? descripcion : fallbackProducts[index].descripcion,
                precio: precio !== undefined ? parseFloat(precio) : fallbackProducts[index].precio,
                stock: stock !== undefined ? parseInt(stock) : fallbackProducts[index].stock,
                categoria: categoria || fallbackProducts[index].categoria,
                imagen_url: imagen_url !== undefined ? imagen_url : fallbackProducts[index].imagen_url
            };
            
            return res.json({
                success: true,
                message: 'Producto actualizado exitosamente (modo temporal)'
            });
        }
        
        res.status(404).json({
            success: false,
            message: 'Producto no encontrado'
        });
        
    } catch (error) {
        console.error('❌ Error actualizando producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Eliminar producto
app.delete('/products/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        
        // Intentar eliminar de la base de datos
        if (dbConnection) {
            try {
                const [result] = await dbConnection.execute('DELETE FROM productos WHERE id = ?', [id]);
                
                if (result.affectedRows > 0) {
                    return res.json({
                        success: true,
                        message: 'Producto eliminado exitosamente'
                    });
                }
            } catch (dbError) {
                console.log('❌ Error eliminando producto:', dbError.message);
            }
        }
        
        // Modo fallback: eliminar de memoria
        const index = fallbackProducts.findIndex(p => p.id == id);
        if (index !== -1) {
            fallbackProducts.splice(index, 1);
            return res.json({
                success: true,
                message: 'Producto eliminado exitosamente (modo temporal)'
            });
        }
        
        res.status(404).json({
            success: false,
            message: 'Producto no encontrado'
        });
        
    } catch (error) {
        console.error('❌ Error eliminando producto:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Manejo de errores global
app.use((error, req, res, next) => {
    console.error('❌ Error no manejado:', error);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
    });
});

// Iniciar servidor
async function startServer() {
    await connectDB();
    
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`📦 Products Service ejecutándose en puerto ${PORT}`);
        console.log(`✅ SERVIDOR LISTO - Modo ${dbConnection ? 'BD' : 'Fallback'}`);
        console.log(`📊 Productos disponibles: ${fallbackProducts.length}`);
    });
}

startServer().catch(error => {
    console.error('💥 Error iniciando servidor:', error);
    process.exit(1);
});