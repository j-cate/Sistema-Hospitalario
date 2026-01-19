import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Search, Plus, Stethoscope, Calendar } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';

export function Doctores() {
  const doctores = [
    {
      id: '001',
      nombre: 'Dr. Carlos Ramírez Juárez',
      colegiado: '12345',
      especialidad: 'Medicina Interna',
      telefono: '55443322',
      email: 'cramirez@sanatoriolafe.gt',
      turno: 'Matutino',
      estado: 'Activo',
      pacientesAtendidos: 145
    },
    {
      id: '002',
      nombre: 'Dr. Roberto López García',
      colegiado: '23456',
      especialidad: 'Cirugía General',
      telefono: '44332211',
      email: 'rlopez@sanatoriolafe.gt',
      turno: 'Vespertino',
      estado: 'Activo',
      pacientesAtendidos: 89
    },
    {
      id: '003',
      nombre: 'Dra. Elena Morales Torres',
      colegiado: '34567',
      especialidad: 'Pediatría',
      telefono: '33221100',
      email: 'emorales@sanatoriolafe.gt',
      turno: 'Matutino',
      estado: 'Activo',
      pacientesAtendidos: 234
    },
    {
      id: '004',
      nombre: 'Dr. Jorge García Méndez',
      colegiado: '45678',
      especialidad: 'Traumatología',
      telefono: '22110099',
      email: 'jgarcia@sanatoriolafe.gt',
      turno: 'Completo',
      estado: 'Activo',
      pacientesAtendidos: 178
    },
  ];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="listado" className="w-full">
        <TabsList>
          <TabsTrigger value="listado">Listado de Doctores</TabsTrigger>
          <TabsTrigger value="nuevo">Nuevo Doctor</TabsTrigger>
        </TabsList>

        <TabsContent value="listado" className="space-y-4">
          <Card className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full md:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input placeholder="Buscar doctor..." className="pl-10" />
                </div>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Doctor
              </Button>
            </div>
          </Card>

          <div className="grid gap-4">
            {doctores.map((doctor) => (
              <Card key={doctor.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                      <Stethoscope className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-800">{doctor.nombre}</h3>
                        <Badge>Colegiado {doctor.colegiado}</Badge>
                      </div>
                      <p className="text-blue-600 font-semibold mb-2">{doctor.especialidad}</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Tel:</span> {doctor.telefono}
                        </div>
                        <div>
                          <span className="font-medium">Email:</span> {doctor.email}
                        </div>
                        <div>
                          <span className="font-medium">Turno:</span> {doctor.turno}
                        </div>
                        <div>
                          <span className="font-medium">Pacientes:</span> {doctor.pacientesAtendidos}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      Horarios
                    </Button>
                    <Button variant="outline" size="sm">Ver Perfil</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="nuevo">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Registro de Nuevo Doctor</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nombreDoctor">Nombres Completos *</Label>
                  <Input id="nombreDoctor" placeholder="Nombre completo del doctor" />
                </div>
                <div>
                  <Label htmlFor="colegiado">Número de Colegiado *</Label>
                  <Input id="colegiado" placeholder="12345" />
                </div>
                <div>
                  <Label htmlFor="especialidad">Especialidad *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione especialidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medicina">Medicina Interna</SelectItem>
                      <SelectItem value="cirugia">Cirugía General</SelectItem>
                      <SelectItem value="pediatria">Pediatría</SelectItem>
                      <SelectItem value="ginecologia">Ginecología y Obstetricia</SelectItem>
                      <SelectItem value="traumatologia">Traumatología</SelectItem>
                      <SelectItem value="cardiologia">Cardiología</SelectItem>
                      <SelectItem value="dermatologia">Dermatología</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="telefonoDoctor">Teléfono (8 dígitos) *</Label>
                  <Input id="telefonoDoctor" placeholder="55443322" maxLength={8} />
                </div>
                <div>
                  <Label htmlFor="emailDoctor">Correo Electrónico *</Label>
                  <Input id="emailDoctor" type="email" placeholder="doctor@ejemplo.com" />
                </div>
                <div>
                  <Label htmlFor="turno">Turno de Trabajo</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione turno" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="matutino">Matutino (7:00 - 15:00)</SelectItem>
                      <SelectItem value="vespertino">Vespertino (15:00 - 23:00)</SelectItem>
                      <SelectItem value="nocturno">Nocturno (23:00 - 7:00)</SelectItem>
                      <SelectItem value="completo">Jornada Completa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-4 justify-end pt-4 border-t">
                <Button variant="outline" type="button">Cancelar</Button>
                <Button type="submit">
                  <Plus className="w-4 h-4 mr-2" />
                  Registrar Doctor
                </Button>
              </div>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
