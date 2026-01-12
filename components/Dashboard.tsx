
import React, { useState } from 'react';
import { Employee, AttendanceRecord } from '../types';
import { Clock, CalendarCheck, ShieldAlert, Fingerprint, CalendarPlus } from 'lucide-react';
import LeaveRequestModal from './LeaveRequestModal';

interface DashboardProps {
  employee: Employee;
  records: AttendanceRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ employee, records }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const todayRecord = records[records.length - 1];
  const leaveRemaining = employee.totalLeaveBalance - employee.usedLeave;

  return (
    <div className="space-y-6 animate-fadeIn">
      <LeaveRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="flex justify-between items-start relative z-10">
          <div>
            <h1 className="text-xl font-bold">مرحباً، {employee.name.split(' ')[0]}!</h1>
            <p className="text-blue-100 text-sm mt-1">{employee.location}</p>
          </div>
          <img src={employee.photo} alt="Profile" className="w-12 h-12 rounded-full border-2 border-white/50" />
        </div>
        <div className="mt-6 flex gap-4 relative z-10">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3 flex-1">
            <p className="text-[10px] text-blue-50 uppercase tracking-wider font-bold">رصيد الإجازات</p>
            <p className="text-2xl font-bold">{leaveRemaining} يوم</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3 flex-1">
            <p className="text-[10px] text-blue-50 uppercase tracking-wider font-bold">دوامك اليوم</p>
            <p className="text-sm font-semibold">{employee.shiftStart} - {employee.shiftEnd}</p>
          </div>
        </div>
      </div>

      {/* Action Button: Request Leave */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="w-full bg-white border border-blue-100 p-4 rounded-2xl shadow-sm flex items-center gap-4 group active:scale-95 transition-all"
      >
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <CalendarPlus size={24} />
        </div>
        <div className="text-right">
          <h3 className="text-sm font-bold text-slate-800">تقديم طلب إجازة جديد</h3>
          <p className="text-[10px] text-slate-400">إجازة سنوية، مرضية، أو اضطرارية</p>
        </div>
      </button>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-blue-600">
            <Clock size={18} />
            <span className="text-xs font-semibold">ساعات العمل</span>
          </div>
          <p className="text-xl font-bold text-slate-800">{todayRecord?.totalWorkHours || 0} ساعة</p>
          <p className="text-[10px] text-slate-400 mt-1">إجمالي الوقت الفعلي</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-emerald-600">
            <CalendarCheck size={18} />
            <span className="text-xs font-semibold">وقت الاستراحة</span>
          </div>
          <p className="text-xl font-bold text-slate-800">{todayRecord?.breakDuration || 0} دقيقة</p>
          <p className="text-[10px] text-slate-400 mt-1">وقت الراحة المسجل</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-rose-500">
            <ShieldAlert size={18} />
            <span className="text-xs font-semibold">الخصومات</span>
          </div>
          <p className="text-xl font-bold text-slate-800">{todayRecord?.deduction.toLocaleString() || 0} دينار</p>
          <p className="text-[10px] text-slate-400 mt-1">بسبب التأخير اليوم</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
           <button className="flex flex-col items-center justify-center gap-1 group">
             <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center group-active:bg-blue-100 transition-colors">
               <Fingerprint className="text-blue-600" />
             </div>
             <span className="text-[10px] font-bold text-blue-600 uppercase">مزامنة البصمة</span>
           </button>
        </div>
      </div>

      {/* Today's Movement */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h2 className="text-sm font-bold text-slate-800 mb-4">حركة الحضور اليوم</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-slate-600">وقت الدخول</p>
              <p className="text-sm font-bold text-slate-800">{todayRecord?.checkIn || '--:--'}</p>
            </div>
            <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full font-bold">بصمة إصبع</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-slate-600">وقت الخروج</p>
              <p className="text-sm font-bold text-slate-800">{todayRecord?.checkOut || '--:--'}</p>
            </div>
            <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-1 rounded-full font-bold">بصمة وجه</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
