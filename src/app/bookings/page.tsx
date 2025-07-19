import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import {
  PlusIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  ComputerDesktopIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const bookings = [
  {
    id: 1,
    title: 'Reunião de Projeto - App Mobile',
    description: 'Planejamento da próxima fase do desenvolvimento',
    type: 'REUNIAO',
    date: '2024-01-25',
    startTime: '14:00',
    endTime: '16:00',
    location: 'Sala de Reuniões 1',
    organizer: 'Prof. João Silva',
    participants: ['Ana Paula Silva', 'Carlos Eduardo Santos'],
    equipment: ['Projetor', 'Notebook'],
    status: 'CONFIRMADO',
  },
  {
    id: 2,
    title: 'Treinamento Arduino',
    description: 'Workshop sobre programação de microcontroladores',
    type: 'TREINAMENTO',
    date: '2024-01-26',
    startTime: '09:00',
    endTime: '12:00',
    location: 'Laboratório 2',
    organizer: 'Prof. Maria Santos',
    participants: ['Maria Fernanda Costa', 'João Pedro Oliveira'],
    equipment: ['Arduino Uno', 'Protoboard', 'LEDs'],
    status: 'CONFIRMADO',
  },
  {
    id: 3,
    title: 'Apresentação de Resultados',
    description: 'Demonstração dos projetos desenvolvidos no semestre',
    type: 'APRESENTACAO',
    date: '2024-01-27',
    startTime: '13:30',
    endTime: '17:30',
    location: 'Auditório Principal',
    organizer: 'Prof. Carlos Oliveira',
    participants: ['Todos os bolsistas'],
    equipment: ['Sistema de som', 'Projetor 4K', 'Microfone'],
    status: 'PENDENTE',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'CONFIRMADO':
      return 'bg-green-100 text-green-800';
    case 'PENDENTE':
      return 'bg-yellow-100 text-yellow-800';
    case 'CANCELADO':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'REUNIAO':
      return 'bg-blue-100 text-blue-800';
    case 'TREINAMENTO':
      return 'bg-purple-100 text-purple-800';
    case 'APRESENTACAO':
      return 'bg-indigo-100 text-indigo-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const TypeIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'REUNIAO':
      return <UserIcon className="h-5 w-5" />;
    case 'TREINAMENTO':
      return <ComputerDesktopIcon className="h-5 w-5" />;
    case 'APRESENTACAO':
      return <BuildingOfficeIcon className="h-5 w-5" />;
    default:
      return <CalendarIcon className="h-5 w-5" />;
  }
};

export default function BookingsPage() {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  return (
    <DashboardLayout>
      <div className="pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Agendamentos</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie reuniões, treinamentos e reservas de salas e equipamentos
          </p>
        </div>
        <Link
          href="/bookings/new"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
          Novo Agendamento
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CalendarIcon className="h-6 w-6 text-blue-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Agendamentos Hoje
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {bookings.filter(b => b.date === todayString).length}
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
                <ClockIcon className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Confirmados
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {bookings.filter(b => b.status === 'CONFIRMADO').length}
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
                <UserIcon className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Pendentes
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {bookings.filter(b => b.status === 'PENDENTE').length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {bookings.map((booking) => (
            <li key={booking.id}>
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(booking.type)}`}>
                        <TypeIcon type={booking.type} />
                      </div>
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">
                            {booking.title}
                          </h3>
                          <p className="text-sm text-gray-500">{booking.description}</p>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500">
                        <CalendarIcon className="flex-shrink-0 mr-1.5 h-4 w-4" />
                        {new Date(booking.date).toLocaleDateString('pt-BR')}
                        <ClockIcon className="flex-shrink-0 ml-4 mr-1.5 h-4 w-4" />
                        {booking.startTime} - {booking.endTime}
                        <BuildingOfficeIcon className="flex-shrink-0 ml-4 mr-1.5 h-4 w-4" />
                        {booking.location}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {booking.organizer}
                      </div>
                      <div className="text-sm text-gray-500">
                        {booking.participants.length > 1 ? 
                          `${booking.participants.length} participantes` : 
                          booking.participants[0]
                        }
                      </div>
                    </div>
                    
                    <div>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Equipment needed */}
                {booking.equipment.length > 0 && (
                  <div className="mt-3 flex items-center">
                    <ComputerDesktopIcon className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-600">
                      Equipamentos: {booking.equipment.join(', ')}
                    </span>
                  </div>
                )}

                {/* Participants list */}
                <div className="mt-3 flex items-center">
                  <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">
                    Participantes: {booking.participants.join(', ')}
                  </span>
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
          <Link
            href="/bookings/rooms"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <BuildingOfficeIcon className="-ml-1 mr-2 h-5 w-5" />
            Gerenciar Salas
          </Link>
          <Link
            href="/bookings/equipment"
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <ComputerDesktopIcon className="-ml-1 mr-2 h-5 w-5" />
            Equipamentos
          </Link>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <CalendarIcon className="-ml-1 mr-2 h-5 w-5" />
            Calendário Mensal
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <ClockIcon className="-ml-1 mr-2 h-5 w-5" />
            Relatório de Uso
          </button>
        </div>
      </div>

      {/* Empty state */}
      {bookings.length === 0 && (
        <div className="text-center py-12">
          <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Nenhum agendamento encontrado
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Comece criando um novo agendamento para o centro.
          </p>
          <div className="mt-6">
            <Link
              href="/bookings/new"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Novo Agendamento
            </Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
