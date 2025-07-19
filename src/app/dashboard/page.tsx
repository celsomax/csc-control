import DashboardLayout from '@/components/layout/DashboardLayout';
import {
  BookOpenIcon,
  UserGroupIcon,
  ClockIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const stats = [
  {
    id: 1,
    name: 'Projetos Ativos',
    stat: '12',
    icon: BookOpenIcon,
    change: '+2',
    changeType: 'increase',
  },
  {
    id: 2,
    name: 'Estudantes Ativos',
    stat: '28',
    icon: UserGroupIcon,
    change: '+3',
    changeType: 'increase',
  },
  {
    id: 3,
    name: 'Presentes Hoje',
    stat: '24',
    icon: ClockIcon,
    change: '-1',
    changeType: 'decrease',
  },
  {
    id: 4,
    name: 'Materiais em Baixa',
    stat: '5',
    icon: ExclamationTriangleIcon,
    change: '+2',
    changeType: 'increase',
  },
];

const recentActivity = [
  {
    id: 1,
    type: 'project',
    title: 'Novo projeto cadastrado',
    description: 'Desenvolvimento de App Mobile para Agricultura',
    time: '2 horas atrás',
    user: 'Prof. João Silva',
  },
  {
    id: 2,
    type: 'attendance',
    title: 'Check-in realizado',
    description: 'Maria Santos fez check-in no laboratório',
    time: '3 horas atrás',
    user: 'Maria Santos',
  },
  {
    id: 3,
    type: 'material',
    title: 'Material em baixa',
    description: 'Filamento PLA - Estoque: 2 rolos',
    time: '4 horas atrás',
    user: 'Sistema',
  },
  {
    id: 4,
    type: 'booking',
    title: 'Equipamento agendado',
    description: 'Impressora 3D reservada para amanhã',
    time: '5 horas atrás',
    user: 'Carlos Oliveira',
  },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="pb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Visão geral do Centro de Soluções Conectadas
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((item) => (
          <div
            key={item.id}
            className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden"
          >
            <dt>
              <div className="absolute bg-blue-500 rounded-md p-3">
                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 text-sm font-medium text-gray-500 truncate">{item.name}</p>
            </dt>
            <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{item.stat}</p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {item.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Atividade Recente
          </h3>
          <div className="flow-root">
            <ul className="-mb-8">
              {recentActivity.map((activity, activityIdx) => (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== recentActivity.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span
                          className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                            activity.type === 'project'
                              ? 'bg-blue-500'
                              : activity.type === 'attendance'
                              ? 'bg-green-500'
                              : activity.type === 'material'
                              ? 'bg-red-500'
                              : 'bg-purple-500'
                          }`}
                        >
                          {activity.type === 'project' && (
                            <BookOpenIcon className="h-4 w-4 text-white" />
                          )}
                          {activity.type === 'attendance' && (
                            <ClockIcon className="h-4 w-4 text-white" />
                          )}
                          {activity.type === 'material' && (
                            <ExclamationTriangleIcon className="h-4 w-4 text-white" />
                          )}
                          {activity.type === 'booking' && (
                            <UserGroupIcon className="h-4 w-4 text-white" />
                          )}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-gray-900">{activity.title}</p>
                          <p className="text-sm text-gray-500">{activity.description}</p>
                          <p className="text-xs text-gray-400">por {activity.user}</p>
                        </div>
                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                          <time>{activity.time}</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
