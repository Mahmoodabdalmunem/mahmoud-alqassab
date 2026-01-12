
import React, { useState } from 'react';
import { X, Camera, Paperclip, Send } from 'lucide-react';

interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ isOpen, onClose }) => {
  const [attachment, setAttachment] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachment(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-t-[2.5rem] sm:rounded-[2.5rem] p-8 shadow-2xl relative animate-slideUp">
        <button onClick={onClose} className="absolute top-6 left-6 p-2 bg-slate-100 rounded-full text-slate-500">
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-slate-800 mb-6 mt-2 text-center">تقديم طلب إجازة</h2>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('تم إرسال الطلب بنجاح'); onClose(); }}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 mr-2 uppercase">نوع الإجازة</label>
            <select className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
              <option>إجازة سنوية</option>
              <option>إجازة مرضية</option>
              <option>إجازة اضطرارية</option>
              <option>أخرى</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 mr-2 uppercase">من تاريخ</label>
              <input type="date" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 mr-2 uppercase">إلى تاريخ</label>
              <input type="date" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm outline-none" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 mr-2 uppercase">السبب / الملاحظات</label>
            <textarea 
              rows={3} 
              placeholder="اكتب سبب الإجازة هنا..."
              className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm outline-none resize-none"
            ></textarea>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 mr-2 uppercase">المرفقات (صورة التقرير أو الطلب)</label>
            <div className="flex items-center gap-4">
              <label className="flex-1 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                {attachment ? (
                  <img src={attachment} alt="Preview" className="h-16 w-16 object-cover rounded-lg" />
                ) : (
                  <>
                    <Camera className="text-slate-400 mb-1" size={24} />
                    <span className="text-[10px] text-slate-500 font-bold">ارفاق صورة</span>
                  </>
                )}
              </label>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all mt-4">
            <Send size={18} />
            إرسال الطلب للمراجعة
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeaveRequestModal;
