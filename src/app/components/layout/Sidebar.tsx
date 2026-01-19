import { 
  Home, 
  Users, 
  Stethoscope, 
  UserCog, 
  ClipboardList, 
  Building2, 
  Package, 
  FlaskConical, 
  FileText, 
  DollarSign, 
  BarChart3, 
  Settings,
  ChevronDown,
  ChevronRight,
  X
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/app/components/ui/utils';

interface SidebarProps {
  currentModule: string;
  onNavigate: (module: string) => void;
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  subItems?: { id: string; label: string }[];
}

export function Sidebar({ currentModule, onNavigate, collapsed, onCollapse }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { 
      id: 'pacientes', 
      label: 'Pacientes', 
      icon: <Users className="w-5 h-5" />,
      subItems: [
        { id: 'pacientes', label: 'Listado' },
        { id: 'pacientes-nuevo', label: 'Nuevo Paciente' },
      ]
    },
    { 
      id: 'doctores', 
      label: 'Doctores', 
      icon: <Stethoscope className="w-5 h-5" />,
      subItems: [
        { id: 'doctores', label: 'Listado' },
        { id: 'doctores-nuevo', label: 'Nuevo Doctor' },
      ]
    },
    { 
      id: 'usuarios', 
      label: 'Usuarios', 
      icon: <UserCog className="w-5 h-5" />,
      subItems: [
        { id: 'usuarios', label: 'Listado' },
        { id: 'usuarios-nuevo', label: 'Nuevo Usuario' },
      ]
    },
    { 
      id: 'consultas', 
      label: 'Consultas', 
      icon: <ClipboardList className="w-5 h-5" />,
      subItems: [
        { id: 'consultas', label: 'En Curso' },
        { id: 'consultas-nueva', label: 'Nueva Consulta' },
      ]
    },
    { 
      id: 'hospitalizacion', 
      label: 'Hospitalización', 
      icon: <Building2 className="w-5 h-5" />,
      subItems: [
        { id: 'hospitalizacion', label: 'Pacientes Hospitalizados' },
        { id: 'hospitalizacion-nuevo', label: 'Nuevo Ingreso' },
      ]
    },
    { 
      id: 'articulos', 
      label: 'Artículos', 
      icon: <Package className="w-5 h-5" />,
      subItems: [
        { id: 'articulos', label: 'Inventario' },
        { id: 'articulos-categorias', label: 'Categorías' },
      ]
    },
    { 
      id: 'laboratorio', 
      label: 'Laboratorio', 
      icon: <FlaskConical className="w-5 h-5" />,
      subItems: [
        { id: 'laboratorio', label: 'Órdenes' },
        { id: 'laboratorio-nueva', label: 'Nueva Orden' },
      ]
    },
    { 
      id: 'facturacion', 
      label: 'Facturación', 
      icon: <FileText className="w-5 h-5" />,
      subItems: [
        { id: 'facturacion', label: 'Facturas Abiertas' },
        { id: 'facturacion-cerradas', label: 'Facturas Cerradas' },
      ]
    },
    { 
      id: 'caja', 
      label: 'Caja', 
      icon: <DollarSign className="w-5 h-5" />,
      subItems: [
        { id: 'caja', label: 'Movimientos' },
        { id: 'caja-apertura', label: 'Apertura/Cierre' },
      ]
    },
    { id: 'reportes', label: 'Reportes', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'configuracion', label: 'Configuración', icon: <Settings className="w-5 h-5" /> },
  ];

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const handleNavigation = (itemId: string) => {
    onNavigate(itemId);
  };

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => onCollapse(true)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed lg:relative inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white shadow-xl transition-transform duration-300 flex flex-col",
          collapsed ? "-translate-x-full lg:translate-x-0 lg:w-20" : "translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-blue-700 flex items-center justify-between">
          <div className={cn("flex items-center gap-3", collapsed && "lg:justify-center")}>
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-blue-900 font-bold text-xl">+</span>
            </div>
            {!collapsed && (
              <div>
                <h1 className="font-bold text-lg">Sanatorio La Fe</h1>
                <p className="text-xs text-blue-200">Bienestar y salud a su alcance</p>
              </div>
            )}
          </div>
          <button
            onClick={() => onCollapse(true)}
            className="lg:hidden p-1 hover:bg-blue-700 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {menuItems.map((item) => (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => {
                  if (item.subItems) {
                    toggleMenu(item.id);
                  } else {
                    handleNavigation(item.id);
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                  currentModule.startsWith(item.id)
                    ? "bg-blue-700 text-white"
                    : "hover:bg-blue-700/50 text-blue-100",
                  collapsed && "lg:justify-center"
                )}
              >
                {item.icon}
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                    {item.subItems && (
                      expandedMenus.includes(item.id) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )
                    )}
                  </>
                )}
              </button>
              
              {/* Submenu */}
              {item.subItems && expandedMenus.includes(item.id) && !collapsed && (
                <div className="ml-8 mt-1 space-y-1">
                  {item.subItems.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => handleNavigation(subItem.id)}
                      className={cn(
                        "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                        currentModule === subItem.id
                          ? "bg-blue-700 text-white"
                          : "hover:bg-blue-700/30 text-blue-100"
                      )}
                    >
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* User Info */}
        <div className={cn("p-4 border-t border-blue-700", collapsed && "lg:p-2")}>
          <div className={cn("flex items-center gap-3", collapsed && "lg:justify-center")}>
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold">AD</span>
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <p className="text-sm font-medium truncate">Admin</p>
                <p className="text-xs text-blue-300 truncate">Administrador</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
