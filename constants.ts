
import { Employee, AttendanceRecord, Holiday } from './types';

export const MOCK_EMPLOYEE: Employee = {
  id: 'EMP001',
  name: 'أحمد محمد علي',
  photo: 'https://picsum.photos/seed/employee1/200/200',
  branch: 'المقر الرئيسي - بغداد',
  department: 'تقنية المعلومات',
  location: 'المقر الرئيسي - بغداد (تقنية المعلومات)',
  shiftStart: '08:00',
  shiftEnd: '16:00',
  totalLeaveBalance: 30,
  usedLeave: 5,
  baseSalary: 1250000,
  totalDeductions: 25000,
  status: 'online'
};

export const MOCK_EMPLOYEES: Employee[] = [
  MOCK_EMPLOYEE,
  {
    id: 'EMP002',
    name: 'سارة خالد',
    photo: 'https://picsum.photos/seed/employee2/200/200',
    branch: 'فرع البصرة',
    department: 'الموارد البشرية',
    location: 'فرع البصرة (الموارد البشرية)',
    shiftStart: '09:00',
    shiftEnd: '17:00',
    totalLeaveBalance: 30,
    usedLeave: 2,
    baseSalary: 950000,
    totalDeductions: 0,
    status: 'online'
  },
  {
    id: 'EMP003',
    name: 'فهد العتيبي',
    photo: 'https://picsum.photos/seed/employee3/200/200',
    branch: 'المقر الرئيسي - بغداد',
    department: 'المحاسبة والمالية',
    location: 'المقر الرئيسي (المحاسبة)',
    shiftStart: '08:00',
    shiftEnd: '16:00',
    totalLeaveBalance: 30,
    usedLeave: 10,
    baseSalary: 1800000,
    totalDeductions: 150000,
    status: 'late'
  },
  {
    id: 'EMP004',
    name: 'نورة السعيد',
    photo: 'https://picsum.photos/seed/employee4/200/200',
    branch: 'فرع أربيل',
    department: 'المبيعات',
    location: 'فرع أربيل (المبيعات)',
    shiftStart: '08:30',
    shiftEnd: '16:30',
    totalLeaveBalance: 30,
    usedLeave: 4,
    baseSalary: 1100000,
    totalDeductions: 10000,
    status: 'offline'
  }
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    employeeName: 'أحمد محمد علي',
    date: '2024-05-01',
    checkIn: '08:05',
    checkOut: '16:15',
    breakDuration: 60,
    totalWorkHours: 7.1,
    deduction: 0,
    status: 'present'
  },
  {
    id: '2',
    employeeId: 'EMP001',
    employeeName: 'أحمد محمد علي',
    date: '2024-05-02',
    checkIn: '08:45',
    checkOut: '16:00',
    breakDuration: 45,
    totalWorkHours: 6.5,
    deduction: 5000,
    status: 'late'
  }
];

export const ALL_ATTENDANCE: AttendanceRecord[] = [
  ...MOCK_ATTENDANCE,
  {
    id: '3',
    employeeId: 'EMP002',
    employeeName: 'سارة خالد',
    date: '2024-05-02',
    checkIn: '09:00',
    checkOut: '17:05',
    breakDuration: 60,
    totalWorkHours: 8.0,
    deduction: 0,
    status: 'present'
  },
  {
    id: '4',
    employeeId: 'EMP003',
    employeeName: 'فهد العتيبي',
    date: '2024-05-02',
    checkIn: '08:55',
    checkOut: null,
    breakDuration: 30,
    totalWorkHours: 0,
    deduction: 25000,
    status: 'late'
  }
];

export const MOCK_HOLIDAYS: Holiday[] = [
  { id: 'h1', name: 'عيد الفطر', date: '2024-04-10' },
  { id: 'h2', name: 'عيد الأضحى', date: '2024-06-16' },
  { id: 'h3', name: 'اليوم الوطني العراقي', date: '2024-10-03' },
];
