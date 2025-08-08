// frontend/src/services/productService.js
import { productsAPI } from './api';

export const productService = {
    // Obtener todos los productos
    async getAllProducts() {
        try {
            const response = await productsAPI.get('/products');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error obteniendo productos');
        }
    },

    // Obtener producto por ID
    async getProductById(id) {
        try {
            const response = await productsAPI.get(`/products/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error obteniendo producto');
        }
    },

    // Crear nuevo producto
    async createProduct(productData) {
        try {
            const response = await productsAPI.post('/products', productData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error creando producto');
        }
    },

    // Actualizar producto
    async updateProduct(id, productData) {
        try {
            const response = await productsAPI.put(`/products/${id}`, productData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error actualizando producto');
        }
    },

    // Eliminar producto
    async deleteProduct(id) {
        try {
            const response = await productsAPI.delete(`/products/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error eliminando producto');
        }
    }
};