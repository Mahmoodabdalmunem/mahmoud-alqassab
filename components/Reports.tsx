
import React, { useState, useEffect } from 'react';
import { AttendanceRecord } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getAttendanceInsights } from '../services/geminiService';
// Import BarChart icon as BarChartIcon to avoid conflict with Recharts BarChart
import { BrainCircuit, Loader2, Download, Table as TableIcon, BarChart as BarChartIcon } from 'lucide-react';

interface ReportsProps {
  records: AttendanceRecord[];
  isAdmin: boolean;
}

const Reports: React.FC<ReportsProps> = ({ records, isAdmin }) => {
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoading(true);
      const insight = await getAttendanceInsights(records);
      setAiInsight(insight || '');
      setLoading(false);
    };
    fetchInsight();
  }, [records]);

  const chartData = records.slice(0, 10).map(r => ({
    name: isAdmin ? (r.employeeName?.split(' ')[0] || 'Unknown') : r.date.split('-')[2],
    hours: r.totalWorkHours,
    color: r.status === 'late' ? '#f43f5e' : '#2563eb'
  }));

  const handleExportCSV = () => {
    const headers = ['الموظف', 'التاريخ', 'ساعات العمل', 'مدة الاستراحة (د)', 'الخصم (دينار)', 'الحالة'];
    const csvContent = [
      headers.join(','),
      ...records.map(r => [
        r.employeeName || 'غير معروف',
        r.date,
        r.totalWorkHours,
        r.breakDuration,
        r.deduction,
        r.status === 'present' ? 'حاضر' : r.status === 'late' ? 'متأخر' : r.status === 'absent' ? 'غائب' : 'عطلة'
      ].join(','))
    ].join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `تقرير_الحضور_الشامل_${new Date().toLocaleDateString('ar-SA')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-800">{isAdmin ? 'التقارير الإدارية الشاملة' : 'تقارير الأداء الشخصي'}</h1>
          <p className="text-slate-400 text-sm">إحصائيات {isAdmin ? 'لجميع الموظفين' : 'لساعات عملك'} هذا الشهر</p>
        </div>
        <button 
          onClick={handleExportCSV}
          className="flex items-center gap-2 text-sm font-black text-white bg-emerald-600 px-6 py-3 rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-50 active:scale-95"
        >
          <Download size={18} />
          تصدير إلى إكسل (CSV)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
          <h2 className="text-lg font-black text-slate-800 mb-8 flex items-center gap-3">
             {/* Using BarChartIcon instead of Recharts BarChart to fix prop error */}
             <BarChartIcon size={20} className="text-blue-600" />
             {isAdmin ? 'تحليل مقارنة ساعات عمل الموظفين' : 'ساعات العمل اليومية'}
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8', fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8', fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontFamily: 'Cairo'}}
                />
                <Bar dataKey="hours" radius={[8, 8, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[3rem] p-8 text-white shadow-xl relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <BrainCircuit size={24} className="text-blue-100" />
            </div>
            <h3 className="text-lg font-black">رؤى الذكاء الاصطناعي</h3>
          </div>
          
          <div className="flex-1 relative z-10">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full gap-4">
                <Loader2 className="animate-spin text-blue-200" size={32} />
                <p className="text-sm font-bold text-blue-100">جاري تحليل البيانات...</p>
              </div>
            ) : (
              <p className="text-sm text-blue-50 leading-loose whitespace-pre-line font-medium italic">
                {aiInsight || "يتم جلب الرؤى التحليلية للنظام..."}
              </p>
            )}
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
             <p className="text-[10px] uppercase font-black text-blue-200 tracking-widest text-center">Powered by Gemini Pro</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
            <TableIcon size={22} className="text-slate-400" />
            جدول التقارير المفصل
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead>
              <tr className="border-b border-slate-50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                <th className="pb-4 pr-4">الموظف</th>
                <th className="pb-4 pr-4">التاريخ</th>
                <th className="pb-4 pr-4">ساعات العمل</th>
                <th className="pb-4 pr-4">الاستراحة</th>
                <th className="pb-4 pr-4">الخصم</th>
                <th className="pb-4 pr-4">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {records.map((r) => (
                <tr key={r.id} className="text-slate-700 hover:bg-slate-50/50 transition-colors group">
                  <td className="py-4 pr-4 font-black text-slate-800">{r.employeeName}</td>
                  <td className="py-4 pr-4 font-bold text-slate-500">{r.date}</td>
                  <td className="py-4 pr-4 font-black">{r.totalWorkHours} ساعة</td>
                  <td className="py-4 pr-4 text-slate-400">{r.breakDuration} دقيقة</td>
                  <td className="py-4 pr-4 text-rose-500 font-black">{r.deduction > 0 ? `${r.deduction.toLocaleString()} د.ع` : '-'}</td>
                  <td className="py-4 pr-4">
                     <span className={`text-[10px] font-black px-3 py-1.5 rounded-xl uppercase ${
                        r.status === 'present' ? 'bg-emerald-50 text-emerald-600' : 
                        r.status === 'late' ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'
                     }`}>
                        {r.status === 'present' ? 'منتظم' : r.status === 'late' ? 'متأخر' : 'أخرى'}
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
