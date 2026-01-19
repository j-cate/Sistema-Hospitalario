import { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { 
  Search, 
  Plus, 
  FileText, 
  Trash2,
  Printer,
  DollarSign
} from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';

export function Facturacion() {
  const [selectedFactura, setSelectedFactura] = useState<any>(null);

  const facturasAbiertas = [
    {
      numero: 'FAC-001245',
      paciente: 'María José González López',
      dpi: '2345678901234',
      habitacion: '201',
      doctor: 'Dr. Carlos Ramírez',
      fechaIngreso: '15/01/2026',
      dias: 3,
      subtotal: 8450.00,
      anticipo: 2000.00,
      saldo: 6450.00,
      items: 12
    },
    {
      numero: 'FAC-001246',
      paciente: 'Carlos Eduardo Méndez Ruiz',
      dpi: '3456789012345',
      habitacion: '203',
      doctor: 'Dr. Roberto López',
      fechaIngreso: '13/01/2026',
      dias: 5,
      subtotal: 15200.00,
      anticipo: 5000.00,
      saldo: 10200.00,
      items: 25
    },
    {
      numero: 'FAC-001247',
      paciente: 'Ana Patricia Rodríguez',
      dpi: '4567890123456',
      habitacion: '205',
      doctor: 'Dra. Elena Morales',
      fechaIngreso: '16/01/2026',
      dias: 2,
      subtotal: 4200.00,
      anticipo: 1000.00,
      saldo: 3200.00,
      items: 8
    },
  ];

  const facturasCerradas = [
    {
      numero: 'FAC-001242',
      paciente: 'Luis Alberto Hernández',
      dpi: '5678901234567',
      doctor: 'Dr. Jorge García',
      fechaEmision: '15/01/2026',
      total: 3450.00,
      pagado: 3450.00,
      formaPago: 'Efectivo',
      estado: 'Pagada'
    },
    {
      numero: 'FAC-001243',
      paciente: 'Sofia Méndez Torres',
      dpi: '6789012345678',
      doctor: 'Dra. María Rodríguez',
      fechaEmision: '16/01/2026',
      total: 5800.00,
      pagado: 5800.00,
      formaPago: 'Tarjeta',
      estado: 'Pagada'
    },
    {
      numero: 'FAC-001244',
      paciente: 'Pedro Gómez Silva',
      dpi: '7890123456789',
      doctor: 'Dr. Carlos Ramírez',
      fechaEmision: '17/01/2026',
      total: 2150.00,
      pagado: 2150.00,
      formaPago: 'Transferencia',
      estado: 'Pagada'
    },
  ];

  const FacturaDetalle = ({ factura }: any) => (
    <div className="bg-white p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-blue-600">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">+</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-blue-900">Sanatorio La Fe</h1>
              <p className="text-sm text-gray-600 italic">Bienestar y salud a su alcance</p>
            </div>
          </div>
          <div className="text-sm text-gray-600 space-y-1">
            <p>5ta Avenida 12-34 Zona 10, Ciudad de Guatemala</p>
            <p>Tel: 2345-6789 / 2345-6790</p>
            <p>Email: info@sanatoriolafe.gt</p>
          </div>
        </div>
        <div className="text-right">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-lg mb-2">
            <p className="text-xs font-medium">FACTURA</p>
            <p className="text-xl font-bold">{factura.numero}</p>
          </div>
          <p className="text-sm text-gray-600">Fecha: {factura.fechaIngreso}</p>
          <Badge className="mt-2 bg-orange-500">Abierta</Badge>
        </div>
      </div>

      {/* Patient and Medical Info */}
      <div className="grid grid-cols-2 gap-6 mb-6 pb-4 border-b">
        <div>
          <h3 className="font-bold text-gray-700 mb-2">DATOS DEL PACIENTE</h3>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Nombre:</span> {factura.paciente}</p>
            <p><span className="font-medium">DPI:</span> {factura.dpi}</p>
            <p><span className="font-medium">NIT:</span> CF</p>
            <p><span className="font-medium">Habitación:</span> {factura.habitacion}</p>
            <p><span className="font-medium">Origen:</span> Hospitalización</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-gray-700 mb-2">DATOS CLÍNICOS</h3>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Médico Tratante:</span> {factura.doctor}</p>
            <p><span className="font-medium">Tipo de Servicio:</span> Hospitalización</p>
            <p><span className="font-medium">Fecha Ingreso:</span> {factura.fechaIngreso}</p>
            <p><span className="font-medium">Días:</span> {factura.dias}</p>
            <p><span className="font-medium">Forma de Pago:</span> Mixto</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-6">
        <h3 className="font-bold text-gray-700 mb-3">DETALLE DE FACTURA</h3>
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-2 border">Cantidad</th>
              <th className="text-left p-2 border">Descripción</th>
              <th className="text-right p-2 border">Precio Unit.</th>
              <th className="text-right p-2 border">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border">3</td>
              <td className="p-2 border">Habitación Privada - Día</td>
              <td className="text-right p-2 border">Q 800.00</td>
              <td className="text-right p-2 border">Q 2,400.00</td>
            </tr>
            <tr>
              <td className="p-2 border">1</td>
              <td className="p-2 border">Consulta Médica</td>
              <td className="text-right p-2 border">Q 350.00</td>
              <td className="text-right p-2 border">Q 350.00</td>
            </tr>
            <tr>
              <td className="p-2 border">2</td>
              <td className="p-2 border">Hemograma Completo</td>
              <td className="text-right p-2 border">Q 250.00</td>
              <td className="text-right p-2 border">Q 500.00</td>
            </tr>
            <tr>
              <td className="p-2 border">15</td>
              <td className="p-2 border">Paracetamol 500mg</td>
              <td className="text-right p-2 border">Q 8.00</td>
              <td className="text-right p-2 border">Q 120.00</td>
            </tr>
            <tr>
              <td className="p-2 border">3</td>
              <td className="p-2 border">Suero Fisiológico 500ml</td>
              <td className="text-right p-2 border">Q 45.00</td>
              <td className="text-right p-2 border">Q 135.00</td>
            </tr>
            <tr>
              <td className="p-2 border">6</td>
              <td className="p-2 border">Atención de Enfermería</td>
              <td className="text-right p-2 border">Q 150.00</td>
              <td className="text-right p-2 border">Q 900.00</td>
            </tr>
            <tr>
              <td className="p-2 border">1</td>
              <td className="p-2 border">Radiografía de Tórax</td>
              <td className="text-right p-2 border">Q 450.00</td>
              <td className="text-right p-2 border">Q 450.00</td>
            </tr>
            <tr>
              <td className="p-2 border">12</td>
              <td className="p-2 border">Amoxicilina 500mg</td>
              <td className="text-right p-2 border">Q 12.00</td>
              <td className="text-right p-2 border">Q 144.00</td>
            </tr>
            <tr>
              <td className="p-2 border">3</td>
              <td className="p-2 border">Alimentación Completa</td>
              <td className="text-right p-2 border">Q 120.00</td>
              <td className="text-right p-2 border">Q 360.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-6">
        <div className="w-80 space-y-2">
          <div className="flex justify-between text-sm py-2 border-b">
            <span className="font-medium">Subtotal:</span>
            <span>Q {factura.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b">
            <span className="font-medium">Descuento:</span>
            <span>Q 0.00</span>
          </div>
          <div className="flex justify-between text-lg font-bold py-2 bg-blue-50 px-3 rounded">
            <span>TOTAL:</span>
            <span className="text-blue-600">Q {factura.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-t border-dashed">
            <span className="font-medium text-green-600">Anticipo:</span>
            <span className="text-green-600">Q {factura.anticipo.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold py-2 bg-orange-50 px-3 rounded">
            <span className="text-orange-600">SALDO PENDIENTE:</span>
            <span className="text-orange-600">Q {factura.saldo.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t pt-4 text-center text-xs text-gray-500">
        <p>*** FACTURA ABIERTA - Se pueden agregar más consumos ***</p>
        <p className="mt-2">Este documento se cerrará al momento del alta del paciente</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <Tabs defaultValue="abiertas" className="w-full">
        <TabsList>
          <TabsTrigger value="abiertas">
            Facturas Abiertas
            <Badge className="ml-2 bg-orange-500">{facturasAbiertas.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="cerradas">Facturas Cerradas</TabsTrigger>
        </TabsList>

        <TabsContent value="abiertas" className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Facturas Abiertas</h3>
                <p className="text-sm text-gray-500">Pacientes hospitalizados con facturación en curso</p>
              </div>
            </div>
          </Card>

          <div className="grid gap-4">
            {facturasAbiertas.map((factura) => (
              <Card key={factura.numero} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-800">{factura.numero}</h3>
                      <Badge className="bg-orange-500">Abierta</Badge>
                      <Badge variant="outline">{factura.dias} días</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Paciente:</span> {factura.paciente}
                      </div>
                      <div>
                        <span className="font-medium">Habitación:</span> {factura.habitacion}
                      </div>
                      <div>
                        <span className="font-medium">Doctor:</span> {factura.doctor}
                      </div>
                      <div>
                        <span className="font-medium">Ingreso:</span> {factura.fechaIngreso}
                      </div>
                      <div className="font-semibold text-blue-600">
                        Subtotal: Q {factura.subtotal.toFixed(2)}
                      </div>
                      <div className="font-semibold text-green-600">
                        Anticipo: Q {factura.anticipo.toFixed(2)}
                      </div>
                      <div className="col-span-2 font-bold text-orange-600 text-base">
                        Saldo Pendiente: Q {factura.saldo.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row lg:flex-col gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                          <FileText className="w-4 h-4 mr-2" />
                          Ver Factura
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Factura {factura.numero}</DialogTitle>
                        </DialogHeader>
                        <FacturaDetalle factura={factura} />
                        <div className="flex gap-2 justify-end pt-4 border-t">
                          <Button variant="outline">
                            <Plus className="w-4 h-4 mr-2" />
                            Agregar Consumo
                          </Button>
                          <Button variant="outline">
                            <DollarSign className="w-4 h-4 mr-2" />
                            Registrar Pago
                          </Button>
                          <Button>
                            <Printer className="w-4 h-4 mr-2" />
                            Imprimir
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button size="sm" className="flex-1 lg:flex-none">
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 lg:flex-none">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Pago
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cerradas" className="space-y-4">
          <Card className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Facturas Cerradas</h3>
                <p className="text-sm text-gray-500">Historial de facturas completadas y pagadas</p>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Input type="date" className="flex-1 md:w-40" />
                <Button variant="outline">Buscar</Button>
              </div>
            </div>
          </Card>

          <div className="grid gap-4">
            {facturasCerradas.map((factura) => (
              <Card key={factura.numero} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-800">{factura.numero}</h3>
                      <Badge className="bg-green-500">Pagada</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Paciente:</span> {factura.paciente}
                      </div>
                      <div>
                        <span className="font-medium">Doctor:</span> {factura.doctor}
                      </div>
                      <div>
                        <span className="font-medium">Fecha:</span> {factura.fechaEmision}
                      </div>
                      <div>
                        <span className="font-medium">Forma de Pago:</span> {factura.formaPago}
                      </div>
                      <div className="font-bold text-green-600 text-base">
                        Total Pagado: Q {factura.total.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Ver
                    </Button>
                    <Button variant="outline" size="sm">
                      <Printer className="w-4 h-4 mr-2" />
                      Imprimir
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
