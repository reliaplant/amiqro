'use client';

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Company } from "@/services/general/general.models";

export default function EmpresasPage() {
  const router = useRouter();
  
  // Estado para filtros
  const [filterIndustry, setFilterIndustry] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterSize, setFilterSize] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Datos de ejemplo para las empresas usando la interface Company
  const companies: Company[] = [
    {
      id: "1",
      name: "Alpha Corp",
      fiscalName: "Alpha Corporation S.A. de C.V.",
      industry: "Automotriz",
      registrationDate: new Date("2023-01-15"),
      status: "active",
      address: "Av. Constituyentes 123, Querétaro, Qro.",
      rfc: "ACO230115ABC",
      size: "large",
      phone: "+52 442 123 4567",
      giro: "Manufactura de autopartes",
      mainProduct: "Componentes automotrices"
    },
    {
      id: "2",
      name: "Beta Foods",
      fiscalName: "Beta Foods México S.A. de C.V.",
      industry: "Alimentaria",
      registrationDate: new Date("2022-08-22"),
      status: "active",
      address: "Carretera a Celaya Km 10, El Marqués, Qro.",
      rfc: "BFM220822XYZ",
      size: "medium",
      phone: "+52 442 987 6543",
      giro: "Procesamiento de alimentos",
      mainProduct: "Productos lácteos"
    },
    {
      id: "3",
      name: "Cosmos Chem",
      fiscalName: "Cosmos Chemical Industries S.A. de C.V.",
      industry: "Química",
      registrationDate: new Date("2023-03-10"),
      status: "active",
      address: "Parque Industrial Querétaro, Qro.",
      rfc: "CCI230310DEF",
      size: "large",
      phone: "+52 442 555 0123",
      giro: "Productos químicos industriales",
      mainProduct: "Reactivos químicos"
    },
    {
      id: "4",
      name: "Delta Pack",
      fiscalName: "Delta Packaging Solutions S.A. de C.V.",
      industry: "Empaque",
      registrationDate: new Date("2023-05-18"),
      status: "active",
      address: "San Juan del Río, Qro.",
      rfc: "DPS230518GHI",
      size: "medium",
      phone: "+52 427 321 9876",
      giro: "Soluciones de empaque",
      mainProduct: "Empaques industriales"
    },
    {
      id: "5",
      name: "Electro Tec",
      fiscalName: "Electro Technology S.A. de C.V.",
      industry: "Electrónica",
      registrationDate: new Date("2022-11-05"),
      status: "active",
      address: "Corregidora, Qro.",
      rfc: "ETC221105JKL",
      size: "small",
      phone: "+52 442 777 4455",
      giro: "Componentes electrónicos",
      mainProduct: "Circuitos integrados"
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
      mainProduct: "Paneles solares"
    }
  ];

  // Función para filtrar empresas
  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.fiscalName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.rfc?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = filterIndustry === '' || company.industry === filterIndustry;
    const matchesStatus = filterStatus === '' || company.status === filterStatus;
    const matchesSize = filterSize === '' || company.size === filterSize;
    
    return matchesSearch && matchesIndustry && matchesStatus && matchesSize;
  });

  // Obtener valores únicos para los filtros
  const industries = [...new Set(companies.map(c => c.industry))];
  const sizes = ['small', 'medium', 'large'];
  const statuses = ['active', 'inactive'];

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
    
    const sizeInfo = sizeMap[size || 'small'];
    return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${sizeInfo.color}`}>{sizeInfo.label}</span>;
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
            <div>
              <h1 className="text-xl font-bold text-gray-900">Empresas</h1>
              <p className="text-sm text-gray-600">Gestión de empresas registradas</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Juan Pérez</p>
                  <p className="text-xs text-gray-500">AMIQRO S.A. de C.V.</p>
                </div>
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Contenido de empresas */}
        <div className="flex-1 p-8">
          <div className="w-full">
            {/* Estadísticas rápidas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Total empresas</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{filteredCompanies.length}</div>
                <div className="text-gray-400 text-xs">Encontradas</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Empresas activas</div>
                <div className="text-3xl font-bold text-green-600 mb-1">{filteredCompanies.filter(c => c.status === 'active').length}</div>
                <div className="text-gray-400 text-xs">En operación</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Empresas grandes</div>
                <div className="text-3xl font-bold text-purple-600 mb-1">{filteredCompanies.filter(c => c.size === 'large').length}</div>
                <div className="text-gray-400 text-xs">Por tamaño</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Industrias</div>
                <div className="text-3xl font-bold text-blue-600 mb-1">{new Set(filteredCompanies.map(c => c.industry)).size}</div>
                <div className="text-gray-400 text-xs">Diferentes</div>
              </div>
            </div>

            {/* Tabla de empresas */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Lista de empresas</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Nueva Empresa
                </button>
              </div>

              {/* Filtros */}
              <div className="px-6 py-3 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-4">
                  {/* Búsqueda */}
                  <input
                    type="text"
                    placeholder="Buscar por nombre o RFC..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />

                  {/* Filtro por industria */}
                  <select
                    value={filterIndustry}
                    onChange={(e) => setFilterIndustry(e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Todas las industrias</option>
                    {industries.map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>

                  {/* Filtro por estado */}
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Todos</option>
                    <option value="active">Activa</option>
                    <option value="inactive">Inactiva</option>
                  </select>

                  {/* Filtro por tamaño */}
                  <select
                    value={filterSize}
                    onChange={(e) => setFilterSize(e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Tamaños</option>
                    <option value="small">Pequeña</option>
                    <option value="medium">Mediana</option>
                    <option value="large">Grande</option>
                  </select>

                  {/* Botón para limpiar filtros */}
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setFilterIndustry('');
                      setFilterStatus('');
                      setFilterSize('');
                    }}
                    className="text-gray-500 hover:text-gray-700 text-sm whitespace-nowrap"
                  >
                    Limpiar
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Empresa</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Industria</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">RFC</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tamaño</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Registro</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCompanies.map((company) => (
                      <tr 
                        key={company.id} 
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => router.push(`/empresas/${company.id}`)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{company.name}</div>
                            <div className="text-sm text-gray-500">{company.fiscalName}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-900">{company.industry}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-900 font-mono">{company.rfc}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getSizeBadge(company.size)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(company.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {company.registrationDate.toLocaleDateString('es-MX')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end space-x-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="Ver detalles">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            </button>
                            <button className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" title="Editar empresa">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50" title="Eliminar empresa">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
