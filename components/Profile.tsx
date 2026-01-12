
import React from 'react';
import { Employee } from '../types';
import { MapPin, Clock, Calendar, ShieldCheck, Mail, Phone, Wallet, Briefcase, LogOut, Smartphone, Download } from 'lucide-react';

interface ProfileProps {
  employee: Employee;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ employee, onLogout }) => {
  const netSalary = employee.baseSalary - employee.totalDeductions;

  return (
    <div className="space-y-6 animate-fadeIn pb-24">
      {/* Header Profile */}
      <div className="flex flex-col items-center py-4">
        <div className="relative">
          <img 
            src={employee.photo} 
            alt={employee.name} 
            className="w-28 h-28 rounded-[2.5rem] object-cover border-4 border-white shadow-xl" 
          />
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-xl text-white shadow-lg border-2 border-white">
            <ShieldCheck size={20} />
          </div>
        </div>
        <h1 className="mt-4 text-xl font-black text-slate-800">{employee.name}</h1>
        <div className="flex items-center gap-2 mt-1">
          <Briefcase size={14} className="text-blue-500" />
          <p className="text-slate-500 text-sm font-bold">{employee.department}</p>
        </div>
      </div>

      {/* App Install Guide (Mobile Exclusive feeling) */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-6 text-white shadow-lg overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
        <div className="flex items-start gap-4 relative z-10">
          <div className="bg-white/20 p-3 rounded-2xl">
            <Smartphone size={24} />
          </div>
          <div>
            <h3 className="font-black text-sm">استخدمه كتطبيق على هاتفك</h3>
            <p className="text-[10px] text-blue-100 mt-1 leading-relaxed">
              للوصول السريع، اضغط على زر "مشاركة" في المتصفح ثم اختر "إضافة إلى الشاشة الرئيسية".
            </p>
          </div>
        </div>
      </div>

      {/* Salary Card */}
      <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
            <Wallet size={20} />
          </div>
          <h2 className="text-sm font-black text-slate-800">الملخص المالي لشهر مايو</h2>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-xs font-bold">الراتب الإجمالي</span>
            <span className="font-black text-slate-700">{employee.baseSalary.toLocaleString()} دينار</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-xs font-bold">إجمالي الخصومات</span>
            <span className="font-black text-rose-500">-{employee.totalDeductions.toLocaleString()} دينار</span>
          </div>
          <div className="h-px bg-slate-100 my-2"></div>
          <div className="flex justify-between items-center">
            <span className="text-blue-600 text-sm font-black">الراتب الصافي</span>
            <div className="text-right">
              <span className="text-2xl font-black text-emerald-600">{netSalary.toLocaleString()}</span>
              <span className="text-[10px] text-emerald-600 mr-1 font-bold">د.ع</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Sections */}
      <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wide">فرع العمل</p>
            <p className="text-sm font-bold text-slate-800">{employee.branch}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wide">جدول الدوام</p>
            <p className="text-sm font-bold text-slate-800">{employee.shiftStart} صباحاً - {employee.shiftEnd} مساءً</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wide">تاريخ الانضمام</p>
            <p className="text-sm font-bold text-slate-800">12 يناير 2022</p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex gap-4">
          <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all">
            <Mail size={18} />
            <span className="text-xs font-black">البريد</span>
          </button>
          <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all">
            <Phone size={18} />
            <span className="text-xs font-black">اتصال</span>
          </button>
        </div>
      </div>

      <button 
        onClick={onLogout}
        className="w-full bg-rose-50 text-rose-600 font-black py-5 rounded-[2rem] text-sm transition-all hover:bg-rose-100 flex items-center justify-center gap-2 active:scale-95"
      >
        <LogOut size={18} />
        تسجيل الخروج من النظام
      </button>

      <div className="text-center pt-4">
        <p className="text-[9px] text-slate-300 font-bold tracking-tight">
          تم انشاء التطبيق عن طريق Eng.MahmoudAlqassab
        </p>
      </div>
    </div>
  );
};

export default Profile;
