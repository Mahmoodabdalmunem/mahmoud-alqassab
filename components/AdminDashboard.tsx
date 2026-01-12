
import React, { useState } from 'react';
import { Employee, AttendanceRecord, UserRole, SystemUser } from '../types';
import { 
  Users, Clock, AlertTriangle, CreditCard, Search, 
  UserPlus, X, Camera, RefreshCw, MoreVertical, 
  ShieldCheck, Check, CloudUpload, Smartphone, Globe, Share2, Monitor, ExternalLink, Copy
} from 'lucide-react';

interface AdminDashboardProps {
  employees: Employee[];
  attendance: AttendanceRecord[];
  onAddEmployee: (emp: Employee) => void;
  onUpdateDeduction: (id: string, amount: number) => void;
  currentUserRole?: UserRole;
}

const PERMISSIONS = [
  { id: 'emp_manage', label: 'إدارة شؤون الموظفين' },
  { id: 'attendance_view', label: 'عرض سجلات الحضور' },
  { id: 'reports_export', label: 'تصدير التقارير المالية' },
  { id: 'device_sync', label: 'مزامنة أجهزة البصمة' },
  { id: 'deduction_edit', label: 'تعديل الخصومات والرواتب' },
  { id: 'holiday_manage', label: 'إدارة العطلات الرسمية' },
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ employees, attendance, onAddEmployee, onUpdateDeduction, currentUserRole }) => {
  const [activeTab, setActiveTab] = useState<'employees' | 'users' | 'deployment'>('employees');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([
    { id: 'U1', username: 'admin_main', name: 'المدير العام', role: 'admin', department: 'الإدارة العليا', permissions: PERMISSIONS.map(p => p.id), status: 'active', lastLogin: 'الآن' },
    { id: 'U2', username: 'hr_sara', name: 'سارة خالد', role: 'hr', department: 'الموارد البشرية', permissions: ['emp_manage', 'attendance_view', 'holiday_manage'], status: 'active', lastLogin: 'منذ ساعتين' },
  ]);

  const [newEmp, setNewEmp] = useState({
    name: '', id: '', branch: 'المقر الرئيسي - بغداد', department: 'تقنية المعلومات',
    shiftStart: '08:00', shiftEnd: '16:00', salary: '0', photo: 'https://picsum.photos/seed/new/200/200'
  });

  const [newUser, setNewUser] = useState({
    name: '', username: '', password: '', role: 'hr' as UserRole, department: 'الموارد البشرية', permissions: [] as string[]
  });

  const departments = ["تقنية المعلومات", "الموارد البشرية", "المحاسبة والمالية", "المبيعات التسويق", "العمليات"];
  const branches = ["المقر الرئيسي - بغداد", "فرع البصرة", "فرع أربيل", "فرع الموصل", "عن بعد"];

  const handleSyncFromDevice = () => {
    setIsSyncing(true);
    setTimeout(() => { setIsSyncing(false); alert('تم سحب البيانات من جهاز البصمة بنجاح!'); }, 2000);
  };

  const handlePermissionToggle = (permId: string) => {
    setNewUser(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permId) 
        ? prev.permissions.filter(p => p !== permId)
        : [...prev.permissions, permId]
    }));
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user: SystemUser = {
      id: `U${Math.floor(Math.random()*1000)}`,
      name: newUser.name,
      username: newUser.username,
      role: newUser.role,
      department: newUser.department,
      permissions: newUser.permissions,
      status: 'active'
    };
    setSystemUsers([...systemUsers, user]);
    setIsUserModalOpen(false);
    setNewUser({ name: '', username: '', password: '', role: 'hr', department: 'الموارد البشرية', permissions: [] });
  };

  const stats = [
    { label: 'إجمالي الموظفين', value: employees.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'متواجدون الآن', value: employees.filter(e => e.status === 'online').length, icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'تأخيرات اليوم', value: employees.filter(e => e.status === 'late').length, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'إجمالي الخصومات', value: `${attendance.reduce((acc, curr) => acc + curr.deduction, 0).toLocaleString()} د.ع`, icon: CreditCard, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const filteredEmployees = employees.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()) || e.id.includes(searchTerm));

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-800">التحكم المركزي</h1>
          <p className="text-slate-400 text-sm font-bold">بوابة محمود للخدمات المؤسسية</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab('deployment')}
            className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-5 py-3 rounded-2xl font-black text-xs hover:bg-emerald-100 transition-all border border-emerald-100"
          >
            <CloudUpload size={18} />
            بوابة النشر السحابي
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-xs flex items-center gap-2 shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
          >
            <UserPlus size={18} />
            إضافة موظف
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-slate-100/50 p-1.5 rounded-2xl w-fit">
        <button onClick={() => setActiveTab('employees')} className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all ${activeTab === 'employees' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>الموظفين</button>
        {currentUserRole === 'admin' && (
          <button onClick={() => setActiveTab('users')} className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all ${activeTab === 'users' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>الصلاحيات (HR)</button>
        )}
        <button onClick={() => setActiveTab('deployment')} className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all ${activeTab === 'deployment' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>الرابط السحابي</button>
      </div>

      {activeTab === 'employees' && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon size={20} />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-slate-800 mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
                <Users className="text-blue-600" size={24} />
                سجل الموظفين
              </h2>
              <div className="flex items-center gap-3">
                <button onClick={handleSyncFromDevice} className="flex items-center gap-2 bg-slate-50 text-slate-600 px-4 py-2 rounded-xl border border-slate-100 font-black text-[10px]">
                  <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} />
                  سحب بيانات البصمة
                </button>
                <div className="relative">
                  <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="بحث..." className="bg-slate-50 border-none rounded-xl py-2.5 pr-10 pl-4 text-xs outline-none w-48 focus:ring-1 focus:ring-blue-500" />
                  <Search className="absolute right-3 top-2.5 text-slate-400" size={16} />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-slate-50/50">
                  <tr className="text-[10px] font-black text-slate-400 uppercase">
                    <th className="py-4 pr-8">الموظف</th>
                    <th className="py-4 pr-4">الفرع</th>
                    <th className="py-4 pr-4">القسم</th>
                    <th className="py-4 pr-4">ساعات العمل</th>
                    <th className="py-4 pr-4 text-center">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="py-5 pr-8">
                        <div className="flex items-center gap-3">
                          <img src={emp.photo} className="w-10 h-10 rounded-xl object-cover shadow-sm" />
                          <div><p className="text-sm font-black text-slate-800">{emp.name}</p><p className="text-[10px] text-slate-400 font-bold">{emp.id}</p></div>
                        </div>
                      </td>
                      <td className="py-5 pr-4 text-xs font-bold text-slate-600">{emp.branch}</td>
                      <td className="py-5 pr-4 text-xs font-bold text-blue-600">{emp.department}</td>
                      <td className="py-5 pr-4 text-xs font-black text-slate-600">{emp.shiftStart} - {emp.shiftEnd}</td>
                      <td className="py-5 pr-4 text-center">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden animate-fadeIn">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
              <ShieldCheck className="text-indigo-600" size={24} />
              مستخدمي النظام (HR)
            </h2>
            <button onClick={() => setIsUserModalOpen(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-black text-xs shadow-lg shadow-indigo-100">إضافة صلاحية جديدة</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-slate-50/50">
                <tr className="text-[10px] font-black text-slate-400 uppercase">
                  <th className="py-4 pr-8">المستخدم</th>
                  <th className="py-4 pr-4">اسم المستخدم</th>
                  <th className="py-4 pr-4">الدور</th>
                  <th className="py-4 pr-4">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {systemUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-5 pr-8 flex items-center gap-3">
                      <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-black text-sm">{user.name.charAt(0)}</div>
                      <span className="text-sm font-black text-slate-800">{user.name}</span>
                    </td>
                    <td className="py-5 pr-4 text-xs font-mono text-slate-500">{user.username}</td>
                    <td className="py-5 pr-4"><span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${user.role === 'admin' ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>{user.role === 'admin' ? 'مدير عام' : 'موارد بشرية'}</span></td>
                    <td className="py-5 pr-4"><div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div><span className="text-xs font-bold text-emerald-600">نشط الآن</span></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'deployment' && (
        <div className="animate-fadeIn space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-[3rem] p-10 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-6 rounded-[2.5rem] backdrop-blur-xl border border-white/20">
                  <Globe size={48} className="text-emerald-400" />
                </div>
                <div className="text-right">
                  <p className="text-blue-300 text-xs font-black uppercase tracking-widest mb-2">النطاق السحابي المخصص</p>
                  <h2 className="text-4xl font-black mb-2">mahmoud-company.com</h2>
                  <p className="text-slate-400 text-sm font-medium">نظام AttendancePro المؤسسي الموحد</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => { navigator.clipboard.writeText('mahmoud-company.com'); alert('تم نسخ الرابط!'); }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 transition-all active:scale-95 shadow-lg shadow-emerald-900/20"
                >
                  <Copy size={18} />
                  نسخ الرابط الرسمي
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Monitor size={28} /></div>
              <h3 className="text-xl font-black text-slate-800">على الحاسوب</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-xs font-bold text-slate-600"><span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">1</span>افتح mahmoud-company.com</li>
                <li className="flex gap-3 text-xs font-bold text-slate-600"><span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">2</span>اضغط تثبيت (Install App)</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center"><Smartphone size={28} /></div>
              <h3 className="text-xl font-black text-slate-800">على الجوال</h3>
              <p className="text-xs text-slate-500 font-bold leading-relaxed">للأيفون: Share > Add to Home Screen</p>
              <p className="text-xs text-slate-500 font-bold leading-relaxed">للأندرويد: الثلاث نقاط > Install App</p>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl relative animate-slideUp">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-8 left-8 p-3 bg-slate-50 rounded-full text-slate-500"><X size={24} /></button>
            <h2 className="text-2xl font-black text-slate-800 text-center mb-10">إضافة موظف جديد</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => {
              e.preventDefault();
              onAddEmployee({
                id: newEmp.id, name: newEmp.name, branch: newEmp.branch, department: newEmp.department,
                location: `${newEmp.branch} (${newEmp.department})`, shiftStart: newEmp.shiftStart, shiftEnd: newEmp.shiftEnd,
                photo: newEmp.photo, baseSalary: parseFloat(newEmp.salary), totalDeductions: 0, totalLeaveBalance: 30, usedLeave: 0, status: 'offline'
              });
              setIsModalOpen(false);
            }}>
              <input required value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} placeholder="الاسم الكامل" className="w-full bg-slate-50 rounded-2xl p-4 text-sm outline-none" />
              <input required value={newEmp.id} onChange={e => setNewEmp({...newEmp, id: e.target.value})} placeholder="الرقم الوظيفي" className="w-full bg-slate-50 rounded-2xl p-4 text-sm outline-none" />
              <button type="submit" className="md:col-span-2 w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg mt-4">حفظ وتفعيل</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
