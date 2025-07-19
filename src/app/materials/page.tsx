import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import {
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  CubeIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const materials = [
  {
    id: 1,
    name: 'Notebook Dell Inspiron 15',
    description: 'Notebook para desenvolvimento - 16GB RAM, SSD 512GB',
    category: 'EQUIPAMENTO',
    quantity: 5,
    minQuantity: 3,
    location: 'Laboratório 1',
    price: 2500.00,
    supplier: 'Dell Brasil',
    status: 'DISPONIVEL',
    lastUpdated: '2024-01-15',
  },
  {
    id: 2,
    name: 'Cabo HDMI 2.0',
    description: 'Cabo HDMI 4K para monitores e projetores',
    category: 'ACESSORIO',
    quantity: 2,
    minQuantity: 5,
    location: 'Almoxarifado',
    price: 25.99,
    supplier: 'TechCabos',
    status: 'ESTOQUE_BAIXO',
    lastUpdated: '2024-01-10',
  },
  {
    id: 3,
    name: 'Arduino Uno R3',
    description: 'Microcontrolador para projetos IoT',
    category: 'COMPONENTE',
    quantity: 15,
    minQuantity: 10,
    location: 'Laboratório 2',
    price: 45.90,
    supplier: 'Arduino Store',
    status: 'DISPONIVEL',
    lastUpdated: '2024-01-20',
  },
  {
    id: 4,
    name: 'Monitor LG 24"',
    description: 'Monitor Full HD para estações de trabalho',
    category: 'EQUIPAMENTO',
    quantity: 0,
    minQuantity: 2,
    location: 'Laboratório 1',
    price: 650.00,
    supplier: 'LG Electronics',
    status: 'ESGOTADO',
    lastUpdated: '2024-01-05',
  },
  {
    id: 5,
    name: 'Protoboard 830 pontos',
    description: 'Placa de ensaio para montagem de circuitos',
    category: 'COMPONENTE',
    quantity: 25,
    minQuantity: 15,
    location: 'Almoxarifado',
    price: 12.50,
    supplier: 'Eletrônica Santos',
    status: 'DISPONIVEL',
    lastUpdated: '2024-01-18',
  },
];

const categories = ['EQUIPAMENTO', 'ACESSORIO', 'COMPONENTE', 'CONSUMIVEL'];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'DISPONIVEL':
      return 'bg-green-100 text-green-800';
    case 'ESTOQUE_BAIXO':
      return 'bg-yellow-100 text-yellow-800';
    case 'ESGOTADO':
      return 'bg-red-100 text-red-800';
    case 'MANUTENCAO':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'DISPONIVEL':
      return 'Disponível';
    case 'ESTOQUE_BAIXO':
      return 'Estoque Baixo';
    case 'ESGOTADO':
      return 'Esgotado';
    case 'MANUTENCAO':
      return 'Manutenção';
    default:
      return status;
  }
};

const CategoryIcon = () => {
  return <CubeIcon className="h-5 w-5 text-gray-400" />;
};

export default function MaterialsPage() {
  const lowStockItems = materials.filter(
    (material) => material.quantity <= material.minQuantity
  );

  return (
    <DashboardLayout>
      <div className="pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Controle de Materiais</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie equipamentos, componentes e acessórios do centro
          </p>
        </div>
        <Link
          href="/materials/new"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
          Novo Material
        </Link>
      </div>

      {/* Alert for low stock items */}
      {lowStockItems.length > 0 && (
        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Atenção: {lowStockItems.length} itens com estoque baixo ou esgotado
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <ul className="list-disc list-inside space-y-1">
                  {lowStockItems.slice(0, 3).map((item) => (
                    <li key={item.id}>
                      {item.name} - {item.quantity} unidades restantes
                    </li>
                  ))}
                  {lowStockItems.length > 3 && (
                    <li>E mais {lowStockItems.length - 3} itens...</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar materiais..."
                className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Todas as categorias</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Todos os status</option>
            <option value="DISPONIVEL">Disponível</option>
            <option value="ESTOQUE_BAIXO">Estoque Baixo</option>
            <option value="ESGOTADO">Esgotado</option>
            <option value="MANUTENCAO">Manutenção</option>
          </select>
        </div>
      </div>

      {/* Materials Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {materials.map((material) => (
            <li key={material.id}>
              <div className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <CategoryIcon />
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">
                          {material.name}
                        </h3>
                        <p className="text-sm text-gray-500">{material.description}</p>
                        <div className="mt-1 flex items-center space-x-4 text-xs text-gray-500">
                          <span>Categoria: {material.category}</span>
                          <span>Local: {material.location}</span>
                          <span>Fornecedor: {material.supplier}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {material.quantity} unidades
                    </div>
                    <div className="text-sm text-gray-500">
                      Mín: {material.minQuantity}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      R$ {material.price.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500">por unidade</div>
                  </div>
                  
                  <div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        material.status
                      )}`}
                    >
                      {getStatusText(material.status)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Link
                      href={`/materials/${material.id}`}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/materials/${material.id}/edit`}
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
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <ChartBarIcon className="-ml-1 mr-2 h-5 w-5" />
            Relatório de Estoque
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <ExclamationTriangleIcon className="-ml-1 mr-2 h-5 w-5" />
            Itens Críticos
          </button>
          <Link
            href="/materials/categories"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <CubeIcon className="-ml-1 mr-2 h-5 w-5" />
            Gerenciar Categorias
          </Link>
          <Link
            href="/materials/suppliers"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            Fornecedores
          </Link>
        </div>
      </div>

      {/* Empty state */}
      {materials.length === 0 && (
        <div className="text-center py-12">
          <CubeIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Nenhum material cadastrado
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Comece adicionando equipamentos e materiais ao estoque.
          </p>
          <div className="mt-6">
            <Link
              href="/materials/new"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Novo Material
            </Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
