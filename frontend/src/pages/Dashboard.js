// frontend/src/pages/Dashboard.js - VERSIÓN PROFESIONAL DEFINITIVA
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Dashboard = () => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [stats, setStats] = useState({
        totalProductos: 0,
        stockTotal: 0,
        valorInventario: 0,
        categorias: 0,
        stockBajo: 0
    });

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        try {
            setLoading(true);
            setError('');
            
            const response = await fetch('http://localhost:3012/products', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (data && data.success && Array.isArray(data.productos)) {
                setProductos(data.productos);
                calcularEstadisticas(data.productos);
            } else {
                setProductos([]);
                calcularEstadisticas([]);
            }

        } catch (error) {
            console.error('Error cargando productos:', error);
            setError(`Error cargando productos: ${error.message}`);
            // Datos de ejemplo para mostrar funcionalidad
            const ejemploProductos = [
                { id: 1, nombre: 'Producto Demo 1', precio: 100.00, stock: 15, categoria: 'Demo' },
                { id: 2, nombre: 'Producto Demo 2', precio: 200.00, stock: 8, categoria: 'Demo' }
            ];
            setProductos(ejemploProductos);
            calcularEstadisticas(ejemploProductos);
        } finally {
            setLoading(false);
        }
    };

    const calcularEstadisticas = (productosData) => {
        if (!Array.isArray(productosData) || productosData.length === 0) {
            setStats({
                totalProductos: 0,
                stockTotal: 0,
                valorInventario: 0,
                categorias: 0,
                stockBajo: 0
            });
            return;
        }

        const totalProductos = productosData.length;
        const stockTotal = productosData.reduce((total, producto) => {
            return total + (Number(producto.stock) || 0);
        }, 0);
        const valorInventario = productosData.reduce((total, producto) => {
            const precio = Number(producto.precio) || 0;
            const stock = Number(producto.stock) || 0;
            return total + (precio * stock);
        }, 0);
        
        const categoriasUnicas = [...new Set(productosData.map(p => p.categoria).filter(Boolean))];
        const categorias = categoriasUnicas.length;
        
        const stockBajo = productosData.filter(p => (Number(p.stock) || 0) <= 5).length;

        setStats({
            totalProductos,
            stockTotal,
            valorInventario,
            categorias,
            stockBajo
        });
    };

    const productosRecientes = productos.slice(0, 6);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navbar />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                    ¡Bienvenido de vuelta! 👋
                                </h1>
                                <p className="text-gray-600">
                                    Aquí tienes un resumen de tu inventario y actividad reciente
                                </p>
                            </div>
                            <div className="hidden md:block">
                                <div className="flex items-center space-x-4">
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500">Última actualización</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {new Date().toLocaleDateString('es-ES', { 
                                                day: 'numeric', 
                                                month: 'long', 
                                                hour: '2-digit', 
                                                minute: '2-digit' 
                                            })}
                                        </p>
                                    </div>
                                    <button
                                        onClick={cargarProductos}
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors duration-200"
                                        title="Actualizar datos"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6">
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                            <div className="flex">
                                <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-800">Advertencia</h3>
                                    <p className="text-sm text-red-700 mt-1">{error}</p>
                                    <p className="text-xs text-red-600 mt-1">Mostrando datos de ejemplo</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Estadísticas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Total Productos</p>
                                <p className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.totalProductos}</p>
                                <p className="text-xs text-green-600 mt-1">↗ Activos</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Stock Total</p>
                                <p className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.stockTotal.toLocaleString()}</p>
                                <p className="text-xs text-blue-600 mt-1">unidades</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Valor Inventario</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {loading ? '...' : `${stats.valorInventario.toLocaleString()}`}
                                </p>
                                <p className="text-xs text-green-600 mt-1">↗ +5.2%</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Categorías</p>
                                <p className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.categorias}</p>
                                <p className="text-xs text-gray-600 mt-1">diferentes</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Stock Bajo</p>
                                <p className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.stockBajo}</p>
                                <p className="text-xs text-red-600 mt-1">≤ 5 unidades</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Acciones Rápidas */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
                        <div className="space-y-3">
                            <Link
                                to="/products"
                                className="flex items-center p-3 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors duration-200"
                            >
                                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Gestionar Productos</p>
                                    <p className="text-sm text-gray-600">Ver y editar inventario</p>
                                </div>
                            </Link>
                            <Link
                                to="/products"
                                className="flex items-center p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200"
                            >
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Agregar Producto</p>
                                    <p className="text-sm text-gray-600">Nuevo artículo al inventario</p>
                                </div>
                            </Link>
                            <button
                                onClick={cargarProductos}
                                className="flex items-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200 w-full text-left"
                            >
                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Actualizar Datos</p>
                                    <p className="text-sm text-gray-600">Sincronizar inventario</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 lg:col-span-2">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Productos Recientes</h3>
                            <Link
                                to="/products"
                                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                                Ver todos →
                            </Link>
                        </div>

                        {loading ? (
                            <div className="space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="animate-pulse">
                                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                    </div>
                                ))}
                            </div>
                        ) : productosRecientes.length === 0 ? (
                            <div className="text-center py-8">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 text-sm">No hay productos disponibles</p>
                                <Link
                                    to="/products"
                                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium mt-2 inline-block"
                                >
                                    Agregar primer producto
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {productosRecientes.map((producto) => (
                                    <div key={producto.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900 text-sm">
                                                {producto.nombre}
                                            </h4>
                                            <div className="flex items-center space-x-4 mt-1">
                                                <span className="text-sm text-green-600 font-medium">
                                                    ${Number(producto.precio || 0).toLocaleString()}
                                                </span>
                                                <span className={`text-xs px-2 py-1 rounded-full ${
                                                    (producto.stock || 0) > 10 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : (producto.stock || 0) > 0 
                                                        ? 'bg-yellow-100 text-yellow-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    Stock: {producto.stock || 0}
                                                </span>
                                                <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full">
                                                    {producto.categoria || 'Sin categoría'}
                                                </span>
                                            </div>
                                        </div>
                                        <Link
                                            to="/products"
                                            className="text-indigo-600 hover:text-indigo-800"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Alertas y notificaciones */}
                {stats.stockBajo > 0 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                        <div className="flex">
                            <svg className="w-5 h-5 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-yellow-800">
                                    Atención: Stock bajo detectado
                                </h3>
                                <p className="text-sm text-yellow-700 mt-1">
                                    {stats.stockBajo} producto{stats.stockBajo !== 1 ? 's' : ''} con stock menor o igual a 5 unidades.
                                </p>
                                <Link
                                    to="/products"
                                    className="text-sm font-medium text-yellow-800 hover:text-yellow-900 underline mt-1 inline-block"
                                >
                                    Revisar inventario →
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;