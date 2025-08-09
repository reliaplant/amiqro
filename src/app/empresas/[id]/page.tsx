'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { Company, Asset } from '@/services/general/general.models';
import AssetModal from '@/components/AssetModal';

export default function EmpresaDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  // Estado para el modal de activos
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  // Función para abrir el modal con un activo
  const openAssetModal = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsModalOpen(true);
  };

  // Función para cerrar el modal
  const closeAssetModal = () => {
    setIsModalOpen(false);
    setSelectedAsset(null);
  };

  // Mock data - mismos datos que en la página de empresas
  const companies: Company[] = [
    {
      id: "1",
      name: "Coca-Cola FEMSA",
      fiscalName: "Coca-Cola FEMSA, S.A.B. de C.V.",
      industry: "Bebidas",
      registrationDate: new Date("2022-01-15"),
      status: "active",
      address: "Monterrey, N.L.",
      rfc: "CCF220115ABC",
      size: "large",
      phone: "+52 81 8328 6000",
      giro: "Embotelladora de bebidas",
      mainProduct: "Coca-Cola",
      website: "https://www.coca-colafemsa.com",
      founded: new Date("1993-05-06"),
      certificates: ["ISO 9001", "ISO 14001", "FSSC 22000"]
    },
    {
      id: "2",
      name: "Grupo Bimbo",
      fiscalName: "Grupo Bimbo, S.A.B. de C.V.",
      industry: "Alimentos",
      registrationDate: new Date("2021-11-22"),
      status: "active",
      address: "Ciudad de México, CDMX",
      rfc: "GBI211122DEF",
      size: "large",
      phone: "+52 55 5268 6000",
      giro: "Panificación industrial",
      mainProduct: "Pan de caja",
      website: "https://www.grupobimbo.com",
      founded: new Date("1945-12-02"),
      certificates: ["ISO 9001", "BRC", "SQF"]
    },
    {
      id: "3",
      name: "TechMex Solutions",
      fiscalName: "TechMex Solutions S.A. de C.V.",
      industry: "Tecnología",
      registrationDate: new Date("2023-03-10"),
      status: "active",
      address: "Guadalajara, Jal.",
      rfc: "TMS230310GHI",
      size: "medium",
      phone: "+52 33 1234 5678",
      giro: "Desarrollo de software",
      mainProduct: "Sistemas ERP",
      website: "https://www.techmex.com",
      founded: new Date("2020-08-15"),
      certificates: ["ISO 27001", "CMMI Level 3"]
    },
    {
      id: "4",
      name: "Constructora del Norte",
      fiscalName: "Constructora del Norte S.A. de C.V.",
      industry: "Construcción",
      registrationDate: new Date("2022-08-05"),
      status: "active",
      address: "Tijuana, B.C.",
      rfc: "CDN220805JKL",
      size: "medium",
      phone: "+52 664 123 4567",
      giro: "Construcción residencial",
      mainProduct: "Desarrollos habitacionales",
      founded: new Date("2018-03-20"),
      certificates: ["ISO 9001", "OHSAS 18001"]
    },
    {
      id: "5",
      name: "ElectroTech",
      fiscalName: "ElectroTech Components S.A. de C.V.",
      industry: "Electrónica",
      registrationDate: new Date("2023-01-18"),
      status: "active",
      address: "León, Gto.",
      rfc: "ETC221105JKL",
      size: "small",
      phone: "+52 442 777 4455",
      giro: "Componentes electrónicos",
      mainProduct: "Circuitos integrados",
      founded: new Date("2019-11-05"),
      certificates: ["ISO 9001", "RoHS"]
    },
    {
      id: "6",
      name: "Green Energy",
      fiscalName: "Green Energy Solutions S.A. de C.V.",
      industry: "Energía",
      registrationDate: new Date("2023-07-12"),
      status: "inactive",
      address: "Querétaro, Qro.",
      rfc: "GES230712MNO",
      size: "medium",
      phone: "+52 442 888 2233",
      giro: "Energías renovables",
      mainProduct: "Paneles solares",
      website: "https://www.greenenergy.mx",
      founded: new Date("2021-01-10"),
      certificates: ["ISO 14001", "OHSAS 18001"]
    }
  ];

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
    }
  ];

  const company = companies.find(c => c.id === id);
  const companyAssets = assets.filter(asset => asset.companyId === id);

  const getStatusBadge = (status: Company['status']) => {
    return status === 'active' 
      ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Activa</span>
      : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Inactiva</span>;
  };

  const getSizeBadge = (size: Company['size']) => {
    const sizeMap = {
      small: { label: 'Pequeña', color: 'bg-blue-100 text-blue-800' },
      medium: { label: 'Mediana', color: 'bg-yellow-100 text-yellow-800' },
      large: { label: 'Grande', color: 'bg-purple-100 text-purple-800' }
    };
    
    const config = sizeMap[size || 'small'];
    return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>{config.label}</span>;
  };

  const getAssetStatusBadge = (status: Asset['status']) => {
    return status === 'active' 
      ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Activo</span>
      : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Inactivo</span>;
  };

  if (!company) {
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
            
            <a href="/empresas" className="flex items-center gap-3 text-white bg-slate-600 bg-opacity-60 font-medium py-3 px-4 rounded-xl hover:bg-opacity-80 transition-all duration-200 border-l-4 border-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>Empresas</span>
            </a>
            
            <a href="/activos" className="flex items-center gap-3 text-slate-300 font-medium py-3 px-4 rounded-xl hover:bg-slate-600 hover:bg-opacity-50 hover:text-white transition-all duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

        <main className="flex-1 flex flex-col">
          <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-3">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-xl font-bold text-gray-900">Empresa no encontrada</h1>
              </div>
            </div>
          </header>

          <div className="flex-1 p-8 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Empresa no encontrada</h2>
              <button 
                onClick={() => router.push('/empresas')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                Volver a empresas
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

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
          
          <a href="/empresas" className="flex items-center gap-3 text-white bg-slate-600 bg-opacity-60 font-medium py-3 px-4 rounded-xl hover:bg-opacity-80 transition-all duration-200 border-l-4 border-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Empresas</span>
          </a>
          
          <a href="/activos" className="flex items-center gap-3 text-slate-300 font-medium py-3 px-4 rounded-xl hover:bg-slate-600 hover:bg-opacity-50 hover:text-white transition-all duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
            <div className="flex items-center gap-4">
              <button 
                onClick={() => router.push('/empresas')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Volver
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{company.name}</h1>
                <p className="text-sm text-gray-500">{company.fiscalName}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {getStatusBadge(company.status)}
                {getSizeBadge(company.size)}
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
          </div>
        </header>

        {/* Contenido scrolleable */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="w-full">
            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Información Principal */}
              <div className="lg:col-span-2 space-y-6">
                {/* Información General */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Información General</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">RFC</label>
                      <p className="text-gray-900 font-mono">{company.rfc}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Industria</label>
                      <p className="text-gray-900">{company.industry}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Giro</label>
                      <p className="text-gray-900">{company.giro}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Producto Principal</label>
                      <p className="text-gray-900">{company.mainProduct}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                      <p className="text-gray-900">{company.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                      <p className="text-gray-900">{company.address}</p>
                    </div>
                    {company.website && (
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sitio Web</label>
                        <a 
                          href={company.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          {company.website}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Certificaciones */}
                {company.certificates && company.certificates.length > 0 && (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Certificaciones</h2>
                    <div className="flex flex-wrap gap-2">
                      {company.certificates.map((cert, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Estadísticas rápidas */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Estadísticas</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{companyAssets.length}</div>
                      <div className="text-sm text-gray-600">Activos totales</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{companyAssets.filter(a => a.status === 'active').length}</div>
                      <div className="text-sm text-gray-600">Activos activos</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">0</div>
                      <div className="text-sm text-gray-600">En mantenimiento</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{companyAssets.filter(a => a.status === 'inactive').length}</div>
                      <div className="text-sm text-gray-600">Fuera de servicio</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Datos Clave */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Datos Clave</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Registro</label>
                      <p className="text-gray-900">{company.registrationDate.toLocaleDateString('es-MX')}</p>
                    </div>
                    {company.founded && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Fundación</label>
                        <p className="text-gray-900">{company.founded.toLocaleDateString('es-MX')}</p>
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tamaño</label>
                      <div className="mt-1">{getSizeBadge(company.size)}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                      <div className="mt-1">{getStatusBadge(company.status)}</div>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones</h3>
                  <div className="space-y-3">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Editar Empresa
                    </button>
                    <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Ver Activos
                    </button>
                    <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Generar Reporte
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Lista de Activos - Ancho completo */}
            <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Activos de la empresa</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Nuevo Activo
                </button>
              </div>
              <div className="overflow-x-auto">
                {companyAssets.length > 0 ? (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activo</th>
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
                      {companyAssets.map((asset) => (
                        <tr key={asset.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{asset.id}</div>
                              <div className="text-sm text-gray-500">{asset.serialNumber}</div>
                            </div>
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
                ) : (
                  <div className="text-center py-12">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2m16-7H4m16 0l-2-2m-2-2H6l-2 2m2 2l2-2" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No hay activos</h3>
                    <p className="mt-1 text-sm text-gray-500">Esta empresa aún no tiene activos registrados.</p>
                    <div className="mt-6">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        Agregar primer activo
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de activo */}
      <AssetModal 
        isOpen={isModalOpen}
        asset={selectedAsset}
        companies={companies}
        onClose={closeAssetModal}
      />
    </div>
  );
}
