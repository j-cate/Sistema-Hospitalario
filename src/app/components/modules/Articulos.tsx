import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Search, AlertTriangle, Package } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

export function Articulos() {
  const inventario = [
    {
      codigo: 'MED-001',
      nombre: 'Paracetamol 500mg',
      categoria: 'Analgésicos',
      stock: 25,
      minimo: 50,
      precio: 8.00,
      ubicacion: 'A-12'
    },
    {
      codigo: 'MED-002',
      nombre: 'Amoxicilina 500mg',
      categoria: 'Antibióticos',
      stock: 180,
      minimo: 100,
      precio: 12.00,
      ubicacion: 'A-15'
    },
    {
      codigo: 'MAT-001',
      nombre: 'Guantes Quirúrgicos',
      categoria: 'Material Médico',
      stock: 15,
      minimo: 30,
      precio: 45.00,
      ubicacion: 'B-05'
    },
    {
      codigo: 'SUE-001',
      nombre: 'Suero Fisiológico 500ml',
      categoria: 'Soluciones y Sueros',
      stock: 85,
      minimo: 50,
      precio: 45.00,
      ubicacion: 'C-20'
    },
    {
      codigo: 'MED-003',
      nombre: 'Ibuprofeno 400mg',
      categoria: 'Antiinflamatorios',
      stock: 150,
      minimo: 80,
      precio: 10.00,
      ubicacion: 'A-18'
    },
  ];

  const categorias = [
    { nombre: 'Medicamentos', items: 245, valor: 125400 },
    { nombre: 'Material Médico', items: 89, valor: 45800 },
    { nombre: 'Soluciones y Sueros', items: 156, valor: 34200 },
    { nombre: 'Equipo Médico', items: 34, valor: 89500 },
  ];

  const stockBajo = inventario.filter(item => item.stock < item.minimo);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Total Artículos</p>
            <p className="text-3xl font-bold text-blue-600">524</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Valor Inventario</p>
            <p className="text-3xl font-bold text-green-600">Q 294,900</p>
          </div>
        </Card>
        <Card className="p-4 bg-orange-50 border-orange-200">
          <div>
            <p className="text-sm text-orange-600 font-semibold">Stock Bajo</p>
            <p className="text-3xl font-bold text-orange-600">{stockBajo.length}</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Categorías</p>
            <p className="text-3xl font-bold text-purple-600">{categorias.length}</p>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="inventario" className="w-full">
        <TabsList>
          <TabsTrigger value="inventario">Inventario</TabsTrigger>
          <TabsTrigger value="categorias">Categorías</TabsTrigger>
          <TabsTrigger value="alertas">
            Alertas
            {stockBajo.length > 0 && (
              <Badge className="ml-2 bg-orange-500">{stockBajo.length}</Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="inventario" className="space-y-4">
          <Card className="p-4">
            <div className="flex gap-4 items-center">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input placeholder="Buscar artículo..." className="pl-10" />
              </div>
              <Button>Nuevo Artículo</Button>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artículo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoría</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ubicación</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {inventario.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.codigo}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{item.nombre}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <Badge variant="outline">{item.categoria}</Badge>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {item.stock < item.minimo ? (
                          <span className="text-orange-600 font-semibold flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4" />
                            {item.stock}
                          </span>
                        ) : (
                          <span className="text-green-600 font-semibold">{item.stock}</span>
                        )}
                        <span className="text-gray-400 text-xs ml-1">(min: {item.minimo})</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">Q {item.precio.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{item.ubicacion}</td>
                      <td className="px-6 py-4 text-sm">
                        <Button variant="outline" size="sm">Editar</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="categorias" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categorias.map((cat, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{cat.nombre}</h3>
                      <p className="text-sm text-gray-500 mt-1">{cat.items} artículos</p>
                      <p className="text-lg font-semibold text-green-600 mt-2">
                        Q {cat.valor.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Ver</Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alertas" className="space-y-4">
          <Card className="p-4 bg-orange-50 border-orange-200">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <p className="text-sm font-semibold text-orange-800">
                {stockBajo.length} artículos con stock por debajo del mínimo
              </p>
            </div>
          </Card>

          <div className="grid gap-4">
            {stockBajo.map((item, index) => (
              <Card key={index} className="p-6 border-l-4 border-orange-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{item.nombre}</h3>
                    <p className="text-sm text-gray-500">{item.codigo} • {item.categoria}</p>
                    <div className="mt-2 flex items-center gap-4">
                      <span className="text-sm">
                        <span className="font-semibold text-orange-600">Stock Actual:</span> {item.stock}
                      </span>
                      <span className="text-sm">
                        <span className="font-semibold text-gray-700">Stock Mínimo:</span> {item.minimo}
                      </span>
                      <span className="text-sm">
                        <span className="font-semibold text-red-600">Faltante:</span> {item.minimo - item.stock}
                      </span>
                    </div>
                  </div>
                  <Button>Solicitar Reabastecimiento</Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
