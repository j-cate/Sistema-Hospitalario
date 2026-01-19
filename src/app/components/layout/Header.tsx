import { Bell, Menu, Search } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface HeaderProps {
  currentModule: string;
  onToggleSidebar: () => void;
}

const moduleNames: Record<string, string> = {
  dashboard: 'Dashboard',
  pacientes: 'Pacientes',
  'pacientes-nuevo': 'Nuevo Paciente',
  doctores: 'Doctores',
  'doctores-nuevo': 'Nuevo Doctor',
  usuarios: 'Usuarios',
  'usuarios-nuevo': 'Nuevo Usuario',
  consultas: 'Consultas',
  'consultas-nueva': 'Nueva Consulta',
  hospitalizacion: 'Hospitalización',
  'hospitalizacion-nuevo': 'Nuevo Ingreso',
  articulos: 'Artículos',
  'articulos-categorias': 'Categorías de Artículos',
  laboratorio: 'Laboratorio',
  'laboratorio-nueva': 'Nueva Orden',
  facturacion: 'Facturación',
  'facturacion-cerradas': 'Facturas Cerradas',
  caja: 'Caja',
  'caja-apertura': 'Apertura/Cierre de Caja',
  reportes: 'Reportes',
  configuracion: 'Configuración',
};

export function Header({ currentModule, onToggleSidebar }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {moduleNames[currentModule] || 'Sanatorio La Fe'}
            </h2>
            <p className="text-sm text-gray-500">
              {new Date().toLocaleDateString('es-GT', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2 w-64">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
              3
            </Badge>
          </button>

          {/* Quick Stats */}
          <div className="hidden lg:flex items-center gap-4 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-xs text-gray-500">Pacientes Hospitalizados</p>
              <p className="text-lg font-bold text-blue-600">8</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Facturas Abiertas</p>
              <p className="text-lg font-bold text-orange-600">12</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
