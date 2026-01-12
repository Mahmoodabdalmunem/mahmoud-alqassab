
import React, { useState } from 'react';
/* Added UserCheck to the lucide-react imports */
import { Lock, User, LogIn, Fingerprint, ShieldCheck, Monitor, Smartphone, AlertCircle, Clock, CheckCircle2, ChevronLeft, UserCheck } from 'lucide-react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (username: string, pass: string, role: UserRole) => void;
}

const Logo: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <div className="relative inline-flex items-center justify-center group">
    <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
    <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 p-3 rounded-[1.5rem] shadow-xl shadow-blue-200 flex items-center justify-center border-2 border-white">
      <Fingerprint size={size} className="text-white" />
      <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-1 border-2 border-white shadow-sm">
        <CheckCircle2 size={size * 0.3} className="text-white" />
      </div>
    </div>
  </div>
);

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgotMsg, setShowForgotMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      let role: UserRole = 'employee';
      const userLower = username.toLowerCase();
      if (userLower.includes('admin')) {
        role = 'admin';
      } else if (userLower.includes('hr')) {
        role = 'hr';
      }
      onLogin(username, password, role);
    } else {
      setError('يرجى إدخال اسم المستخدم وكلمة المرور');
    }
  };

  const quickLogin = (role: UserRole) => {
    const userMap = { admin: 'admin_user', hr: 'hr_user', employee: 'emp_user' };
    onLogin(userMap[role], '123456', role);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Left Decorative Section (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-600 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-700 rounded-full -ml-32 -mb-32 blur-[100px] opacity-50"></div>
        
        <div className="relative z-10 text-white text-right max-w-lg">
          <div className="mb-8 transform hover:scale-105 transition-transform duration-500">
            <Logo size={64} />
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight">
            نظام AttendancePro <br/> للإدارة المتكاملة
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed mb-8 font-medium">
            قم بإدارة حضور وانصراف الموظفين، تتبع رصيد الإجازات، وإصدار التقارير التحليلية بكل سهولة ومن مكان واحد.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors">
              <Monitor className="mb-3 text-blue-200" size={28} />
              <p className="text-sm font-bold">إدارة عبر الحاسوب</p>
              <p className="text-[10px] text-blue-200 opacity-80 mt-1">لوحة تحكم كاملة للمدراء وHR</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors">
              <Smartphone className="mb-3 text-blue-200" size={28} />
              <p className="text-sm font-bold">تطبيق الهاتف</p>
              <p className="text-[10px] text-blue-200 opacity-80 mt-1">سهولة الوصول للموظفين</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative bg-white lg:bg-slate-50 overflow-y-auto">
        <div className="absolute top-8 right-8 lg:hidden">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-blue-600 tracking-tight">AttendancePro</h1>
            <Fingerprint size={32} className="text-blue-600" />
          </div>
        </div>

        <div className="w-full max-w-md animate-fadeIn py-12">
          <div className="mb-8 text-center lg:text-right">
            <div className="flex justify-center lg:justify-start mb-6">
              <Logo size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-800 mb-4">تسجيل الدخول</h2>
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50 text-right">
               <p className="text-blue-700 text-sm font-bold leading-relaxed">
                ادارة حضورك بكل سهولة تسجيل الحضور و الانصراف و الاستراحات بدقة عالية و سهولة مع توثيق كامل لكل حركة
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 text-right">
              <label className="text-xs font-black text-slate-400 mr-1 uppercase tracking-widest">اسم المستخدم</label>
              <div className="relative group">
                <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <User size={20} />
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="أدخل أي اسم مستخدم"
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl p-4 pr-12 text-sm focus:border-blue-500 focus:ring-0 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2 text-right">
              <label className="text-xs font-black text-slate-400 mr-1 uppercase tracking-widest">كلمة المرور</label>
              <div className="relative group">
                <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <Lock size={20} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl p-4 pr-12 text-sm focus:border-blue-500 focus:ring-0 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-600 p-3 rounded-xl text-xs font-bold text-center animate-shake">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-blue-100 transition-all active:scale-95"
            >
              <span>دخول للنظام</span>
              <LogIn size={20} />
            </button>
          </form>

          {/* Quick Access Section for the User */}
          <div className="mt-10">
            <div className="relative flex items-center justify-center mb-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <span className="relative px-4 bg-white lg:bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">دخول سريع للتجربة</span>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              <button onClick={() => quickLogin('admin')} className="flex items-center justify-between p-4 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 rounded-2xl group transition-all">
                <div className="flex items-center gap-3 text-right">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100"><ShieldCheck size={20}/></div>
                  <div><p className="text-sm font-black text-slate-800">حساب المدير العام</p><p className="text-[10px] text-slate-400 font-bold">كامل الصلاحيات والإدارة</p></div>
                </div>
                <ChevronLeft size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
              </button>

              <button onClick={() => quickLogin('hr')} className="flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-100 rounded-2xl group transition-all">
                <div className="flex items-center gap-3 text-right">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-100"><UserCheck size={20}/></div>
                  <div><p className="text-sm font-black text-slate-800">حساب الموارد البشرية</p><p className="text-[10px] text-slate-400 font-bold">إدارة الموظفين والتقارير</p></div>
                </div>
                <ChevronLeft size={18} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
              </button>

              <button onClick={() => quickLogin('employee')} className="flex items-center justify-between p-4 bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-100 rounded-2xl group transition-all">
                <div className="flex items-center gap-3 text-right">
                  <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100"><User size={20}/></div>
                  <div><p className="text-sm font-black text-slate-800">حساب موظف</p><p className="text-[10px] text-slate-400 font-bold">عرض الحضور والملف الشخصي</p></div>
                </div>
                <ChevronLeft size={18} className="text-slate-300 group-hover:text-emerald-600 transition-colors" />
              </button>
            </div>
          </div>

          <div className="mt-12 text-center border-t border-slate-100 pt-8 space-y-2">
            <p className="text-[10px] text-slate-400 font-black leading-relaxed uppercase tracking-widest flex items-center justify-center gap-2">
              <ShieldCheck size={12} className="text-emerald-500" />
              نظام مركزي متزامن - متاح على جميع الحواسيب والهواتف
            </p>
            <p className="text-[9px] text-slate-300 font-bold tracking-tight">
              تم انشاء التطبيق عن طريق Eng.MahmoudAlqassab
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        .flex-2 { flex: 2; }
      `}</style>
    </div>
  );
};

export default Login;
