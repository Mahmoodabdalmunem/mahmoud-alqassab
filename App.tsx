
import React, { useState, useEffect } from 'react';
import { ViewState, UserRole, Employee, AttendanceRecord } from './types';
import { MOCK_EMPLOYEE, MOCK_ATTENDANCE, MOCK_HOLIDAYS, MOCK_EMPLOYEES, ALL_ATTENDANCE } from './constants';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import Navigation from './components/Navigation';
import Reports from './components/Reports';
import Profile from './components/Profile';
import Holidays from './components/Holidays';
import Movement from './components/Movement';
import Login from './components/Login';
import { Bell, Settings, Fingerprint, CheckCircle2 } from 'lucide-react';

const LogoSmall: React.FC = () => (
  <div className="relative flex items-center justify-center">
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-1.5 rounded-lg shadow-sm border border-white">
      <Fingerprint size={18} className="text-white" />
      <div className="absolute -top-0.5 -right-0.5 bg-emerald-500 rounded-full p-0.5 border border-white">
        <CheckCircle2 size={6} className="text-white" />
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('employee');
  const [currentView, setView] = useState<ViewState>('dashboard');
  
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(ALL_ATTENDANCE);

  useEffect(() => {
    const savedAuth = localStorage.getItem('isLoggedIn');
    const savedRole = localStorage.getItem('userRole') as UserRole;
    if (savedAuth === 'true') {
      setIsLoggedIn(true);
      setUserRole(savedRole || 'employee');
    }
  }, []);

  const handleLogin = (user: string, pass: string, role: UserRole) => {
    if (user && pass) {
      setIsLoggedIn(true);
      setUserRole(role);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userRole', role);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    setView('dashboard');
  };

  const onAddEmployee = (newEmp: Employee) => {
    setEmployees([...employees, newEmp]);
  };

  const onUpdateDeduction = (recordId: string, newDeduction: number) => {
    setAttendance(attendance.map(rec => 
      rec.id === recordId ? { ...rec, deduction: newDeduction } : rec
    ));
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderView = () => {
    if (userRole === 'admin' || userRole === 'hr') {
      switch (currentView) {
        case 'dashboard':
          return <AdminDashboard 
            employees={employees} 
            attendance={attendance} 
            onAddEmployee={onAddEmployee}
            onUpdateDeduction={onUpdateDeduction}
            currentUserRole={userRole}
          />;
        case 'movement':
          return <Movement records={attendance} />;
        case 'reports':
          return <Reports records={attendance} isAdmin={true} />;
        case 'holidays':
          return <Holidays holidays={MOCK_HOLIDAYS} />;
        case 'profile':
          return <Profile employee={MOCK_EMPLOYEE} onLogout={handleLogout} />;
        default:
          return <AdminDashboard employees={employees} attendance={attendance} onAddEmployee={onAddEmployee} onUpdateDeduction={onUpdateDeduction} currentUserRole={userRole} />;
      }
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard employee={MOCK_EMPLOYEE} records={attendance.filter(a => a.employeeId === 'EMP001')} />;
      case 'movement':
        return <Movement records={attendance.filter(a => a.employeeId === 'EMP001')} />;
      case 'reports':
        return <Reports records={attendance.filter(a => a.employeeId === 'EMP001')} isAdmin={false} />;
      case 'holidays':
        return <Holidays holidays={MOCK_HOLIDAYS} />;
      case 'profile':
        return <Profile employee={MOCK_EMPLOYEE} onLogout={handleLogout} />;
      default:
        return <Dashboard employee={MOCK_EMPLOYEE} records={attendance.filter(a => a.employeeId === 'EMP001')} />;
    }
  };

  const getViewTitle = () => {
    const isManager = userRole === 'admin' || userRole === 'hr';
    const prefix = isManager ? `إدارة (${userRole === 'hr' ? 'HR' : 'مدير'}): ` : '';
    switch (currentView) {
      case 'dashboard': return prefix + (isManager ? 'التحكم العام' : 'لوحة التحكم');
      case 'movement': return prefix + 'حركة الحضور';
      case 'reports': return prefix + 'التقارير التحليلية';
      case 'holidays': return prefix + 'جدول العطلات';
      case 'profile': return 'ملفي الشخصي';
      default: return 'AttendancePro';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-20 lg:pb-0 overflow-x-hidden">
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-slate-100 z-40 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
           <LogoSmall />
           <h2 className="text-lg font-black text-slate-800 tracking-tight">{getViewTitle()}</h2>
        </div>
        <div className="flex items-center gap-2">
          {(userRole === 'admin' || userRole === 'hr') && (
            <div className="bg-slate-100 p-2 rounded-xl text-slate-500 hover:text-blue-600 transition-colors cursor-pointer hidden sm:block">
              <Settings size={18} />
            </div>
          )}
          <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 lg:px-10 py-6 overflow-y-auto max-w-7xl mx-auto w-full">
        {renderView()}
      </main>

      <Navigation currentView={currentView} setView={setView} />
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
        .animate-slideUp { animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .pb-safe { padding-bottom: env(safe-area-inset-bottom); }
        @media (min-width: 1024px) {
          nav.fixed { bottom: auto; right: auto; left: 0; top: 64px; width: 280px; height: calc(100vh - 64px); flex-direction: column; padding: 20px; justify-content: flex-start; gap: 8px; border-t: none; border-r: 1px solid #f1f5f9; }
          nav.fixed button { flex-direction: row; justify-content: flex-start; gap: 12px; padding: 12px 16px; border-radius: 12px; height: auto; }
          nav.fixed button span { font-size: 14px; margin: 0; }
          main { margin-right: 280px; width: calc(100% - 280px); }
        }
      `}</style>
    </div>
  );
};

export default App;
