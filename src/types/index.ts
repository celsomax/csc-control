import { 
  User, 
  Student, 
  Project, 
  ProjectStudent,
  BudgetItem,
  BudgetComparison,
  Equipment,
  Room,
  Booking,
  Material,
  MaterialMovement,
  ProjectMaterial,
  QRCode,
  QRCodeTimeTracking,
  Attendance,
  ProjectReport as PrismaProjectReport,
  UserRole,
  ProjectStatus,
  AttendanceStatus,
  BookingStatus,
  MaterialType
} from '@prisma/client';

// Export all types from Prisma
export type {
  User,
  Student,
  Project,
  ProjectStudent,
  BudgetItem,
  BudgetComparison,
  Equipment,
  Room,
  Booking,
  Material,
  MaterialMovement,
  ProjectMaterial,
  QRCode,
  QRCodeTimeTracking,
  Attendance,
  UserRole,
  ProjectStatus,
  AttendanceStatus,
  BookingStatus,
  MaterialType
};

// Rename the Prisma type to avoid conflict
export type ProjectReportEntity = PrismaProjectReport;

// Extended types with relations
export interface UserWithProfile extends User {
  studentProfile?: Student | null;
}

export interface StudentWithProjects extends Student {
  user: User;
  projects: (ProjectStudent & {
    project: Project;
  })[];
}

export interface ProjectWithDetails extends Project {
  leader: User;
  students: (ProjectStudent & {
    student: Student & {
      user: User;
    };
  })[];
  budgetItems: BudgetItem[];
  materials: ProjectMaterial[];
  reports: ProjectReportEntity[];
}

export interface BudgetItemWithComparisons extends BudgetItem {
  project?: Project | null;
  createdBy: User;
  comparisons: BudgetComparison[];
}

export interface BookingWithDetails extends Booking {
  user: User;
  equipment?: Equipment | null;
  room?: Room | null;
}

export interface MaterialWithMovements extends Material {
  movements: MaterialMovement[];
}

export interface AttendanceWithDetails extends Attendance {
  student: Student & {
    user: User;
  };
  user: User;
}

// Form data types
export interface CreateUserData {
  name: string;
  email: string;
  cpf: string;
  password: string;
  role: UserRole;
  phone?: string;
}

export interface CreateStudentData {
  userId: string;
  matricula: string;
  curso: string;
  dailyHours: number;
  startDate: Date;
  endDate?: Date;
}

export interface CreateProjectData {
  name: string;
  description?: string;
  area: string;
  startDate: Date;
  endDate: Date;
  duration: number;
  numScholarships: number;
  leaderId: string;
  pdfUrl?: string;
}

export interface CreateBudgetItemData {
  description: string;
  projectId?: string;
  quantity: number;
  estimatedCost?: number;
  supplier?: string;
  createdById: string;
}

export interface CreateBookingData {
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  equipmentId?: string;
  roomId?: string;
  userId: string;
}

export interface CreateMaterialData {
  name: string;
  description?: string;
  type: MaterialType;
  unit: string;
  minStock: number;
  maxStock?: number;
  unitPrice?: number;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Dashboard statistics
export interface DashboardStats {
  totalProjects: number;
  activeStudents: number;
  pendingBookings: number;
  lowStockMaterials: number;
  todayAttendance: number;
  activeProjects: number;
}

// QR Code related
export interface QRCodeData {
  code: string;
  expiresAt: Date;
  type: 'ATTENDANCE' | 'BOOKING';
}

export interface TimeTrackingEntry {
  studentId: string;
  type: 'CHECK_IN' | 'CHECK_OUT';
  timestamp: Date;
  location?: string;
}

// Report types
export interface AttendanceReport {
  studentId: string;
  studentName: string;
  totalHours: number;
  daysPresent: number;
  daysAbsent: number;
  period: {
    start: Date;
    end: Date;
  };
}

export interface ProjectReport {
  projectId: string;
  projectName: string;
  progress: number;
  studentsCount: number;
  budgetUsed: number;
  budgetTotal: number;
  timeRemaining: number; // days
}

export interface MaterialReport {
  materialId: string;
  materialName: string;
  currentStock: number;
  minStock: number;
  totalIn: number;
  totalOut: number;
  lastMovement?: Date;
}
