
export type UserRole = 'admin' | 'hr' | 'employee';

export interface SystemUser {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  department: string;
  permissions: string[]; // List of specific permission keys
  lastLogin?: string;
  status: 'active' | 'inactive';
}

export interface Employee {
  id: string;
  name: string;
  photo: string;
  branch: string;
  department: string;
  location: string;
  shiftStart: string;
  shiftEnd: string;
  totalLeaveBalance: number;
  usedLeave: number;
  baseSalary: number;
  totalDeductions: number;
  status?: 'online' | 'offline' | 'late';
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName?: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  breakDuration: number;
  totalWorkHours: number;
  deduction: number;
  status: 'present' | 'absent' | 'late' | 'holiday';
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
}

export interface LeaveRequest {
  id: string;
  employeeName: string;
  type: string;
  startDate: string;
  endDate: string;
  reason: string;
  attachment?: string;
  status: 'pending' | 'approved' | 'rejected';
}

export type ViewState = 'dashboard' | 'movement' | 'reports' | 'holidays' | 'profile' | 'system_users';
