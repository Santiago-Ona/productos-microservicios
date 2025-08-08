// frontend/src/components/Modal.js - MODAL PROFESIONAL
import React, { useEffect } from 'react';

const Modal = ({ title, children, onClose, size = 'lg' }) => {
    useEffect(() => {
        // Bloquear scroll del body cuando el modal está abierto
        document.body.style.overflow = 'hidden';
        
        // Manejar tecla Escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        
        document.addEventListener('keydown', handleEscape);
        
        // Cleanup
        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    // Manejar clic en el backdrop
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    // Clases para diferentes tamaños
    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-7xl'
    };

    return (
        <div 
            className="fixed inset-0 z-50 overflow-y-auto"
            aria-labelledby="modal-title" 
            role="dialog" 
            aria-modal="true"
        >
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300"
                onClick={handleBackdropClick}
            ></div>
            
            {/* Modal container */}
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
                <div 
                    className={`
                        relative transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all duration-300 
                        w-full ${sizeClasses[size]} mx-auto my-8
                        animate-in fade-in zoom-in duration-300
                    `}
                >
                    {/* Header */}
                    <div className="bg-white px-6 py-4 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h3 
                                className="text-lg font-semibold text-gray-900 flex items-center"
                                id="modal-title"
                            >
                                <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                {title}
                            </h3>
                            <button
                                type="button"
                                className="bg-white rounded-lg p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200"
                                onClick={onClose}
                                aria-label="Cerrar modal"
                            >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    
                    {/* Content */}
                    <div className="bg-white px-6 py-6 max-h-96 overflow-y-auto">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;