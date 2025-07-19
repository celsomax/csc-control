import Link from 'next/link';
import { 
  BookOpenIcon, 
  UserGroupIcon, 
  ClockIcon, 
  CalendarIcon,
  ArchiveBoxIcon,
  DocumentChartBarIcon 
} from '@heroicons/react/24/outline';

export default function Home() {
  const features = [
    {
      name: 'Gestão de Projetos',
      description: 'Cadastre e gerencie projetos com upload de PDFs, controle de progresso e relatórios.',
      icon: BookOpenIcon,
      href: '/projects',
    },
    {
      name: 'Controle de Estudantes',
      description: 'Cadastre bolsistas, gerencie vínculos com projetos e controle horários.',
      icon: UserGroupIcon,
      href: '/students',
    },
    {
      name: 'Presença por QR Code',
      description: 'Sistema de check-in/check-out com QR codes para controle de presença.',
      icon: ClockIcon,
      href: '/attendance',
    },
    {
      name: 'Agendamentos',
      description: 'Agende uso de equipamentos e salas do laboratório.',
      icon: CalendarIcon,
      href: '/bookings',
    },
    {
      name: 'Controle de Materiais',
      description: 'Gerencie estoque de materiais permanentes e de consumo.',
      icon: ArchiveBoxIcon,
      href: '/materials',
    },
    {
      name: 'Orçamentos',
      description: 'Compare orçamentos de fornecedores e gerencie compras.',
      icon: DocumentChartBarIcon,
      href: '/budgets',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">CSC Control</h1>
              <p className="text-gray-600">Centro de Soluções Conectadas - IFMS Ponta Porã</p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/auth/login"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Entrar
              </Link>
              <Link
                href="/auth/register"
                className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Registrar
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Sistema de Gerenciamento Completo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Gerencie projetos, estudantes, presenças, materiais e muito mais em uma única plataforma
            desenvolvida especialmente para o Centro de Soluções Conectadas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link
              key={feature.name}
              href={feature.href}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div className="flex items-center mb-4">
                <feature.icon className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">{feature.name}</h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </Link>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Funcionalidades Principais
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">📊</div>
              <div className="text-lg font-semibold text-gray-900 mt-2">Relatórios</div>
              <div className="text-gray-600">Exportação em PDF/Excel</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">📱</div>
              <div className="text-lg font-semibold text-gray-900 mt-2">QR Codes</div>
              <div className="text-gray-600">Check-in por câmera</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">🔐</div>
              <div className="text-lg font-semibold text-gray-900 mt-2">Segurança</div>
              <div className="text-gray-600">Níveis de acesso</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">☁️</div>
              <div className="text-lg font-semibold text-gray-900 mt-2">Cloud</div>
              <div className="text-gray-600">Acesso remoto</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 CSC Control - Centro de Soluções Conectadas do IFMS – Ponta Porã</p>
          <p className="text-gray-400 mt-2">Desenvolvido para otimizar a gestão do centro de pesquisa</p>
        </div>
      </footer>
    </div>
  );
}
