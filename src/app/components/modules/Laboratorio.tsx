import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { FlaskConical, FileText, CheckCircle, Clock } from 'lucide-react';

export function Laboratorio() {
  const ordenes = [
    {
      orden: 'LAB-2026-0045',
      paciente: 'María José González López',
      doctor: 'Dr. Carlos Ramírez',
      examen: 'Hemograma Completo',
      fecha: '18/01/2026 09:30',
      estado: 'En Proceso',
      prioridad: 'Normal'
    },
    {
      orden: 'LAB-2026-0046',
      paciente: 'Carlos Eduardo Méndez',
      doctor: 'Dr. Roberto López',
      examen: 'Examen General de Orina',
      fecha: '18/01/2026 10:15',
      estado: 'Pendiente',
      prioridad: 'Normal'
    },
    {
      orden: 'LAB-2026-0047',
      paciente: 'Ana Patricia Rodríguez',
      doctor: 'Dra. Elena Morales',
      examen: 'Glucosa en Sangre',
      fecha: '18/01/2026 11:00',
      estado: 'Completado',
      prioridad: 'Urgente'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pendientes</p>
              <p className="text-3xl font-bold text-orange-600">5</p>
            </div>
            <Clock className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">En Proceso</p>
              <p className="text-3xl font-bold text-blue-600">3</p>
            </div>
            <FlaskConical className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Completados Hoy</p>
              <p className="text-3xl font-bold text-green-600">12</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Órdenes de Laboratorio</h3>
          <Button>Nueva Orden</Button>
        </div>

        <div className="space-y-4">
          {ordenes.map((orden, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FlaskConical className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-lg font-bold text-gray-800">{orden.orden}</h4>
                      <Badge className={
                        orden.estado === 'Completado' ? 'bg-green-500' :
                        orden.estado === 'En Proceso' ? 'bg-blue-500' :
                        'bg-orange-500'
                      }>
                        {orden.estado}
                      </Badge>
                      {orden.prioridad === 'Urgente' && (
                        <Badge className="bg-red-500">Urgente</Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <p><span className="font-semibold">Paciente:</span> {orden.paciente}</p>
                      <p><span className="font-semibold">Doctor:</span> {orden.doctor}</p>
                      <p><span className="font-semibold">Examen:</span> {orden.examen}</p>
                      <p><span className="font-semibold">Fecha:</span> {orden.fecha}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {orden.estado === 'Completado' ? (
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Ver Resultados
                    </Button>
                  ) : (
                    <Button size="sm">Procesar</Button>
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
