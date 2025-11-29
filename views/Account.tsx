import React from 'react';
import { User, LogOut, ChevronRight, Settings, CreditCard, HelpCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const SPENDING_DATA = [
  { name: 'Jan', amount: 150000 },
  { name: 'Feb', amount: 300000 },
  { name: 'Mar', amount: 450000 },
  { name: 'Apr', amount: 200000 },
  { name: 'May', amount: 600000 },
  { name: 'Jun', amount: 350000 },
];

const Account: React.FC = () => {
  return (
     <div className="p-6 md:p-12 max-w-3xl mx-auto h-full overflow-y-auto custom-scrollbar">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Akun Saya</h2>
        
        <div className="flex flex-col md:flex-row gap-6 mb-10">
            {/* Profile Card */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center flex-1 flex flex-col items-center justify-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg relative">
                    <User size={64} className="text-gray-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Wisatawan Bali</h3>
                <p className="text-gray-500 font-medium">+62 812 3456 7890</p>
                <div className="mt-4 bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Gold Member
                </div>
            </div>

             {/* Spending Chart */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex-1 min-h-[250px] flex flex-col">
                <h4 className="font-bold text-gray-900 mb-4 text-sm">Pengeluaran Transportasi (6 Bulan)</h4>
                <div className="flex-1 w-full h-full min-h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={SPENDING_DATA}>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                            <Tooltip 
                                cursor={{fill: '#f3f4f6'}}
                                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                            />
                            <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                                {SPENDING_DATA.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 4 ? '#000000' : '#cbd5e1'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
        
        <div className="space-y-3">
            {[
                { label: 'Metode Pembayaran', icon: CreditCard }, 
                { label: 'Pengaturan Bahasa', icon: Settings }, 
                { label: 'Pusat Bantuan', icon: HelpCircle }
            ].map((item) => (
              <button key={item.label} className="w-full flex justify-between items-center p-5 bg-white rounded-2xl border border-gray-100 hover:bg-gray-50 hover:border-gray-300 transition-all group">
                 <div className="flex items-center gap-4">
                    <div className="p-2 bg-gray-100 rounded-lg text-gray-500 group-hover:text-black transition-colors">
                        <item.icon size={20} />
                    </div>
                    <span className="font-bold text-gray-700 group-hover:text-black">{item.label}</span>
                 </div>
                 <ChevronRight size={18} className="text-gray-300 group-hover:text-black" />
              </button>
           ))}
           
           <button className="w-full flex justify-between items-center p-5 bg-red-50 text-red-600 rounded-2xl border border-red-100 hover:bg-red-100 mt-8 font-bold transition-colors">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-red-100 rounded-lg">
                    <LogOut size={20} />
                </div>
                <span>Keluar Aplikasi</span>
              </div>
           </button>
        </div>
        <p className="text-center text-gray-300 text-xs mt-8">Version 1.0.2 • Kinship Tour Bali</p>
     </div>
  );
};

export default Account;