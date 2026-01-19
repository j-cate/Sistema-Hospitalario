import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Search, Shield, UserCog } from 'lucide-react';

export function Usuarios() {
  const usuarios = [
    {
      id: '001',
      nombre: 'Admin Principal',
      usuario: 'admin',
      email: 'admin@sanatoriolafe.gt',
      rol: 'Administrador',
      estado: 'Activo',
      ultimaConexion: '18/01/2026 08:00'
    },
    {
      id: '002',
      nombre: 'María López',
      usuario: 'mlopez',
      email: 'mlopez@sanatoriolafe.gt',
      rol: 'Enfermería',
      estado: 'Activo',
      ultimaConexion: '18/01/2026 07:30'
    },
    {
      id: '003',
      nombre: 'Carlos Méndez',
      usuario: 'cmendez',
      email: 'cmendez@sanatoriolafe.gt',
      rol: 'Laboratorio',
      estado: 'Activo',
      ultimaConexion: '18/01/2026 09:15'
    },
    {
      id: '004',
      nombre: 'Ana Rodríguez',
      usuario: 'arodriguez',
      email: 'arodriguez@sanatoriolafe.gt',
      rol: 'Caja',
      estado: 'Activo',
      ultimaConexion: '18/01/2026 08:45'
    },
  ];

  const roles = [
    { nombre: 'Administrador', usuarios: 2, color: 'bg-red-500' },
    { nombre: 'Doctor', usuarios: 8, color: 'bg-blue-500' },
    { nombre: 'Enfermería', usuarios: 12, color: 'bg-green-500' },
    { nombre: 'Laboratorio', usuarios: 4, color: 'bg-purple-500' },
    { nombre: 'Caja', usuarios: 3, color: 'bg-orange-500' },
    { nombre: 'Farmacia', usuarios: 2, color: 'bg-pink-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Total Usuarios</p>
            <p className="text-3xl font-bold text-blue-600">31</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Usuarios Activos</p>
            <p className="text-3xl font-bold text-green-600">29</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">En Línea</p>
            <p className="text-3xl font-bold text-purple-600">8</p>
          </div>
        </Card>
        <Card className="p-4">
          <div>
            <p className="text-sm text-gray-500">Roles</p>
            <p className="text-3xl font-bold text-orange-600">{roles.length}</p>
          </div>
        </Card>
      </div>

      {/* Roles */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Roles del Sistema</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {roles.map((rol, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 ${rol.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                <Shield className="w-6 h-6 text-white" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">{rol.nombre}</p>
              <p className="text-2xl font-bold text-gray-700 mt-1">{rol.usuarios}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Users List */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Usuarios del Sistema</h3>
          <Button>Nuevo Usuario</Button>
        </div>

        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input placeholder="Buscar usuario..." className="pl-10" />
          </div>
        </div>

        <div className="space-y-3">
          {usuarios.map((usuario) => (
            <Card key={usuario.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <UserCog className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-800">{usuario.nombre}</h4>
                      <Badge>{usuario.rol}</Badge>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        {usuario.estado}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {usuario.usuario} • {usuario.email}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Última conexión: {usuario.ultimaConexion}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Editar</Button>
                  <Button variant="outline" size="sm">Permisos</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
