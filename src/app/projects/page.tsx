import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import {
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const projects = [
  {
    id: 1,
    name: 'Desenvolvimento de App Mobile para Agricultura',
    description: 'Aplicativo para auxiliar pequenos produtores rurais',
    area: 'Tecnologia da Informação',
    status: 'EM_ANDAMENTO',
    progress: 65,
    startDate: '2024-01-15',
    endDate: '2024-12-15',
    leader: 'Prof. João Silva',
    studentsCount: 4,
    duration: 12,
  },
  {
    id: 2,
    name: 'Sistema IoT para Monitoramento Ambiental',
    description: 'Sensores para monitoramento de qualidade do ar',
    area: 'Engenharia',
    status: 'PLANEJAMENTO',
    progress: 20,
    startDate: '2024-03-01',
    endDate: '2024-11-30',
    leader: 'Prof. Maria Santos',
    studentsCount: 3,
    duration: 9,
  },
  {
    id: 3,
    name: 'Plataforma de E-learning Acessível',
    description: 'Portal educacional com recursos de acessibilidade',
    area: 'Educação',
    status: 'EM_ANDAMENTO',
    progress: 80,
    startDate: '2023-08-01',
    endDate: '2024-07-31',
    leader: 'Prof. Carlos Oliveira',
    studentsCount: 5,
    duration: 12,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'PLANEJAMENTO':
      return 'bg-yellow-100 text-yellow-800';
    case 'EM_ANDAMENTO':
      return 'bg-blue-100 text-blue-800';
    case 'FINALIZADO':
      return 'bg-green-100 text-green-800';
    case 'CANCELADO':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'PLANEJAMENTO':
      return 'Planejamento';
    case 'EM_ANDAMENTO':
      return 'Em Andamento';
    case 'FINALIZADO':
      return 'Finalizado';
    case 'CANCELADO':
      return 'Cancelado';
    default:
      return status;
  }
};

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Projetos</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie todos os projetos do Centro de Soluções Conectadas
          </p>
        </div>
        <Link
          href="/projects/new"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
          Novo Projeto
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200"
          >
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 truncate">
                  {project.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                    project.status
                  )}`}
                >
                  {getStatusText(project.status)}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                {project.description}
              </p>
              <div className="mt-3">
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>Progresso</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-3">
              <div className="flex justify-between text-sm text-gray-500">
                <div>
                  <p>Área: {project.area}</p>
                  <p>Líder: {project.leader}</p>
                </div>
                <div className="text-right">
                  <p>{project.studentsCount} bolsistas</p>
                  <p>{project.duration} meses</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-gray-50">
              <div className="flex justify-end space-x-2">
                <Link
                  href={`/projects/${project.id}`}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  <EyeIcon className="h-4 w-4 inline mr-1" />
                  Ver
                </Link>
                <Link
                  href={`/projects/${project.id}/edit`}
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
          </div>
        ))}
      </div>

      {/* Empty state if no projects */}
      {projects.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum projeto encontrado</h3>
          <p className="mt-1 text-sm text-gray-500">
            Comece criando um novo projeto para o centro.
          </p>
          <div className="mt-6">
            <Link
              href="/projects/new"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Novo Projeto
            </Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
