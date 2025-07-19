import DashboardLayout from '@/components/layout/DashboardLayout';
import {
  QrCodeIcon,
  CalendarIcon,
  ClockIcon,
  UserGroupIcon,
  CheckCircleIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';

// Mock data - In a real app, this would come from your API
const todayAttendance = [
  {
    id: 1,
    studentName: 'Ana Paula Silva',
    checkIn: '08:30',
    checkOut: null,
    status: 'PRESENTE',
    project: 'Desenvolvimento de App Mobile',
  },
  {
    id: 2,
    studentName: 'Carlos Eduardo Santos',
    checkIn: '09:15',
    checkOut: '17:30',
    status: 'PRESENTE',
    project: 'Sistema IoT',
  },
  {
    id: 3,
    studentName: 'Maria Fernanda Costa',
    checkIn: '08:45',
    checkOut: null,
    status: 'PRESENTE',
    project: 'Plataforma E-learning',
  },
  {
    id: 4,
    studentName: 'João Pedro Oliveira',
    checkIn: null,
    checkOut: null,
    status: 'AUSENTE',
    project: 'Desenvolvimento Web',
  },
];

const stats = {
  totalStudents: 28,
  presentToday: 24,
  absentToday: 4,
  averageHours: 7.2,
};

const QRCodeGenerator = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Gerar QR Code de Presença
      </h3>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
          <QrCodeIcon className="h-16 w-16 text-gray-400" />
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
          <QrCodeIcon className="-ml-1 mr-2 h-5 w-5" />
          Gerar Novo QR Code
        </button>
        <p className="text-sm text-gray-500 text-center">
          QR Code válido por 5 minutos para registro de presença
        </p>
      </div>
    </div>
  );
};

const AttendanceStats = () => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UserGroupIcon className="h-6 w-6 text-gray-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total de Estudantes
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.totalStudents}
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
                  Presentes Hoje
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.presentToday}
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
              <XCircleIcon className="h-6 w-6 text-red-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Ausentes Hoje
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.absentToday}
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
              <ClockIcon className="h-6 w-6 text-blue-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Média de Horas
                </dt>
                <dd className="text-lg font-medium text-gray-900">
                  {stats.averageHours}h
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AttendancePage() {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <DashboardLayout>
      <div className="pb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Controle de Presença</h1>
          <p className="mt-1 text-sm text-gray-600">
            Sistema de presença com QR Code - {currentDate}
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-6">
        <AttendanceStats />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* QR Code Generator */}
        <div className="lg:col-span-1">
          <QRCodeGenerator />
        </div>

        {/* Today's Attendance */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">
                  Presença de Hoje
                </h3>
                <div className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {new Date().toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {todayAttendance.map((attendance) => (
                <div key={attendance.id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">
                        {attendance.studentName}
                      </h4>
                      <p className="text-sm text-gray-500">{attendance.project}</p>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="text-center">
                        <span className="text-gray-500">Entrada</span>
                        <p className="font-medium">
                          {attendance.checkIn || '-'}
                        </p>
                      </div>
                      <div className="text-center">
                        <span className="text-gray-500">Saída</span>
                        <p className="font-medium">
                          {attendance.checkOut || '-'}
                        </p>
                      </div>
                      <div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            attendance.status === 'PRESENTE'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {attendance.status === 'PRESENTE' ? (
                            <CheckCircleIcon className="w-3 h-3 mr-1" />
                          ) : (
                            <XCircleIcon className="w-3 h-3 mr-1" />
                          )}
                          {attendance.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <CalendarIcon className="-ml-1 mr-2 h-5 w-5" />
            Relatório Mensal
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <ClockIcon className="-ml-1 mr-2 h-5 w-5" />
            Horas Trabalhadas
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <UserGroupIcon className="-ml-1 mr-2 h-5 w-5" />
            Lista de Presença
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <QrCodeIcon className="-ml-1 mr-2 h-5 w-5" />
            Histórico QR Codes
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
