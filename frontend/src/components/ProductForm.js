// frontend/src/components/ProductForm.js - VERSIÓN COMPLETA
import React, { useState, useEffect } from 'react';

const ProductForm = ({ product, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: '',
        categoria: '',
        imagen: ''
    });
    
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const categorias = [
        'Electrónicos',
        'Accesorios',
        'Audio',
        'Fotografía',
        'Oficina',
        'Redes',
        'Almacenamiento',
        'Móviles',
        'Gaming',
        'Hogar'
    ];

    useEffect(() => {
        if (product) {
            setFormData({
                nombre: product.nombre || '',
                descripcion: product.descripcion || '',
                precio: product.precio || '',
                stock: product.stock || '',
                categoria: product.categoria || '',
                imagen: product.imagen || ''
            });
        }
    }, [product]);

    const validateForm = () => {
        const newErrors = {};

        // Validación nombre
        if (!formData.nombre.trim()) {
            newErrors.nombre = 'El nombre es requerido';
        } else if (formData.nombre.length < 3) {
            newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
        } else if (formData.nombre.length > 100) {
            newErrors.nombre = 'El nombre no puede tener más de 100 caracteres';
        }

        // Validación precio
        if (!formData.precio || formData.precio <= 0) {
            newErrors.precio = 'El precio debe ser mayor a 0';
        } else if (formData.precio > 999999) {
            newErrors.precio = 'El precio no puede ser mayor a $999,999';
        }

        // Validación stock
        if (!formData.stock || formData.stock < 0) {
            newErrors.stock = 'El stock no puede ser negativo';
        } else if (formData.stock > 99999) {
            newErrors.stock = 'El stock no puede ser mayor a 99,999';
        }

        // Validación categoría
        if (!formData.categoria) {
            newErrors.categoria = 'La categoría es requerida';
        }

        // Validación descripción
        if (formData.descripcion && formData.descripcion.length > 500) {
            newErrors.descripcion = 'La descripción no puede tener más de 500 caracteres';
        }

        // Validación URL imagen
        if (formData.imagen && formData.imagen.trim()) {
            const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
            if (!urlPattern.test(formData.imagen)) {
                newErrors.imagen = 'Debe ser una URL válida';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Limpiar error específico cuando el usuario empieza a escribir
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        
        try {
            const dataToSend = {
                ...formData,
                precio: parseFloat(formData.precio),
                stock: parseInt(formData.stock),
                // Limpiar espacios en blanco
                nombre: formData.nombre.trim(),
                descripcion: formData.descripcion.trim(),
                categoria: formData.categoria.trim(),
                imagen: formData.imagen.trim()
            };
            
            await onSave(dataToSend);
        } catch (error) {
            console.error('Error guardando producto:', error);
            setErrors({ submit: 'Error al guardar el producto. Inténtalo de nuevo.' });
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            nombre: '',
            descripcion: '',
            precio: '',
            stock: '',
            categoria: '',
            imagen: ''
        });
        setErrors({});
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error general de envío */}
            {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex">
                        <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="ml-3">
                            <p className="text-sm text-red-800">{errors.submit}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Nombre del producto */}
            <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del producto *
                </label>
                <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    maxLength={100}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                        errors.nombre ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Ej: iPhone 15 Pro Max"
                />
                <div className="flex justify-between mt-1">
                    {errors.nombre ? (
                        <p className="text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {errors.nombre}
                        </p>
                    ) : (
                        <span></span>
                    )}
                    <span className="text-xs text-gray-500">
                        {formData.nombre.length}/100
                    </span>
                </div>
            </div>

            {/* Descripción */}
            <div>
                <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                </label>
                <textarea
                    id="descripcion"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    rows={3}
                    maxLength={500}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none ${
                        errors.descripcion ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Describe las características principales del producto..."
                />
                <div className="flex justify-between mt-1">
                    {errors.descripcion ? (
                        <p className="text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {errors.descripcion}
                        </p>
                    ) : (
                        <span></span>
                    )}
                    <span className="text-xs text-gray-500">
                        {formData.descripcion.length}/500
                    </span>
                </div>
            </div>

            {/* Precio y Stock */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="precio" className="block text-sm font-medium text-gray-700 mb-2">
                        Precio ($) *
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-2 text-gray-500">$</span>
                        <input
                            type="number"
                            id="precio"
                            name="precio"
                            value={formData.precio}
                            onChange={handleChange}
                            step="0.01"
                            min="0"
                            max="999999"
                            className={`w-full pl-8 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                                errors.precio ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            }`}
                            placeholder="0.00"
                        />
                    </div>
                    {errors.precio && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {errors.precio}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-2">
                        Stock (unidades) *
                    </label>
                    <input
                        type="number"
                        id="stock"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        max="99999"
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                            errors.stock ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="0"
                    />
                    {errors.stock && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {errors.stock}
                        </p>
                    )}
                </div>
            </div>

            {/* Categoría */}
            <div>
                <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-2">
                    Categoría *
                </label>
                <select
                    id="categoria"
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                        errors.categoria ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                >
                    <option value="">Selecciona una categoría</option>
                    {categorias.map(categoria => (
                        <option key={categoria} value={categoria}>
                            {categoria}
                        </option>
                    ))}
                </select>
                {errors.categoria && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.categoria}
                    </p>
                )}
            </div>

            {/* URL de imagen */}
            <div>
                <label htmlFor="imagen" className="block text-sm font-medium text-gray-700 mb-2">
                    URL de imagen (opcional)
                </label>
                <input
                    type="url"
                    id="imagen"
                    name="imagen"
                    value={formData.imagen}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                        errors.imagen ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="https://ejemplo.com/imagen.jpg"
                />
                {errors.imagen ? (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.imagen}
                    </p>
                ) : (
                    <p className="mt-1 text-xs text-gray-500">
                        Proporciona una URL válida para mostrar la imagen del producto
                    </p>
                )}
            </div>

            {/* Preview de datos */}
            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    Vista previa
                </h4>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Nombre:</span>
                        <span className="font-medium">{formData.nombre || 'Sin nombre'}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Precio:</span>
                        <span className="font-medium text-green-600">
                            ${formData.precio ? Number(formData.precio).toLocaleString() : '0.00'}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Stock:</span>
                        <span className={`font-medium ${
                            Number(formData.stock) > 10 ? 'text-green-600' : 
                            Number(formData.stock) > 0 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                            {formData.stock || 0} unidades
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Categoría:</span>
                        <span className="font-medium">{formData.categoria || 'Sin categoría'}</span>
                    </div>
                    {formData.descripcion && (
                        <div className="pt-2 border-t border-gray-200">
                            <span className="text-gray-600 block mb-1">Descripción:</span>
                            <p className="text-gray-800 text-xs leading-relaxed">
                                {formData.descripcion}
                            </p>
                        </div>
                    )}
                    {formData.imagen && (
                        <div className="pt-2 border-t border-gray-200">
                            <span className="text-gray-600 block mb-1">Imagen:</span>
                            <div className="text-xs text-blue-600 break-all">
                                {formData.imagen}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
                <button
                    type="submit"
                    disabled={loading}
                    className={`flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center ${
                        loading ? 'cursor-not-allowed' : ''
                    }`}
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Guardando...
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {product ? 'Actualizar Producto' : 'Crear Producto'}
                        </>
                    )}
                </button>
                
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Cancelar
                </button>
                
                {/* Botón adicional para limpiar formulario */}
                {!product && (
                    <button
                        type="button"
                        onClick={resetForm}
                        disabled={loading}
                        className="sm:w-auto bg-yellow-600 hover:bg-yellow-700 disabled:bg-yellow-400 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Limpiar
                    </button>
                )}
            </div>

            {/* Indicadores de campos requeridos */}
            <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded-lg">
                <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Los campos marcados con (*) son obligatorios</span>
                </div>
                <div className="mt-2 text-xs">
                    <strong>Consejos:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>Usa nombres descriptivos para una mejor identificación</li>
                        <li>Las descripciones detalladas ayudan a los usuarios</li>
                        <li>Mantén un stock actualizado para evitar problemas</li>
                        <li>Las imágenes mejoran la presentación del producto</li>
                    </ul>
                </div>
            </div>
        </form>
    );
};

export default ProductForm;