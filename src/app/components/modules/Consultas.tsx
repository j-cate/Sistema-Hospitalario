import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Stethoscope, Plus, FileText } from 'lucide-react';

export function Consultas() {
  const consultas = [
    {
      id: 'CONS-001',
      paciente: 'Luis Alberto Hernández',
      doctor: 'Dr. Carlos Ramírez',
      hora: '09:00',
      motivo: 'Control - Hipertensión',
      estado: 'En Atención',
      tipo: 'Control'
    },
    {
      id: 'CONS-002',
      paciente: 'Sofía Méndez Torres',
      doctor: 'Dra. Elena Morales',
      hora: '09:30',
      motivo: 'Dolor de garganta',
      estado: 'En Espera',
      tipo: 'Primera Vez'
    },
    {
      id: 'CONS-003',
      paciente: 'Pedro Gómez Silva',
      doctor: 'Dr. Roberto López',
      hora: '10:00',
      motivo: 'Consulta pre-operatoria',
      estado: 'Programada',
      tipo: 'Pre-operatoria'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">En Atención</p>
            <p className="text-3xl font-bold text-blue-600">1</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">En Espera</p>
            <p className="text-3xl font-bold text-orange-600">2</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Atendidas Hoy</p>
            <p className="text-3xl font-bold text-green-600">18</p>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Consultas del Día</h3>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nueva Consulta
          </Button>
        </div>

        <div className="space-y-4">
          {consultas.map((consulta) => (
            <Card key={consulta.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-lg font-bold text-gray-800">{consulta.paciente}</h4>
                      <Badge className={
                        consulta.estado === 'En Atención' ? 'bg-blue-500' :
                        consulta.estado === 'En Espera' ? 'bg-orange-500' :
                        'bg-gray-500'
                      }>
                        {consulta.estado}
                      </Badge>
                      <Badge variant="outline">{consulta.tipo}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <p><span className="font-semibold">Hora:</span> {consulta.hora}</p>
                      <p><span className="font-semibold">Doctor:</span> {consulta.doctor}</p>
                      <p className="col-span-2"><span className="font-semibold">Motivo:</span> {consulta.motivo}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Ver
                  </Button>
                  {consulta.estado === 'En Espera' && (
                    <Button size="sm">Iniciar Atención</Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
