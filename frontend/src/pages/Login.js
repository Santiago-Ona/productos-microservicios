// frontend/src/pages/Login.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Limpiar error cuando el usuario comience a escribir
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authService.login(formData.email, formData.password);
            
            if (response.success) {
                navigate('/dashboard');
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <div className="card">
                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                        <h1 style={{ color: '#667eea', marginBottom: '10px' }}>
                            🏪 Sistema de Productos
                        </h1>
                        <h2 style={{ color: '#333' }}>Iniciar Sesión</h2>
                    </div>

                    {error && (
                        <div className="alert alert-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email:</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                required
                                placeholder="Ingresa tu email"
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Contraseña:</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="form-input"
                                required
                                placeholder="Ingresa tu contraseña"
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block"
                            disabled={loading}
                        >
                            {loading ? (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                    <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                                    Iniciando sesión...
                                </div>
                            ) : (
                                'Iniciar Sesión'
                            )}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                        <p style={{ color: '#666' }}>
                            ¿No tienes cuenta?{' '}
                            <Link to="/register" style={{ color: '#667eea', fontWeight: '600' }}>
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>

                    <div style={{ marginTop: '30px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4 style={{ color: '#333', marginBottom: '10px' }}>Credenciales de prueba:</h4>
                        <p style={{ margin: '5px 0', color: '#666' }}>
                            <strong>Email:</strong> admin@test.com
                        </p>
                        <p style={{ margin: '5px 0', color: '#666' }}>
                            <strong>Contraseña:</strong> 123456
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;