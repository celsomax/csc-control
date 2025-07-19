import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import {
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const budgets = [
  {
    id: 1,
    title: 'Notebooks para Laboratório',
    description: 'Aquisição de 10 notebooks para desenvolvimento',
    project: 'Desenvolvimento de App Mobile',
    totalAmount: 25000.00,
    status: 'APROVADO',
    priority: 'ALTA',
    requestDate: '2024-01-15',
    quotations: [
      {
        supplier: 'Dell Brasil',
        amount: 24500.00,
        delivery: '15 dias',
        selected: true,
      },
      {
        supplier: 'Lenovo Store',
        amount: 26000.00,
        delivery: '20 dias',
        selected: false,
      },
      {
        supplier: 'HP Computadores',
        amount: 25500.00,
        delivery: '18 dias',
        selected: false,
      },
    ],
  },
  {
    id: 2,
    title: 'Sensores IoT',
    description: 'Componentes para sistema de monitoramento ambiental',
    project: 'Sistema IoT para Monitoramento',
    totalAmount: 3500.00,
    status: 'PENDENTE',
    priority: 'MEDIA',
    requestDate: '2024-01-20',
    quotations: [
      {
        supplier: 'FilipeFlop',
        amount: 3200.00,
        delivery: '10 dias',
        selected: false,
      },
      {
        supplier: 'Usinainfo',
        amount: 3400.00,
        delivery: '7 dias',
        selected: false,
      },
    ],
  },
  {
    id: 3,
    title: 'Licenças de Software',
    description: 'Renovação de licenças de desenvolvimento',
    project: 'Plataforma E-learning',
    totalAmount: 8500.00,
    status: 'REJEITADO',
    priority: 'BAIXA',
    requestDate: '2024-01-10',
    quotations: [
      {
        supplier: 'Microsoft',
        amount: 8000.00,
        delivery: 'Imediato',
        selected: false,
      },
    ],
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'APROVADO':
      return 'bg-green-100 text-green-800';
    case 'PENDENTE':
      return 'bg-yellow-100 text-yellow-800';
    case 'REJEITADO':
      return 'bg-red-100 text-red-800';
    case 'EM_PROCESSO':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'ALTA':
      return 'bg-red-100 text-red-800';
    case 'MEDIA':
      return 'bg-yellow-100 text-yellow-800';
    case 'BAIXA':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case 'APROVADO':
      return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
    case 'PENDENTE':
      return <ClockIcon className="h-5 w-5 text-yellow-500" />;
    default:
      return <DocumentTextIcon className="h-5 w-5 text-gray-500" />;
  }
};

export default function BudgetsPage() {
  const totalBudgets = budgets.length;
  const approvedBudgets = budgets.filter(b => b.status === 'APROVADO').length;
  const pendingBudgets = budgets.filter(b => b.status === 'PENDENTE').length;
  const totalAmount = budgets.reduce((sum, budget) => sum + budget.totalAmount, 0);

  return (
    <DashboardLayout>
      <div className="pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Controle de Orçamentos</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie solicitações de orçamento e compare cotações de fornecedores
          </p>
        </div>
        <Link
          href="/budgets/new"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
          Nova Solicitação
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 mb-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DocumentTextIcon className="h-6 w-6 text-blue-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total de Solicitações
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {totalBudgets}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Aprovados
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {approvedBudgets}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ClockIcon className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Pendentes
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {pendingBudgets}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CurrencyDollarIcon className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Valor Total
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    R$ {totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar solicitações..."
                className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Todos os status</option>
            <option value="PENDENTE">Pendente</option>
            <option value="APROVADO">Aprovado</option>
            <option value="REJEITADO">Rejeitado</option>
            <option value="EM_PROCESSO">Em Processo</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Todas as prioridades</option>
            <option value="ALTA">Alta</option>
            <option value="MEDIA">Média</option>
            <option value="BAIXA">Baixa</option>
          </select>
        </div>
      </div>

      {/* Budgets List */}
      <div className="space-y-6">
        {budgets.map((budget) => (
          <div key={budget.id} className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <StatusIcon status={budget.status} />
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {budget.title}
                    </h3>
                    <p className="text-sm text-gray-500">{budget.description}</p>
                    <p className="text-sm text-blue-600 mt-1">
                      Projeto: {budget.project}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-lg font-medium text-gray-900">
                      R$ {budget.totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(budget.requestDate).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        budget.status
                      )}`}
                    >
                      {budget.status}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(
                        budget.priority
                      )}`}
                    >
                      {budget.priority}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Link
                      href={`/budgets/${budget.id}`}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/budgets/${budget.id}/edit`}
                      className="text-yellow-600 hover:text-yellow-900"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Link>
                    <button className="text-red-600 hover:text-red-900">
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quotations comparison */}
              {budget.quotations.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">
                    Cotações ({budget.quotations.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {budget.quotations.map((quote, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          quote.selected
                            ? 'border-green-300 bg-green-50'
                            : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="text-sm font-medium text-gray-900">
                              {quote.supplier}
                            </h5>
                            <p className="text-lg font-medium text-gray-900">
                              R$ {quote.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </p>
                            <p className="text-sm text-gray-500">
                              Entrega: {quote.delivery}
                            </p>
                          </div>
                          {quote.selected && (
                            <CheckCircleIcon className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/budgets/suppliers"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <DocumentTextIcon className="-ml-1 mr-2 h-5 w-5" />
            Fornecedores
          </Link>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <CurrencyDollarIcon className="-ml-1 mr-2 h-5 w-5" />
            Relatório Financeiro
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <CheckCircleIcon className="-ml-1 mr-2 h-5 w-5" />
            Aprovar em Lote
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <DocumentTextIcon className="-ml-1 mr-2 h-5 w-5" />
            Exportar Dados
          </button>
        </div>
      </div>

      {/* Empty state */}
      {budgets.length === 0 && (
        <div className="text-center py-12">
          <CurrencyDollarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Nenhuma solicitação de orçamento
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Comece criando uma nova solicitação de orçamento.
          </p>
          <div className="mt-6">
            <Link
              href="/budgets/new"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Nova Solicitação
            </Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
