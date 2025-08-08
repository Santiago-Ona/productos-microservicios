// frontend/src/services/authService.js
import { authAPI } from './api';

export const authService = {
    // Login de usuario
    async login(email, password) {
        try {
            const response = await authAPI.post('/login', { email, password });
            
            if (response.data.success) {
                // Guardar token y datos del usuario
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.usuario));
                return response.data;
            } else {
                throw new Error(response.data.message);
            }
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error en el login');
        }
    },

    // Registro de usuario
    async register(userData) {
        try {
            const response = await authAPI.post('/register', userData);
            
            if (response.data.success) {
                // Guardar token y datos del usuario
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.usuario));
                return response.data;
            } else {
                throw new Error(response.data.message);
            }
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error en el registro');
        }
    },

    // Verificar si el usuario está autenticado
    isAuthenticated() {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        return !!(token && user);
    },

    // Obtener datos del usuario actual
    getCurrentUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Cerrar sesión
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    // Verificar token con el servidor
    async verifyToken() {
        try {
            const token = localStorage.getItem('token');
            if (!token) return false;

            const response = await authAPI.get('/verify', {
                headers: { Authorization: `Bearer ${token}` }
            });

            return response.data.success;
        } catch (error) {
            this.logout();
            return false;
        }
    }
};