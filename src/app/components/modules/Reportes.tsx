import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FileDown, Printer } from 'lucide-react';

export function Reportes() {
  const ingresosPorMes = [
    { mes: 'Enero', ingresos: 85000, consultas: 245, hospitalizaciones: 34 },
    { mes: 'Febrero', ingresos: 92000, consultas: 289, hospitalizaciones: 41 },
    { mes: 'Marzo', ingresos: 78000, consultas: 223, hospitalizaciones: 28 },
    { mes: 'Abril', ingresos: 105000, consultas: 312, hospitalizaciones: 45 },
    { mes: 'Mayo', ingresos: 98000, consultas: 278, hospitalizaciones: 39 },
    { mes: 'Junio', ingresos: 112000, consultas: 334, hospitalizaciones: 52 },
  ];

  const ingresosPorDoctor = [
    { doctor: 'Dr. Ramírez', ingresos: 45000, pacientes: 145 },
    { doctor: 'Dr. López', ingresos: 38000, pacientes: 89 },
    { doctor: 'Dra. Morales', ingresos: 52000, pacientes: 234 },
    { doctor: 'Dr. García', ingresos: 41000, pacientes: 178 },
  ];

  const formasPago = [
    { nombre: 'Efectivo', valor: 125000 },
    { nombre: 'Tarjeta', valor: 98000 },
    { nombre: 'Transferencia', valor: 45000 },
    { nombre: 'Seguro', valor: 67000 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="ingresos" className="w-full">
        <TabsList>
          <TabsTrigger value="ingresos">Ingresos</TabsTrigger>
          <TabsTrigger value="doctores">Por Doctor</TabsTrigger>
          <TabsTrigger value="pagos">Formas de Pago</TabsTrigger>
          <TabsTrigger value="servicios">Servicios</TabsTrigger>
        </TabsList>

        <TabsContent value="ingresos" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Reporte de Ingresos</h3>
                <p className="text-sm text-gray-500">Análisis mensual de ingresos</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <FileDown className="w-4 h-4 mr-2" />
                  Excel
                </Button>
                <Button variant="outline">
                  <Printer className="w-4 h-4 mr-2" />
                  PDF
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700 font-semibold">Total Ingresos</p>
                <p className="text-2xl font-bold text-blue-700">Q 570,000</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700 font-semibold">Promedio Mensual</p>
                <p className="text-2xl font-bold text-green-700">Q 95,000</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-700 font-semibold">Total Pacientes</p>
                <p className="text-2xl font-bold text-purple-700">1,681</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-orange-700 font-semibold">Ticket Promedio</p>
                <p className="text-2xl font-bold text-orange-700">Q 339</p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={ingresosPorMes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip formatter={(value) => `Q ${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="ingresos" fill="#3b82f6" name="Ingresos (Q)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="doctores" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Ingresos por Doctor</h3>
                <p className="text-sm text-gray-500">Rendimiento por médico</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <FileDown className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={ingresosPorDoctor}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="doctor" />
                <YAxis />
                <Tooltip formatter={(value) => `Q ${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="ingresos" fill="#10b981" name="Ingresos (Q)" />
                <Bar dataKey="pacientes" fill="#3b82f6" name="Pacientes" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="pagos" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Formas de Pago</h3>
                <p className="text-sm text-gray-500">Distribución de pagos</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={formasPago}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.nombre}: Q ${entry.valor.toLocaleString()}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="valor"
                  >
                    {formasPago.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `Q ${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-3">
                {formasPago.map((forma, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-semibold text-gray-800">{forma.nombre}</span>
                      </div>
                      <span className="text-lg font-bold text-gray-800">
                        Q {forma.valor.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          backgroundColor: COLORS[index % COLORS.length],
                          width: `${(forma.valor / formasPago.reduce((sum, f) => sum + f.valor, 0)) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="servicios" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Reporte de Servicios</h3>
                <p className="text-sm text-gray-500">Servicios más utilizados</p>
              </div>
              <div className="flex gap-4 items-end">
                <div>
                  <Label htmlFor="fechaInicio">Fecha Inicio</Label>
                  <Input id="fechaInicio" type="date" className="w-40" />
                </div>
                <div>
                  <Label htmlFor="fechaFin">Fecha Fin</Label>
                  <Input id="fechaFin" type="date" className="w-40" />
                </div>
                <Button>Generar</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2">Consultas</h4>
                <p className="text-3xl font-bold text-blue-600">1,681</p>
                <p className="text-sm text-gray-600 mt-1">Q 588,350 generados</p>
              </div>
              <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2">Hospitalizaciones</h4>
                <p className="text-3xl font-bold text-green-600">239</p>
                <p className="text-sm text-gray-600 mt-1">Q 1,195,000 generados</p>
              </div>
              <div className="p-6 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-2">Laboratorio</h4>
                <p className="text-3xl font-bold text-purple-600">892</p>
                <p className="text-sm text-gray-600 mt-1">Q 223,000 generados</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
