import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Building2, User, Clock, FileText } from 'lucide-react';

export function Hospitalizacion() {
  const hospitalizados = [
    {
      habitacion: '201',
      tipo: 'Privada',
      paciente: 'María José González López',
      edad: 35,
      doctor: 'Dr. Carlos Ramírez',
      diagnostico: 'Infección Respiratoria Aguda',
      ingreso: '15/01/2026 08:30',
      dias: 3,
      estado: 'Estable',
      factura: 'FAC-001245',
      saldo: 6450.00
    },
    {
      habitacion: '203',
      tipo: 'Privada',
      paciente: 'Carlos Eduardo Méndez Ruiz',
      edad: 42,
      doctor: 'Dr. Roberto López',
      diagnostico: 'Post-Operatorio Apendicitis',
      ingreso: '13/01/2026 14:15',
      dias: 5,
      estado: 'Recuperación',
      factura: 'FAC-001246',
      saldo: 10200.00
    },
    {
      habitacion: '205',
      tipo: 'Privada',
      paciente: 'Ana Patricia Rodríguez',
      edad: 28,
      doctor: 'Dra. Elena Morales',
      diagnostico: 'Observación - Dolor Abdominal',
      ingreso: '16/01/2026 19:45',
      dias: 2,
      estado: 'Observación',
      factura: 'FAC-001247',
      saldo: 3200.00
    },
  ];

  const habitacionesDisponibles = [
    { numero: '202', tipo: 'Privada', piso: 2 },
    { numero: '204', tipo: 'Privada', piso: 2 },
    { numero: '301', tipo: 'Compartida', piso: 3 },
    { numero: '302', tipo: 'Compartida', piso: 3 },
    { numero: '401', tipo: 'Suite', piso: 4 },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pacientes Hospitalizados</p>
              <p className="text-3xl font-bold text-blue-600">{hospitalizados.length}</p>
            </div>
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Habitaciones Ocupadas</p>
              <p className="text-3xl font-bold text-orange-600">8/15</p>
            </div>
            <Building2 className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Estancia Promedio</p>
              <p className="text-3xl font-bold text-green-600">4.2</p>
            </div>
            <Clock className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Altas Programadas Hoy</p>
              <p className="text-3xl font-bold text-purple-600">2</p>
            </div>
            <User className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Pacientes Hospitalizados */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Pacientes Hospitalizados</h3>
          <Button>Nuevo Ingreso</Button>
        </div>

        <div className="space-y-4">
          {hospitalizados.map((paciente, index) => (
            <Card key={index} className="p-6 bg-gradient-to-r from-blue-50 to-white border-l-4 border-blue-500">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      {paciente.habitacion}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">{paciente.paciente}</h4>
                      <p className="text-sm text-gray-500">{paciente.edad} años • {paciente.tipo}</p>
                    </div>
                    <Badge className={
                      paciente.estado === 'Estable' ? 'bg-green-500' :
                      paciente.estado === 'Recuperación' ? 'bg-blue-500' :
                      'bg-yellow-500'
                    }>
                      {paciente.estado}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1 text-sm">
                      <p><span className="font-semibold text-gray-700">Doctor:</span> {paciente.doctor}</p>
                      <p><span className="font-semibold text-gray-700">Diagnóstico:</span> {paciente.diagnostico}</p>
                      <p><span className="font-semibold text-gray-700">Ingreso:</span> {paciente.ingreso}</p>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p><span className="font-semibold text-gray-700">Días:</span> {paciente.dias} días</p>
                      <p><span className="font-semibold text-gray-700">Factura:</span> {paciente.factura}</p>
                      <p><span className="font-semibold text-orange-600">Saldo:</span> <span className="font-bold">Q {paciente.saldo.toFixed(2)}</span></p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row lg:flex-col gap-2 lg:w-36">
                  <Button variant="outline" size="sm" className="flex-1">
                    <FileText className="w-4 h-4 mr-2" />
                    Expediente
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Agregar Consumo
                  </Button>
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                    Alta Médica
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Habitaciones Disponibles */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Habitaciones Disponibles</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {habitacionesDisponibles.map((hab, index) => (
            <Card key={index} className="p-4 hover:shadow-lg transition-shadow cursor-pointer bg-green-50 border-green-200">
              <div className="text-center">
                <Building2 className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <p className="text-2xl font-bold text-gray-800">{hab.numero}</p>
                <p className="text-sm text-gray-600">{hab.tipo}</p>
                <p className="text-xs text-gray-500">Piso {hab.piso}</p>
                <Badge className="mt-2 bg-green-500">Disponible</Badge>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
