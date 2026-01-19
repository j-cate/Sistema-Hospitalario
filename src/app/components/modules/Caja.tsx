import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { DollarSign, TrendingUp, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

export function Caja() {
  const movimientos = [
    {
      tipo: 'Ingreso',
      concepto: 'Pago Factura FAC-001244',
      paciente: 'Pedro Gómez Silva',
      monto: 2150.00,
      formaPago: 'Efectivo',
      hora: '08:45',
      usuario: 'Caja 1'
    },
    {
      tipo: 'Ingreso',
      concepto: 'Anticipo Hospitalización',
      paciente: 'María González',
      monto: 2000.00,
      formaPago: 'Tarjeta',
      hora: '09:30',
      usuario: 'Caja 1'
    },
    {
      tipo: 'Ingreso',
      concepto: 'Pago Consulta',
      paciente: 'Luis Hernández',
      monto: 350.00,
      formaPago: 'Efectivo',
      hora: '10:15',
      usuario: 'Caja 1'
    },
    {
      tipo: 'Egreso',
      concepto: 'Compra Suministros',
      paciente: '-',
      monto: 450.00,
      formaPago: 'Efectivo',
      hora: '11:00',
      usuario: 'Administración'
    },
  ];

  const totalIngresos = movimientos.filter(m => m.tipo === 'Ingreso').reduce((sum, m) => sum + m.monto, 0);
  const totalEgresos = movimientos.filter(m => m.tipo === 'Egreso').reduce((sum, m) => sum + m.monto, 0);
  const saldo = totalIngresos - totalEgresos;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Apertura de Caja</p>
              <p className="text-2xl font-bold text-gray-800">Q 1,000.00</p>
            </div>
            <DollarSign className="w-8 h-8 text-gray-600" />
          </div>
        </Card>
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-semibold">Ingresos</p>
              <p className="text-2xl font-bold text-green-700">Q {totalIngresos.toFixed(2)}</p>
            </div>
            <ArrowUpCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700 font-semibold">Egresos</p>
              <p className="text-2xl font-bold text-red-700">Q {totalEgresos.toFixed(2)}</p>
            </div>
            <ArrowDownCircle className="w-8 h-8 text-red-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-semibold">Saldo Total</p>
              <p className="text-2xl font-bold text-blue-700">Q {(1000 + saldo).toFixed(2)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* Resumen por Forma de Pago */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Resumen por Forma de Pago</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Efectivo</p>
            <p className="text-2xl font-bold text-gray-800">Q 2,500.00</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Tarjeta</p>
            <p className="text-2xl font-bold text-gray-800">Q 2,000.00</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Transferencia</p>
            <p className="text-2xl font-bold text-gray-800">Q 0.00</p>
          </div>
        </div>
      </Card>

      {/* Movimientos */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Movimientos del Día</h3>
          <Button>Cerrar Caja</Button>
        </div>

        <div className="space-y-3">
          {movimientos.map((mov, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  mov.tipo === 'Ingreso' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {mov.tipo === 'Ingreso' ? (
                    <ArrowUpCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <ArrowDownCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-800">{mov.concepto}</p>
                    <Badge className={mov.tipo === 'Ingreso' ? 'bg-green-500' : 'bg-red-500'}>
                      {mov.tipo}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    {mov.paciente !== '-' && `${mov.paciente} • `}
                    {mov.formaPago} • {mov.hora} • {mov.usuario}
                  </p>
                </div>
              </div>
              <div className={`text-right ${mov.tipo === 'Ingreso' ? 'text-green-600' : 'text-red-600'}`}>
                <p className="text-xl font-bold">
                  {mov.tipo === 'Ingreso' ? '+' : '-'} Q {mov.monto.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
