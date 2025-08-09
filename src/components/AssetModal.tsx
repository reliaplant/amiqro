'use client';

import { Asset, Company } from '@/services/general/general.models';
import { useState } from 'react';

interface AssetModalProps {
  isOpen: boolean;
  asset: Asset | null;
  companies: Company[];
  onClose: () => void;
}

export default function AssetModal({ isOpen, asset, companies, onClose }: AssetModalProps) {
  if (!isOpen || !asset) return null;

  // Estado para manejar la imagen seleccionada en la galería
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Imágenes por defecto si no hay imágenes en el activo
  const defaultImages = [
    '/public/file.svg', // Imagen por defecto
  ];

  const images = asset.images && asset.images.length > 0 ? asset.images : defaultImages;

  const getCompanyName = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    return company ? company.name : 'Empresa desconocida';
  };

  const getAssetStatusBadge = (status: Asset['status']) => {
    return status === 'active' 
      ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Activo</span>
      : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Inactivo</span>;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Overlay con transparencia visible - SOLO EL FONDO */}
        <div 
          className="fixed inset-0 bg-gray-500 opacity-75 transition-opacity" 
          onClick={onClose}
        ></div>
        
        {/* Centrar modal */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        
        {/* Modal content - SIN TRANSPARENCIA */}
        <div className="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full z-10">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="w-full">
                {/* Header del modal */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900">Detalles del Activo</h3>
                  <button 
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Galería de imágenes */}
                <div className="mt-4 mb-6">
                  {/* Imagen principal */}
                  <div className="w-full h-64 mb-4 bg-gray-100 rounded-lg overflow-hidden">
                    <img 
                      src={images[selectedImageIndex]} 
                      alt={`${asset.id} - Imagen ${selectedImageIndex + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Si la imagen falla, mostrar un placeholder
                        const target = e.target as HTMLImageElement;
                        target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==";
                      }}
                    />
                  </div>
                  
                  {/* Miniaturas */}
                  {images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImageIndex === index 
                              ? 'border-blue-500 ring-2 ring-blue-200' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <img 
                            src={image} 
                            alt={`Miniatura ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2YzZjRmNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZpbGw9IiM2YjcyODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OL0E8L3RleHQ+PC9zdmc+";
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Contenido del modal */}
                <div className="mt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Información básica */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 text-md border-b pb-2">Información Básica</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ID del Activo</label>
                        <p className="text-gray-900 font-mono text-lg">{asset.id}</p>
                      </div>
                      
                      {asset.tag && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Tag (Base de Datos)</label>
                          <p className="text-gray-900 font-mono bg-gray-100 px-2 py-1 rounded">{asset.tag}</p>
                        </div>
                      )}
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Número de Serie</label>
                        <p className="text-gray-900 font-mono">{asset.serialNumber}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                        <p className="text-gray-900">{getCompanyName(asset.companyId)}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                        <div className="mt-1">{getAssetStatusBadge(asset.status)}</div>
                      </div>
                    </div>

                    {/* Especificaciones técnicas */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 text-md border-b pb-2">Especificaciones Técnicas</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Clase</label>
                        <p className="text-gray-900">{asset.class}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                        <p className="text-gray-900">{asset.type}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                        <p className="text-gray-900">{asset.category}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                        <p className="text-gray-900">{asset.model}</p>
                      </div>
                    </div>

                    {/* Capacidad y ubicación */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 text-md border-b pb-2">Capacidad y Ubicación</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad</label>
                        <p className="text-gray-900">{asset.capacity}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                        <p className="text-gray-900">{asset.location}</p>
                      </div>
                    </div>

                    {/* Fechas importantes */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 text-md border-b pb-2">Fechas Importantes</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Fabricación</label>
                        <p className="text-gray-900">
                          {asset.fabricationDate?.toLocaleDateString('es-MX', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Botones de acción */}
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button 
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Editar Activo
            </button>
            <button 
              type="button"
              onClick={onClose}
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
