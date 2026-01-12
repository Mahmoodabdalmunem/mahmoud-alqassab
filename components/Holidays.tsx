
import React from 'react';
import { Holiday } from '../types';
import { PartyPopper, Calendar } from 'lucide-react';

interface HolidaysProps {
  holidays: Holiday[];
}

const Holidays: React.FC<HolidaysProps> = ({ holidays }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center py-4">
        <div className="inline-flex bg-amber-100 p-4 rounded-full text-amber-600 mb-3">
          <PartyPopper size={32} />
        </div>
        <h1 className="text-xl font-bold text-slate-800">العطلات الرسمية</h1>
        <p className="text-slate-500 text-sm">قائمة الإجازات المعتمدة لعام 2024</p>
      </div>

      <div className="grid gap-4">
        {holidays.map((holiday) => (
          <div key={holiday.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Calendar size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">{holiday.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{holiday.date}</p>
            </div>
            <div className="bg-slate-50 px-3 py-1 rounded-full">
              <span className="text-[10px] font-bold text-slate-500">رسمي</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 mt-8">
        <h4 className="text-blue-800 font-bold text-sm mb-2">ملاحظة هامة</h4>
        <p className="text-blue-600 text-xs leading-relaxed">
          يتم تحديث مواعيد الأعياد الدينية بناءً على رؤية الهلال، يرجى متابعة التنبيهات الرسمية من قسم الموارد البشرية.
        </p>
      </div>
    </div>
  );
};

export default Holidays;
