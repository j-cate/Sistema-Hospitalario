import { useState } from 'react';
import { Sidebar } from '@/app/components/layout/Sidebar';
import { Header } from '@/app/components/layout/Header';
import { Dashboard } from '@/app/components/modules/Dashboard';
import { Pacientes } from '@/app/components/modules/Pacientes';
import { Doctores } from '@/app/components/modules/Doctores';
import { Usuarios } from '@/app/components/modules/Usuarios';
import { Consultas } from '@/app/components/modules/Consultas';
import { Hospitalizacion } from '@/app/components/modules/Hospitalizacion';
import { Articulos } from '@/app/components/modules/Articulos';
import { Laboratorio } from '@/app/components/modules/Laboratorio';
import { Facturacion } from '@/app/components/modules/Facturacion';
import { Caja } from '@/app/components/modules/Caja';
import { Reportes } from '@/app/components/modules/Reportes';
import { Configuracion } from '@/app/components/modules/Configuracion';

export default function App() {
  const [currentModule, setCurrentModule] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderModule = () => {
    switch (currentModule) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentModule} />;
      case 'pacientes':
      case 'pacientes-nuevo':
        return <Pacientes />;
      case 'doctores':
      case 'doctores-nuevo':
        return <Doctores />;
      case 'usuarios':
      case 'usuarios-nuevo':
        return <Usuarios />;
      case 'consultas':
      case 'consultas-nueva':
        return <Consultas />;
      case 'hospitalizacion':
      case 'hospitalizacion-nuevo':
        return <Hospitalizacion />;
      case 'articulos':
      case 'articulos-categorias':
        return <Articulos />;
      case 'laboratorio':
      case 'laboratorio-nueva':
        return <Laboratorio />;
      case 'facturacion':
      case 'facturacion-cerradas':
        return <Facturacion />;
      case 'caja':
      case 'caja-apertura':
        return <Caja />;
      case 'reportes':
        return <Reportes />;
      case 'configuracion':
        return <Configuracion />;
      default:
        return <Dashboard onNavigate={setCurrentModule} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        currentModule={currentModule}
        onNavigate={setCurrentModule}
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          currentModule={currentModule}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className="flex-1 overflow-auto p-6">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}