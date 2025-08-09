// Interfaces generales para el sistema AMIQRO

// Interface para empresas
export interface Company {
  id: string;
  logo?: string;
  tag?: string; // Etiqueta de la empresa
  name: string;
  fiscalName?: string; // Nombre fiscal de la empresa
  industry: string;
  registrationDate: Date;
  status: 'active' | 'inactive';
  address?: string;
  rfc?: string; // Registro Federal de Contribuyentes
  size?: 'small' | 'medium' | 'large'; // Tamaño de la empresa
  website?: string; // Sitio web de la empresa
  contacts?: string[]; // Contactos de la empresa
  phone?: string; // Teléfono de la empresa
  giro?: string; // Giro de la empresa
  mainProduct?: string; // Producto principal de la empresa
  mainCustomer?: string; // Cliente principal de la empresa
  founded?: Date; // Fecha de fundación de la empresa
  certificates?: string[]; // Certificados de la empresa
}

export interface Asset {
    id: string;
    tag?: string; // Tag del activo para identificación en base de datos
    companyId: string; // ID de la empresa a la que pertenece el activo
    class: string; // Clase del activo (ej. maquinaria, equipo, etc.)
    type: string; // Tipo de activo (ej. vehículo, maquinaria, etc.)
    category?: string; // Categoría del activo (ej. equipo de oficina, maquinaria pesada, etc.)
    capacity?: string; // Capacidad del activo (ej. toneladas, litros, etc.)
    model?: string; // Modelo del activo (ej. modelo de vehículo, modelo de maquinaria, etc.)
    serialNumber?: string; // Número de serie del activo
    location?: string; // Ubicación del activo (ej. planta, almacén, etc.)
    status: 'active' | 'inactive'; // Estado del activo
    images?: string[]; // URLs de imágenes del activo
    fabricationDate?: Date; // Fecha de fabricación del activ
}

// Interface para usuario
export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role: 'admin' | 'user' | 'viewer';
  avatar?: string;
}

