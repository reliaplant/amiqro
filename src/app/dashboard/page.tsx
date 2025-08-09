'use client';

import Image from "next/image";
import { SimpleBarChart, DonutChart } from "@carbon/charts-react";
import { ScaleTypes } from "@carbon/charts";
import "@carbon/charts-react/styles.css";

export default function DashboardPage() {
  // Datos para la gráfica de barras
  const barChartData = [
    { group: "Bombas", value: 38 },
    { group: "Motores", value: 24 },
    { group: "CNC", value: 30 },
    { group: "Intercambiadores", value: 18 },
    { group: "Compresores", value: 22 },
    { group: "Turbinas", value: 15 },
    { group: "Generadores", value: 12 },
    { group: "Transformadores", value: 8 },
  ];

  const barChartOptions = {
    title: "Activos por familia",
    axes: {
      left: {
        mapsTo: "value",
      },
      bottom: {
        mapsTo: "group",
        scaleType: ScaleTypes.LABELS,
        title: "",
        visible: false,
      },
    },
    height: "320px",
    legend: {
      enabled: true,
    },
    bars: {
      width: 30,
    }
  };

  // Datos para la gráfica de dona
  const donutChartData = [
    { group: "Alimentaria", value: 20 },
    { group: "Automotriz", value: 25 },
    { group: "Electrónica", value: 10 },
    { group: "Empaque", value: 20 },
    { group: "Química", value: 25 },
  ];

  const donutChartOptions = {
    title: "Empresas por industria",
    resizable: true,
    donut: {
      center: {
        label: "Industrias"
      },
      alignment: "center"
    },
    height: "320px",
    legend: {
      enabled: true
    },
    color: {
      scale: {
        "Alimentaria": "#8B5CF6",
        "Automotriz": "#06B6D4",
        "Electrónica": "#F59E0B",
        "Empaque": "#EF4444",
        "Química": "#22C55E"
      }
    }
  };

  // Datos para la gráfica de ubicaciones
  const locationChartData = [
    { group: "Querétaro", value: 12 },
    { group: "El Marqués", value: 8 },
    { group: "San Juan del Río", value: 4 },
    { group: "Corregidora", value: 2 },
  ];

  const locationChartOptions = {
    title: "Empresas por ubicación",
    axes: {
      left: {
        mapsTo: "value",
      },
      bottom: {
        mapsTo: "group",
        scaleType: ScaleTypes.LABELS,
        title: "",
        visible: false,
      },
    },
    height: "320px",
    legend: {
      enabled: true,
    },
    bars: {
      width: 60,
    }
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
          <a href="/dashboard" className="flex items-center gap-3 text-white bg-slate-600 bg-opacity-60 font-medium py-3 px-4 rounded-xl hover:bg-opacity-80 transition-all duration-200 border-l-4 border-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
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

        {/* Contenido del dashboard */}
        <div className="flex-1 p-8">
            {/* Tarjetas de estadísticas principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Empresas registradas */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Empresas registradas</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">26</div>
                <div className="text-gray-400 text-xs">Últimos 12 meses</div>
              </div>

              {/* Activos registrados */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Activos registrados</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">167</div>
                <div className="text-gray-400 text-xs">Total en sistema</div>
              </div>

              {/* Familias activas */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Familias activas</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">8</div>
                <div className="text-gray-400 text-xs">Catálogo</div>
              </div>

              {/* Industrias */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="text-gray-500 text-sm mb-1">Industrias</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">5</div>
                <div className="text-gray-400 text-xs">Cobertura</div>
              </div>
            </div>

            {/* Gráficas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Gráfica de barras - Activos por familia */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <SimpleBarChart
                  data={barChartData}
                  options={barChartOptions}
                />
              </div>

              {/* Gráfica de dona - Empresas por industria */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 flex flex-col items-center">
                <DonutChart
                  data={donutChartData}
                  options={donutChartOptions}
                />
              </div>
            </div>

            {/* Gráfica de ubicaciones */}
            <div className="grid grid-cols-1 gap-8 mb-8">
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <SimpleBarChart
                  data={locationChartData}
                  options={locationChartOptions}
                />
              </div>
            </div>

            {/* Tablas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Tabla: Top empresas por cantidad de activos */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top empresas por cantidad de activos</h3>
                <div className="overflow-hidden">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Empresa</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Industria</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Activos</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Alpha Corp</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Automotriz</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">32</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Beta Foods</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Alimentaria</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">28</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Cosmos Chem</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Química</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">21</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Delta Pack</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Empaque</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">14</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Electro Tec</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Electrónica</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">12</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Tabla: Resumen por familia de activos */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen por familia de activos</h3>
                <div className="overflow-hidden">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Familia</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Activos</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Bombas</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">38</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Motores</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">24</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">CNC</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">30</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Calderas</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">9</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Intercambiadores</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">18</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Compresores</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">22</td>
                      </tr>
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
