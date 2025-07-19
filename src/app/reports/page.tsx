import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import {
  DocumentTextIcon,
  ChartBarIcon,
  CalendarIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  ClockIcon,
  CurrencyDollarIcon,
  AcademicCapIcon,
  CubeIcon,
} from '@heroicons/react/24/outline';

// Mock data for reports
const availableReports = [
  {
    id: 1,
    name: 'Relatório de Presença Mensal',
    description: 'Controle de presença dos bolsistas por mês',
    category: 'Presença',
    icon: ClockIcon,
    lastGenerated: '2024-01-20',
    parameters: ['Mês', 'Ano', 'Bolsista'],
    format: ['PDF', 'Excel'],
  },
  {
    id: 2,
    name: 'Relatório de Projetos',
    description: 'Status e progresso dos projetos em andamento',
    category: 'Projetos',
    icon: ChartBarIcon,
    lastGenerated: '2024-01-18',
    parameters: ['Período', 'Status', 'Área'],
    format: ['PDF', 'Excel'],
  },
  {
    id: 3,
    name: 'Relatório Financeiro',
    description: 'Gastos e orçamentos por projeto',
    category: 'Financeiro',
    icon: CurrencyDollarIcon,
    lastGenerated: '2024-01-15',
    parameters: ['Período', 'Projeto', 'Categoria'],
    format: ['PDF', 'Excel'],
  },
  {
    id: 4,
    name: 'Relatório de Bolsistas',
    description: 'Informações e performance dos bolsistas',
    category: 'Estudantes',
    icon: AcademicCapIcon,
    lastGenerated: '2024-01-22',
    parameters: ['Curso', 'Período', 'Status'],
    format: ['PDF', 'Excel'],
  },
  {
    id: 5,
    name: 'Relatório de Estoque',
    description: 'Situação do estoque de materiais e equipamentos',
    category: 'Materiais',
    icon: CubeIcon,
    lastGenerated: '2024-01-19',
    parameters: ['Categoria', 'Status', 'Local'],
    format: ['PDF', 'Excel'],
  },
  {
    id: 6,
    name: 'Relatório de Utilização de Salas',
    description: 'Ocupação e agendamentos de salas e laboratórios',
    category: 'Agendamentos',
    icon: CalendarIcon,
    lastGenerated: '2024-01-21',
    parameters: ['Período', 'Sala', 'Tipo de Evento'],
    format: ['PDF', 'Excel'],
  },
];

const recentReports = [
  {
    id: 1,
    name: 'Presença - Janeiro 2024',
    type: 'Relatório de Presença Mensal',
    generatedAt: '2024-01-22T10:30:00',
    generatedBy: 'Admin',
    size: '2.3 MB',
    format: 'PDF',
  },
  {
    id: 2,
    name: 'Projetos - Q4 2023',
    type: 'Relatório de Projetos',
    generatedAt: '2024-01-20T14:15:00',
    generatedBy: 'Prof. João Silva',
    size: '1.8 MB',
    format: 'Excel',
  },
  {
    id: 3,
    name: 'Financeiro - Dezembro 2023',
    type: 'Relatório Financeiro',
    generatedAt: '2024-01-18T09:00:00',
    generatedBy: 'Admin',
    size: '950 KB',
    format: 'PDF',
  },
];

const quickStats = [
  {
    label: 'Relatórios Disponíveis',
    value: availableReports.length,
    icon: DocumentTextIcon,
    color: 'text-blue-600',
  },
  {
    label: 'Gerados Este Mês',
    value: 12,
    icon: ChartBarIcon,
    color: 'text-green-600',
  },
  {
    label: 'Agendados',
    value: 3,
    icon: ClockIcon,
    color: 'text-yellow-600',
  },
  {
    label: 'Total de Downloads',
    value: 156,
    icon: ArrowDownTrayIcon,
    color: 'text-purple-600',
  },
];

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Presença':
      return 'bg-blue-100 text-blue-800';
    case 'Projetos':
      return 'bg-green-100 text-green-800';
    case 'Financeiro':
      return 'bg-yellow-100 text-yellow-800';
    case 'Estudantes':
      return 'bg-purple-100 text-purple-800';
    case 'Materiais':
      return 'bg-red-100 text-red-800';
    case 'Agendamentos':
      return 'bg-indigo-100 text-indigo-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="pb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Relatórios e Análises</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gere e gerencie relatórios do Centro de Soluções Conectadas
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.label}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Available Reports */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Relatórios Disponíveis
              </h3>
            </div>
            <div className="divide-y divide-gray-200">
              {availableReports.map((report) => {
                const IconComponent = report.icon;
                return (
                  <div key={report.id} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <IconComponent className="h-8 w-8 text-gray-400" />
                        </div>
                        <div className="ml-4 flex-1">
                          <h4 className="text-sm font-medium text-gray-900">
                            {report.name}
                          </h4>
                          <p className="text-sm text-gray-500">{report.description}</p>
                          <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(
                                report.category
                              )}`}
                            >
                              {report.category}
                            </span>
                            <span>
                              Último gerado: {new Date(report.lastGenerated).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link
                          href={`/reports/generate/${report.id}`}
                          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <DocumentTextIcon className="-ml-0.5 mr-2 h-4 w-4" />
                          Gerar
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Relatórios Recentes
              </h3>
            </div>
            <div className="divide-y divide-gray-200">
              {recentReports.map((report) => (
                <div key={report.id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">
                        {report.name}
                      </h4>
                      <p className="text-xs text-gray-500">{report.type}</p>
                      <div className="mt-1 text-xs text-gray-400">
                        <p>Por {report.generatedBy}</p>
                        <p>{new Date(report.generatedAt).toLocaleString('pt-BR')}</p>
                        <p>{report.size} • {report.format}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <ArrowDownTrayIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-3 bg-gray-50">
              <Link
                href="/reports/history"
                className="text-sm text-blue-600 hover:text-blue-900"
              >
                Ver todos os relatórios →
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Ações Rápidas</h3>
            <div className="space-y-3">
              <Link
                href="/reports/custom"
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                <ChartBarIcon className="-ml-1 mr-2 h-4 w-4" />
                Relatório Personalizado
              </Link>
              <Link
                href="/reports/schedule"
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                <ClockIcon className="-ml-1 mr-2 h-4 w-4" />
                Agendar Relatório
              </Link>
              <Link
                href="/reports/dashboard"
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                <ChartBarIcon className="-ml-1 mr-2 h-4 w-4" />
                Dashboard Executivo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Report Categories */}
      <div className="mt-8 bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Relatórios por Categoria
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Presença', count: 3, icon: ClockIcon, color: 'text-blue-600' },
              { name: 'Projetos', count: 2, icon: ChartBarIcon, color: 'text-green-600' },
              { name: 'Financeiro', count: 4, icon: CurrencyDollarIcon, color: 'text-yellow-600' },
              { name: 'Estudantes', count: 2, icon: AcademicCapIcon, color: 'text-purple-600' },
              { name: 'Materiais', count: 3, icon: CubeIcon, color: 'text-red-600' },
              { name: 'Agendamentos', count: 2, icon: CalendarIcon, color: 'text-indigo-600' },
            ].map((category) => (
              <Link
                key={category.name}
                href={`/reports/category/${category.name.toLowerCase()}`}
                className="group p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center">
                  <category.icon className={`h-8 w-8 ${category.color}`} />
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                      {category.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {category.count} relatórios
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
