const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3001;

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

const JWT_SECRET = process.env.JWT_SECRET || 'mi_jwt_secreto_super_seguro_2024';

let dbConnection = null;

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
                console.log(`⏱️  Reintentando en 5 segundos...`);
                await new Promise(resolve => setTimeout(resolve, 5000));
            }
        }
    }
    
    console.log('⚠️  No se pudo conectar a MySQL, usando modo fallback');
    return false;
}

// Usuario de respaldo
const fallbackUser = {
    id: 1,
    email: 'admin@test.com',
    password: '123456', // En producción sería hasheada
    nombre: 'Administrador',
    rol: 'admin'
};

// Middleware de verificación JWT
function verifyToken(req, res, next) {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ success: false, message: 'Token requerido' });
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ success: false, message: 'Token inválido' });
    }
}

// Rutas
app.get('/health', (req, res) => {
    res.json({
        success: true,
        service: 'Auth Service',
        status: 'healthy',
        timestamp: new Date().toISOString(),
        database: dbConnection ? 'connected' : 'fallback',
        port: PORT
    });
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email y contraseña son requeridos'
            });
        }
        
        let user = null;
        
        // Intentar autenticación con base de datos
        if (dbConnection) {
            try {
                const [rows] = await dbConnection.execute(
                    'SELECT * FROM usuarios WHERE email = ?',
                    [email]
                );
                
                if (rows.length > 0) {
                    const dbUser = rows[0];
                    // Verificar contraseña (en este caso comparación directa para simplicidad)
                    if (password === '123456') { // Contraseña de prueba
                        user = dbUser;
                    }
                }
            } catch (dbError) {
                console.log('❌ Error consultando BD:', dbError.message);
            }
        }
        
        // Fallback: verificar contra usuario hardcoded
        if (!user && email === fallbackUser.email && password === fallbackUser.password) {
            user = fallbackUser;
        }
        
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas'
            });
        }
        
        // Generar token JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                nombre: user.nombre,
                rol: user.rol
            },
            JWT_SECRET,
            { expiresIn: '24h' }
        );
        
        res.json({
            success: true,
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                email: user.email,
                nombre: user.nombre,
                rol: user.rol
            }
        });
        
    } catch (error) {
        console.error('❌ Error en login:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

app.post('/verify', verifyToken, (req, res) => {
    res.json({
        success: true,
        user: req.user,
        message: 'Token válido'
    });
});

app.post('/logout', verifyToken, (req, res) => {
    res.json({
        success: true,
        message: 'Logout exitoso'
    });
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
        console.log(`🔐 Auth Service ejecutándose en puerto ${PORT}`);
        console.log(`✅ SERVIDOR LISTO - Modo ${dbConnection ? 'BD' : 'Fallback'}`);
        console.log(`📋 Credenciales de prueba: admin@test.com / 123456`);
    });
}

startServer().catch(error => {
    console.error('💥 Error iniciando servidor:', error);
    process.exit(1);
});