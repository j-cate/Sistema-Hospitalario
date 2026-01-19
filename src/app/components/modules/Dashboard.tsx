import { Card } from '@/app/components/ui/card';
import { 
  Users, 
  UserPlus, 
  Building2, 
  FileText, 
  DollarSign, 
  TrendingUp,
  AlertCircle,
  Activity
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DashboardProps {
  onNavigate: (module: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    {
      title: 'Pacientes Atendidos Hoy',
      value: '24',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-blue-500',
      trend: '+12%',
      module: 'pacientes'
    },
    {
      title: 'Pacientes Hospitalizados',
      value: '8',
      icon: <Building2 className="w-6 h-6" />,
      color: 'bg-purple-500',
      trend: '-2',
      module: 'hospitalizacion'
    },
    {
      title: 'Facturas Abiertas',
      value: '12',
      icon: <FileText className="w-6 h-6" />,
      color: 'bg-orange-500',
      trend: '+4',
      module: 'facturacion'
    },
    {
      title: 'Ingresos del Día',
      value: 'Q 18,450',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'bg-green-500',
      trend: '+8%',
      module: 'caja'
    },
  ];

  const ingresosMensuales = [
    { mes: 'Ene', ingresos: 85000 },
    { mes: 'Feb', ingresos: 92000 },
    { mes: 'Mar', ingresos: 78000 },
    { mes: 'Abr', ingresos: 105000 },
    { mes: 'May', ingresos: 98000 },
    { mes: 'Jun', ingresos: 112000 },
  ];

  const servicios = [
    { servicio: 'Consultas', cantidad: 145 },
    { servicio: 'Laboratorio', cantidad: 89 },
    { servicio: 'Cirugías', cantidad: 23 },
    { servicio: 'Imagenología', cantidad: 67 },
    { servicio: 'Emergencias', cantidad: 34 },
  ];

  const alertas = [
    { 
      tipo: 'Stock Bajo',
      mensaje: 'Paracetamol 500mg - Stock: 25 unidades',
      prioridad: 'alta',
      icon: <AlertCircle className="w-5 h-5" />
    },
    { 
      tipo: 'Paciente',
      mensaje: 'Juan Pérez - Habitación 203 - Requiere atención',
      prioridad: 'media',
      icon: <Activity className="w-5 h-5" />
    },
    { 
      tipo: 'Factura',
      mensaje: 'Factura #1245 pendiente de pago - 3 días',
      prioridad: 'media',
      icon: <FileText className="w-5 h-5" />
    },
    { 
      tipo: 'Stock Bajo',
      mensaje: 'Guantes quirúrgicos - Stock: 15 cajas',
      prioridad: 'baja',
      icon: <AlertCircle className="w-5 h-5" />
    },
  ];

  const pacientesHospitalizados = [
    { nombre: 'María González', habitacion: '201', doctor: 'Dr. Ramírez', dias: 3, estado: 'Estable' },
    { nombre: 'Carlos Méndez', habitacion: '203', doctor: 'Dr. López', dias: 5, estado: 'Observación' },
    { nombre: 'Ana Rodríguez', habitacion: '205', doctor: 'Dra. Morales', dias: 2, estado: 'Estable' },
    { nombre: 'Luis Hernández', habitacion: '207', doctor: 'Dr. García', dias: 7, estado: 'Recuperación' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card 
            key={index} 
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onNavigate(stat.module)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">{stat.trend}</span>
                </div>
              </div>
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ingresos Mensuales */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Ingresos Mensuales (Q)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ingresosMensuales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => `Q ${value.toLocaleString()}`} />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="#3b82f6" strokeWidth={2} name="Ingresos" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Servicios Más Utilizados */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Servicios Más Utilizados (Último Mes)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={servicios}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="servicio" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cantidad" fill="#10b981" name="Cantidad" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pacientes Hospitalizados */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Pacientes Hospitalizados</h3>
            <button 
              onClick={() => onNavigate('hospitalizacion')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {pacientesHospitalizados.map((paciente, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{paciente.nombre}</p>
                  <p className="text-sm text-gray-500">
                    Hab. {paciente.habitacion} • {paciente.doctor} • {paciente.dias} días
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  paciente.estado === 'Estable' ? 'bg-green-100 text-green-700' :
                  paciente.estado === 'Observación' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {paciente.estado}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Alertas y Notificaciones */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Alertas y Notificaciones</h3>
            <span className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
              {alertas.length} pendientes
            </span>
          </div>
          <div className="space-y-3">
            {alertas.map((alerta, index) => (
              <div 
                key={index} 
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  alerta.prioridad === 'alta' ? 'bg-red-50 border border-red-200' :
                  alerta.prioridad === 'media' ? 'bg-yellow-50 border border-yellow-200' :
                  'bg-gray-50 border border-gray-200'
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  alerta.prioridad === 'alta' ? 'bg-red-100 text-red-600' :
                  alerta.prioridad === 'media' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {alerta.icon}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{alerta.tipo}</p>
                  <p className="text-sm text-gray-600 mt-1">{alerta.mensaje}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => onNavigate('pacientes-nuevo')}
            className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <UserPlus className="w-8 h-8 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">Nuevo Paciente</span>
          </button>
          <button 
            onClick={() => onNavigate('consultas-nueva')}
            className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <FileText className="w-8 h-8 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">Nueva Consulta</span>
          </button>
          <button 
            onClick={() => onNavigate('hospitalizacion-nuevo')}
            className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <Building2 className="w-8 h-8 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">Nuevo Ingreso</span>
          </button>
          <button 
            onClick={() => onNavigate('laboratorio-nueva')}
            className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <Activity className="w-8 h-8 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">Orden de Lab</span>
          </button>
        </div>
      </Card>
    </div>
  );
}
