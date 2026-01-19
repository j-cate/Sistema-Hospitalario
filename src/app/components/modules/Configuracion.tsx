import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Textarea } from '@/app/components/ui/textarea';
import { Save, Building2, FileText, Percent } from 'lucide-react';

export function Configuracion() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="sanatorio" className="w-full">
        <TabsList>
          <TabsTrigger value="sanatorio">Datos del Sanatorio</TabsTrigger>
          <TabsTrigger value="facturacion">Facturación</TabsTrigger>
          <TabsTrigger value="parametros">Parámetros</TabsTrigger>
        </TabsList>

        <TabsContent value="sanatorio" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Información del Sanatorio</h3>
                <p className="text-sm text-gray-500">Datos generales de la institución</p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="nombreSanatorio">Nombre del Sanatorio *</Label>
                  <Input id="nombreSanatorio" defaultValue="Sanatorio La Fe" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="eslogan">Eslogan</Label>
                  <Input id="eslogan" defaultValue="Bienestar y salud a su alcance" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="direccion">Dirección Completa *</Label>
                  <Textarea 
                    id="direccion" 
                    defaultValue="5ta Avenida 12-34 Zona 10, Ciudad de Guatemala, Guatemala"
                    rows={2}
                  />
                </div>
                <div>
                  <Label htmlFor="telefono1">Teléfono 1 *</Label>
                  <Input id="telefono1" defaultValue="2345-6789" />
                </div>
                <div>
                  <Label htmlFor="telefono2">Teléfono 2</Label>
                  <Input id="telefono2" defaultValue="2345-6790" />
                </div>
                <div>
                  <Label htmlFor="emailSanatorio">Correo Electrónico *</Label>
                  <Input id="emailSanatorio" type="email" defaultValue="info@sanatoriolafe.gt" />
                </div>
                <div>
                  <Label htmlFor="sitioWeb">Sitio Web</Label>
                  <Input id="sitioWeb" defaultValue="www.sanatoriolafe.gt" />
                </div>
                <div>
                  <Label htmlFor="nit">NIT *</Label>
                  <Input id="nit" defaultValue="12345678-9" />
                </div>
                <div>
                  <Label htmlFor="registroSanitario">Registro Sanitario</Label>
                  <Input id="registroSanitario" defaultValue="RS-2024-001234" />
                </div>
              </div>

              <div className="flex gap-4 justify-end pt-4 border-t">
                <Button variant="outline">Cancelar</Button>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="facturacion" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Configuración de Facturación</h3>
                <p className="text-sm text-gray-500">Series y parámetros de facturación</p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="serieFactura">Serie de Factura *</Label>
                  <Input id="serieFactura" defaultValue="FAC" />
                </div>
                <div>
                  <Label htmlFor="correlativoActual">Correlativo Actual *</Label>
                  <Input id="correlativoActual" defaultValue="001248" readOnly />
                </div>
                <div>
                  <Label htmlFor="resolucionSAT">Resolución SAT</Label>
                  <Input id="resolucionSAT" defaultValue="RES-2024-12345" />
                </div>
                <div>
                  <Label htmlFor="fechaResolucion">Fecha Resolución</Label>
                  <Input id="fechaResolucion" type="date" defaultValue="2024-01-15" />
                </div>
                <div>
                  <Label htmlFor="rangoInicio">Rango Inicio</Label>
                  <Input id="rangoInicio" defaultValue="000001" />
                </div>
                <div>
                  <Label htmlFor="rangoFin">Rango Fin</Label>
                  <Input id="rangoFin" defaultValue="100000" />
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-700 mb-4">Impuestos</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="iva">IVA (%)</Label>
                    <Input id="iva" type="number" defaultValue="12" />
                  </div>
                  <div>
                    <Label htmlFor="aplicarIVA">Aplicar IVA por defecto</Label>
                    <select className="w-full px-3 py-2 border rounded-lg">
                      <option value="si">Sí</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-end pt-4 border-t">
                <Button variant="outline">Cancelar</Button>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </Card>

          {/* Formas de Pago */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Formas de Pago</h3>
            <div className="space-y-2">
              {['Efectivo', 'Tarjeta', 'Transferencia', 'Cheque', 'Seguro'].map((forma, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">{forma}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="parametros" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                <Percent className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Parámetros Generales</h3>
                <p className="text-sm text-gray-500">Configuraciones del sistema</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">Facturación Abierta</p>
                    <p className="text-sm text-gray-600">Permitir agregar consumos durante hospitalización</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">Pagos Parciales</p>
                    <p className="text-sm text-gray-600">Permitir abonos antes de cerrar factura</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">Alertas de Stock Bajo</p>
                    <p className="text-sm text-gray-600">Notificar cuando el inventario esté bajo</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">Auditoría de Sistema</p>
                    <p className="text-sm text-gray-600">Registrar todas las acciones de usuarios</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div>
                  <Label htmlFor="diasAlertaFactura">Días para alertar factura pendiente</Label>
                  <Input id="diasAlertaFactura" type="number" defaultValue="3" />
                </div>
                <div>
                  <Label htmlFor="stockMinimo">Porcentaje stock mínimo (%)</Label>
                  <Input id="stockMinimo" type="number" defaultValue="30" />
                </div>
              </div>

              <div className="flex gap-4 justify-end pt-4 border-t">
                <Button variant="outline">Restaurar Valores</Button>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Configuración
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
