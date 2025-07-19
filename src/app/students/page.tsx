import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import {
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const students = [
  {
    id: 1,
    name: 'Ana Paula Silva',
    email: 'ana.silva@estudante.ifms.edu.br',
    phone: '(67) 99999-1234',
    registration: '20241001',
    course: 'Análise e Desenvolvimento de Sistemas',
    type: 'BOLSISTA',
    status: 'ATIVO',
    startDate: '2024-01-15',
    endDate: '2024-12-15',
    projects: ['Desenvolvimento de App Mobile para Agricultura'],
    photo: null,
  },
  {
    id: 2,
    name: 'Carlos Eduardo Santos',
    email: 'carlos.santos@estudante.ifms.edu.br',
    phone: '(67) 99888-5678',
    registration: '20241002',
    course: 'Engenharia de Computação',
    type: 'VOLUNTARIO',
    status: 'ATIVO',
    startDate: '2024-02-01',
    endDate: '2024-11-30',
    projects: ['Sistema IoT para Monitoramento Ambiental'],
    photo: null,
  },
  {
    id: 3,
    name: 'Maria Fernanda Costa',
    email: 'maria.costa@estudante.ifms.edu.br',
    phone: '(67) 98777-9012',
    registration: '20241003',
    course: 'Técnico em Informática',
    type: 'BOLSISTA',
    status: 'ATIVO',
    startDate: '2024-01-10',
    endDate: '2024-12-20',
    projects: ['Plataforma de E-learning Acessível', 'Desenvolvimento de App Mobile'],
    photo: null,
  },
  {
    id: 4,
    name: 'João Pedro Oliveira',
    email: 'joao.oliveira@estudante.ifms.edu.br',
    phone: '(67) 97666-3456',
    registration: '20241004',
    course: 'Análise e Desenvolvimento de Sistemas',
    type: 'BOLSISTA',
    status: 'INATIVO',
    startDate: '2023-08-01',
    endDate: '2024-07-31',
    projects: [],
    photo: null,
  },
];

const getTypeColor = (type: string) => {
  switch (type) {
    case 'BOLSISTA':
      return 'bg-green-100 text-green-800';
    case 'VOLUNTARIO':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'ATIVO':
      return 'bg-green-100 text-green-800';
    case 'INATIVO':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function StudentsPage() {
  return (
    <DashboardLayout>
      <div className="pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Estudantes</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie bolsistas e voluntários do Centro de Soluções Conectadas
          </p>
        </div>
        <Link
          href="/students/new"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
          Novo Estudante
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nome, email ou matrícula..."
                className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Todos os tipos</option>
            <option value="BOLSISTA">Bolsista</option>
            <option value="VOLUNTARIO">Voluntário</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Todos os status</option>
            <option value="ATIVO">Ativo</option>
            <option value="INATIVO">Inativo</option>
          </select>
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white overflow-hidden shadow rounded-lg"
          >
            <div className="px-6 py-4">
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                  <AcademicCapIcon className="h-6 w-6 text-gray-500" />
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-medium text-gray-900">
                    {student.name}
                  </h3>
                  <p className="text-sm text-gray-500">{student.registration}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(
                      student.type
                    )}`}
                  >
                    {student.type}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      student.status
                    )}`}
                  >
                    {student.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                <p className="mb-1">
                  <span className="font-medium">Email:</span> {student.email}
                </p>
                <p className="mb-1">
                  <span className="font-medium">Telefone:</span> {student.phone}
                </p>
                <p className="mb-1">
                  <span className="font-medium">Curso:</span> {student.course}
                </p>
                <p className="mb-2">
                  <span className="font-medium">Período:</span>{' '}
                  {new Date(student.startDate).toLocaleDateString('pt-BR')} -{' '}
                  {new Date(student.endDate).toLocaleDateString('pt-BR')}
                </p>
                {student.projects.length > 0 && (
                  <div>
                    <span className="font-medium">Projetos:</span>
                    <ul className="mt-1 space-y-1">
                      {student.projects.map((project, index) => (
                        <li key={index} className="text-xs bg-gray-100 rounded px-2 py-1">
                          {project}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-2">
              <Link
                href={`/students/${student.id}`}
                className="text-blue-600 hover:text-blue-900 text-sm font-medium"
              >
                <EyeIcon className="h-4 w-4 inline mr-1" />
                Ver
              </Link>
              <Link
                href={`/students/${student.id}/edit`}
                className="text-yellow-600 hover:text-yellow-900 text-sm font-medium"
              >
                <PencilIcon className="h-4 w-4 inline mr-1" />
                Editar
              </Link>
              <button className="text-red-600 hover:text-red-900 text-sm font-medium">
                <TrashIcon className="h-4 w-4 inline mr-1" />
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {students.length === 0 && (
        <div className="text-center py-12">
          <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Nenhum estudante encontrado
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Comece cadastrando um novo bolsista ou voluntário.
          </p>
          <div className="mt-6">
            <Link
              href="/students/new"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Novo Estudante
            </Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
