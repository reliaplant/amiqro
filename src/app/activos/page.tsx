'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Asset, Company } from '@/services/general/general.models';
import AssetModal from '@/components/AssetModal';

export default function ActivosPage() {
  // Mock data para activos
  const assets: Asset[] = [
    {
      id: "A001",
      tag: "EMBOT_MTY_001",
      companyId: "1",
      class: "Maquinaria",
      type: "Embotelladora",
      category: "Equipos de producción",
      capacity: "10,000 botellas/hora",
      model: "EmboBot-5000",
      serialNumber: "EB5K-2021-001",
      location: "Planta Monterrey",
      status: "active",
      fabricationDate: new Date("2021-03-15"),
      images: [
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
      ]
    },
    {
      id: "A002",
      tag: "TRANS_CC_002",
      companyId: "1",
      class: "Transporte",
      type: "Camión repartidor",
      category: "Vehículos",
      capacity: "5 toneladas",
      model: "Mercedes Actros",
      serialNumber: "MA-2022-CC001",
      location: "Centro de distribución",
      status: "active",
      fabricationDate: new Date("2022-01-20"),
      images: [
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&h=600&fit=crop"
      ]
    },
    {
      id: "A003",
      companyId: "1",
      class: "Refrigeración",
      type: "Cámara fría",
      category: "Almacenamiento",
      capacity: "500 m³",
      model: "ColdStore-X",
      serialNumber: "CSX-2020-003",
      location: "Almacén principal",
      status: "active",
      fabricationDate: new Date("2020-08-10")
    },
    {
      id: "A004",
      tag: "HORNO_CDMX_004",
      companyId: "2",
      class: "Horno",
      type: "Horno industrial",
      category: "Equipos de cocción",
      capacity: "200 panes/hora",
      model: "BreadMaster-Pro",
      serialNumber: "BMP-2019-004",
      location: "Planta CDMX",
      status: "active",
      fabricationDate: new Date("2019-05-12")
    },
    {
      id: "A005",
      companyId: "1",
      class: "Maquinaria",
      type: "Mixer industrial",
      category: "Equipos de mezcla",
      capacity: "1000 litros",
      model: "MixPro-2000",
      serialNumber: "MP2K-2021-005",
      location: "Planta Monterrey",
      status: "inactive",
      fabricationDate: new Date("2021-07-08")
    },
    {
      id: "A006",
      tag: "SRV_GDL_006",
      companyId: "3",
      class: "Servidor",
      type: "Servidor web",
      category: "Equipos informáticos",
      capacity: "64GB RAM",
      model: "Dell PowerEdge",
      serialNumber: "DPE-2022-006",
      location: "Data center Guadalajara",
      status: "active",
      fabricationDate: new Date("2022-11-15")
    },
    {
      id: "A007",
      companyId: "4",
      class: "Maquinaria",
      type: "Grúa torre",
      category: "Equipos de construcción",
      capacity: "8 toneladas",
      model: "TowerCrane-HC",
      serialNumber: "TCHC-2020-007",
      location: "Obra Tijuana Norte",
      status: "active",
      fabricationDate: new Date("2020-02-28")
    },
    {
      id: "A008",
      companyId: "5",
      class: "Laboratorio",
      type: "Microscopio",
      category: "Equipos de análisis",
      capacity: "1000x zoom",
      model: "MicroPro-X1",
      serialNumber: "MPX1-2021-008",
      location: "Lab León",
      status: "active",
      fabricationDate: new Date("2021-09-10")
    }
  ];

  // Mock data para empresas (para mostrar nombres)
  const companies: Company[] = [
    { id: "1", name: "Coca-Cola FEMSA", fiscalName: "Coca-Cola FEMSA, S.A.B. de C.V.", industry: "Bebidas", registrationDate: new Date(), status: "active", address: "Monterrey", rfc: "CCF220115ABC", size: "large", phone: "", giro: "", mainProduct: "" },
    { id: "2", name: "Grupo Bimbo", fiscalName: "Grupo Bimbo, S.A.B. de C.V.", industry: "Alimentos", registrationDate: new Date(), status: "active", address: "CDMX", rfc: "GBI211122DEF", size: "large", phone: "", giro: "", mainProduct: "" },
    { id: "3", name: "TechMex Solutions", fiscalName: "TechMex Solutions S.A. de C.V.", industry: "Tecnología", registrationDate: new Date(), status: "active", address: "Guadalajara", rfc: "TMS230310GHI", size: "medium", phone: "", giro: "", mainProduct: "" },
    { id: "4", name: "Constructora del Norte", fiscalName: "Constructora del Norte S.A. de C.V.", industry: "Construcción", registrationDate: new Date(), status: "active", address: "Tijuana", rfc: "CDN220805JKL", size: "medium", phone: "", giro: "", mainProduct: "" },
    { id: "5", name: "ElectroTech", fiscalName: "ElectroTech Components S.A. de C.V.", industry: "Electrónica", registrationDate: new Date(), status: "active", address: "León", rfc: "ETC221105JKL", size: "small", phone: "", giro: "", mainProduct: "" }
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [classFilter, setClassFilter] = useState('all');
  const [companyFilter, setCompanyFilter] = useState('all');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getCompanyName = (companyId: string) => {
    const company = companies.find(c => c.id === companyId);
    return company ? company.name : 'Empresa desconocida';
  };

  const getAssetStatusBadge = (status: Asset['status']) => {
    return status === 'active' 
      ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Activo</span>
      : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Inactivo</span>;
  };

  // Filtros
  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (asset.model?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                         (asset.serialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                         (asset.location?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    
    const matchesStatus = statusFilter === 'all' || asset.status === statusFilter;
    const matchesClass = classFilter === 'all' || asset.class === classFilter;
    const matchesCompany = companyFilter === 'all' || asset.companyId === companyFilter;

    return matchesSearch && matchesStatus && matchesClass && matchesCompany;
  });

  // Obtener valores únicos para filtros
  const uniqueClasses = [...new Set(assets.map(asset => asset.class))];

  const openAssetModal = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsModalOpen(true);
  };

  const closeAssetModal = () => {
    setSelectedAsset(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Barra lateral izquierda moderna */}
      <aside className="w-64 bg-slate-800 flex flex-col shadow-2xl">
        {/* Logo y header */}
        <div className="p-6 border-b border-slate-600">
          <div className="flex items-center justify-center mb-2">
            <Image 
              src="/cropped-AMIQRO-LOGO-acelerando-negocios-1.png" 
              alt="Logo AMIQRO" 
              width={80} 
              height={80} 
              className="rounded-lg"
            />
          </div>
          <p className="text-slate-300 text-xs text-center font-light">Panel de Control</p>
        </div>
        
        {/* Navegación */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <a href="/dashboard" className="flex items-center gap-3 text-slate-300 font-medium py-3 px-4 rounded-xl hover:bg-slate-600 hover:bg-opacity-50 hover:text-white transition-all duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5v4m8-4v4" />
            </svg>
            <span>Dashboard</span>
          </a>
          
          <a href="/empresas" className="flex items-center gap-3 text-slate-300 font-medium py-3 px-4 rounded-xl hover:bg-slate-600 hover:bg-opacity-50 hover:text-white transition-all duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Empresas</span>
          </a>
          
          <a href="/activos" className="flex items-center gap-3 text-white bg-slate-600 bg-opacity-60 font-medium py-3 px-4 rounded-xl hover:bg-opacity-80 transition-all duration-200 border-l-4 border-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span>Activos</span>
          </a>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-600">
          <p className="text-slate-400 text-xs text-center">© 2025 AMIQRO</p>
        </div>
      </aside>
      
      {/* Contenido principal */}
      <main className="flex-1 flex flex-col">
        {/* Header superior */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-3">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Gestión de Activos</h1>
              <p className="text-sm text-gray-500">Administra todos los activos del sistema</p>
            </div>
            <div className="flex items-center gap-3">
              <div>
                <p className="text-sm font-medium text-gray-900">Juan Pérez</p>
                <p className="text-xs text-gray-500">AMIQRO S.A. de C.V.</p>
              </div>
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">JP</span>
              </div>
            </div>
          </div>
        </header>

        {/* Contenido scrolleable */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Activos</p>
                  <p className="text-2xl font-semibold text-gray-900">{assets.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Activos Activos</p>
                  <p className="text-2xl font-semibold text-gray-900">{assets.filter(a => a.status === 'active').length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Fuera de Servicio</p>
                  <p className="text-2xl font-semibold text-gray-900">{assets.filter(a => a.status === 'inactive').length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Empresas</p>
                  <p className="text-2xl font-semibold text-gray-900">{companies.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Lista de Activos */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-semibold text-gray-900">Lista de Activos</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Nuevo Activo
                </button>
              </div>
              
              {/* Filtros compactos */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <input
                    type="text"
                    placeholder="Buscar activos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">Todos los estados</option>
                    <option value="active">Activos</option>
                    <option value="inactive">Inactivos</option>
                  </select>
                </div>
                
                <div>
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">Todas las clases</option>
                    {uniqueClasses.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <select
                    value={companyFilter}
                    onChange={(e) => setCompanyFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">Todas las empresas</option>
                    {companies.map(company => (
                      <option key={company.id} value={company.id}>{company.name}</option>
                    ))}
                  </select>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                      setClassFilter('all');
                      setCompanyFilter('all');
                    }}
                    className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Limpiar
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Empresa</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clase/Tipo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Modelo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacidad</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Fabricación</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAssets.map((asset) => (
                    <tr key={asset.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{asset.id}</div>
                          <div className="text-sm text-gray-500">{asset.serialNumber}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">{getCompanyName(asset.companyId)}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{asset.class}</div>
                          <div className="text-sm text-gray-500">{asset.type}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">{asset.model}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">{asset.capacity}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">{asset.location}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getAssetStatusBadge(asset.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">
                          {asset.fabricationDate?.toLocaleDateString('es-MX')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          onClick={() => openAssetModal(asset)}
                          className="inline-flex items-center justify-center text-blue-600 hover:text-blue-900 mr-3 p-2 rounded hover:bg-blue-50 transition-colors" 
                          title="Ver activo"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button className="inline-flex items-center justify-center text-gray-600 hover:text-gray-900 p-2 rounded hover:bg-gray-50 transition-colors" title="Editar activo">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredAssets.length === 0 && (
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2m16-7H4m16 0l-2-2m-2-2H6l-2 2m2 2l2-2" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No hay activos</h3>
                  <p className="mt-1 text-sm text-gray-500">No se encontraron activos que coincidan con los filtros aplicados.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Modal de detalles del activo */}
      <AssetModal 
        isOpen={isModalOpen}
        asset={selectedAsset}
        companies={companies}
        onClose={closeAssetModal}
      />
    </div>
  );
}
