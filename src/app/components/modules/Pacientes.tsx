import { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Search, Plus, Edit, Eye, FileText, Clock } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Textarea } from '@/app/components/ui/textarea';

export function Pacientes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPatient, setShowNewPatient] = useState(false);

  const pacientes = [
    {
      id: '001',
      nombre: 'María José González López',
      dpi: '2345678901234',
      telefono: '55443322',
      edad: 35,
      genero: 'F',
      sangre: 'O+',
      seguro: 'GS Medical',
      estado: 'Activo',
      ultimaConsulta: '15/01/2026'
    },
    {
      id: '002',
      nombre: 'Carlos Eduardo Méndez Ruiz',
      dpi: '3456789012345',
      telefono: '44332211',
      edad: 42,
      genero: 'M',
      sangre: 'A+',
      seguro: 'Privado',
      estado: 'Hospitalizado',
      ultimaConsulta: '18/01/2026'
    },
    {
      id: '003',
      nombre: 'Ana Patricia Rodríguez',
      dpi: '4567890123456',
      telefono: '33221100',
      edad: 28,
      genero: 'F',
      sangre: 'B+',
      seguro: 'Sin seguro',
      estado: 'Activo',
      ultimaConsulta: '17/01/2026'
    },
    {
      id: '004',
      nombre: 'Luis Alberto Hernández',
      dpi: '5678901234567',
      telefono: '22110099',
      edad: 56,
      genero: 'M',
      sangre: 'AB+',
      seguro: 'IGSS',
      estado: 'Activo',
      ultimaConsulta: '16/01/2026'
    },
  ];

  const filteredPacientes = pacientes.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.dpi.includes(searchTerm) ||
    p.telefono.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <Tabs defaultValue="listado" className="w-full">
        <TabsList>
          <TabsTrigger value="listado">Listado de Pacientes</TabsTrigger>
          <TabsTrigger value="nuevo">Nuevo Paciente</TabsTrigger>
        </TabsList>

        <TabsContent value="listado" className="space-y-4">
          {/* Search and Actions */}
          <Card className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full md:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Buscar por nombre, DPI o teléfono..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Button className="flex-1 md:flex-none">
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Paciente
                </Button>
              </div>
            </div>
          </Card>

          {/* Patient List */}
          <div className="grid gap-4">
            {filteredPacientes.map((paciente) => (
              <Card key={paciente.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                      {paciente.nombre.split(' ')[0][0]}{paciente.nombre.split(' ')[2]?.[0] || paciente.nombre.split(' ')[1][0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-800 truncate">{paciente.nombre}</h3>
                        <Badge variant={paciente.estado === 'Hospitalizado' ? 'default' : 'secondary'}>
                          {paciente.estado}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">DPI:</span> {paciente.dpi}
                        </div>
                        <div>
                          <span className="font-medium">Tel:</span> {paciente.telefono}
                        </div>
                        <div>
                          <span className="font-medium">Edad:</span> {paciente.edad} años
                        </div>
                        <div>
                          <span className="font-medium">Sangre:</span> {paciente.sangre}
                        </div>
                        <div className="col-span-2">
                          <span className="font-medium">Seguro:</span> {paciente.seguro}
                        </div>
                        <div className="col-span-2">
                          <span className="font-medium">Última consulta:</span> {paciente.ultimaConsulta}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row lg:flex-col gap-2">
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <FileText className="w-4 h-4 mr-2" />
                      Historial
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <Edit className="w-4 h-4 mr-2" />
                      Editar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="nuevo">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Registro de Nuevo Paciente</h3>
            <form className="space-y-6">
              {/* Datos Personales */}
              <div>
                <h4 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">Datos Personales</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombre">Nombres *</Label>
                    <Input id="nombre" placeholder="Ej: María José" />
                  </div>
                  <div>
                    <Label htmlFor="apellidos">Apellidos *</Label>
                    <Input id="apellidos" placeholder="Ej: González López" />
                  </div>
                  <div>
                    <Label htmlFor="dpi">DPI (13 dígitos) *</Label>
                    <Input 
                      id="dpi" 
                      placeholder="2345678901234" 
                      maxLength={13}
                      pattern="[0-9]{13}"
                    />
                  </div>
                  <div>
                    <Label htmlFor="nit">NIT</Label>
                    <Input id="nit" placeholder="1234567-8" />
                  </div>
                  <div>
                    <Label htmlFor="fechaNacimiento">Fecha de Nacimiento *</Label>
                    <Input id="fechaNacimiento" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="genero">Género *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Masculino</SelectItem>
                        <SelectItem value="F">Femenino</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="estadoCivil">Estado Civil</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="soltero">Soltero/a</SelectItem>
                        <SelectItem value="casado">Casado/a</SelectItem>
                        <SelectItem value="union">Unión de Hecho</SelectItem>
                        <SelectItem value="viudo">Viudo/a</SelectItem>
                        <SelectItem value="divorciado">Divorciado/a</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tipoSangre">Tipo de Sangre</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Contacto */}
              <div>
                <h4 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">Información de Contacto</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telefono">Teléfono (8 dígitos) *</Label>
                    <Input 
                      id="telefono" 
                      placeholder="55443322" 
                      maxLength={8}
                      pattern="[0-9]{8}"
                    />
                  </div>
                  <div>
                    <Label htmlFor="telefonoEmergencia">Teléfono de Emergencia</Label>
                    <Input 
                      id="telefonoEmergencia" 
                      placeholder="55443322" 
                      maxLength={8}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" placeholder="ejemplo@correo.com" />
                  </div>
                  <div>
                    <Label htmlFor="contactoEmergencia">Nombre Contacto de Emergencia</Label>
                    <Input id="contactoEmergencia" placeholder="Nombre del contacto" />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="direccion">Dirección Completa *</Label>
                    <Textarea 
                      id="direccion" 
                      placeholder="Calle, zona, ciudad, departamento..."
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* Información Médica */}
              <div>
                <h4 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">Información Médica</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="seguro">Seguro Médico</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sin">Sin seguro</SelectItem>
                        <SelectItem value="igss">IGSS</SelectItem>
                        <SelectItem value="gs">GS Medical</SelectItem>
                        <SelectItem value="visión">Visión Mundial</SelectItem>
                        <SelectItem value="privado">Privado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="numeroSeguro">Número de Afiliación</Label>
                    <Input id="numeroSeguro" placeholder="Número de afiliación" />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="alergias">Alergias</Label>
                    <Textarea 
                      id="alergias" 
                      placeholder="Ingrese alergias conocidas (medicamentos, alimentos, etc.)"
                      rows={2}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="enfermedadesCronicas">Enfermedades Crónicas</Label>
                    <Textarea 
                      id="enfermedadesCronicas" 
                      placeholder="Diabetes, hipertensión, asma, etc."
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 justify-end pt-4 border-t">
                <Button variant="outline" type="button">
                  Cancelar
                </Button>
                <Button type="submit">
                  <Plus className="w-4 h-4 mr-2" />
                  Registrar Paciente
                </Button>
              </div>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
