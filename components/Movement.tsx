
import React from 'react';
import { AttendanceRecord } from '../types';
import { LogIn, LogOut, Coffee, AlertCircle } from 'lucide-react';

interface MovementProps {
  records: AttendanceRecord[];
}

const Movement: React.FC<MovementProps> = ({ records }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-lg font-bold text-slate-800">سجل التحركات اليومي</h2>
      
      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
        {records.slice().reverse().map((record) => (
          <div key={record.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Dot */}
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${
              record.status === 'late' ? 'bg-rose-500 text-white' : 'bg-blue-600 text-white'
            }`}>
              {record.status === 'holiday' ? <Coffee size={18}/> : <LogIn size={18} />}
            </div>
            
            {/* Content */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-800">{record.date}</div>
                <time className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  record.status === 'late' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {record.status === 'late' ? 'تأخير' : record.status === 'holiday' ? 'عطلة' : 'في الوقت'}
                </time>
              </div>
              
              {record.status !== 'holiday' ? (
                <div className="text-slate-500 text-xs mt-2 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1"><LogIn size={12}/> دخول:</span>
                    <span className="font-bold text-slate-700">{record.checkIn}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1"><LogOut size={12}/> خروج:</span>
                    <span className="font-bold text-slate-700">{record.checkOut || '--:--'}</span>
                  </div>
                  {record.deduction > 0 && (
                    <div className="flex justify-between items-center text-rose-500 font-bold bg-rose-50 p-2 rounded-lg">
                      <span className="flex items-center gap-1"><AlertCircle size={12}/> خصم:</span>
                      <span>{record.deduction.toLocaleString()} دينار</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-slate-400 text-xs mt-2 italic">إجازة أسبوعية / عطلة رسمية</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movement;
