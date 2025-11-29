import React from 'react';
import { FileText, Bus, Car } from 'lucide-react';
import { HistoryItem, TabId } from '../types';

interface ActivityProps {
  history: HistoryItem[];
  setActiveTab: (tab: TabId) => void;
}

const Activity: React.FC<ActivityProps> = ({ history, setActiveTab }) => {
  return (
     <div className="p-6 md:p-12 max-w-4xl mx-auto h-full overflow-y-auto custom-scrollbar">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Aktivitas Saya</h2>
        
        {history.length === 0 ? (
           <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText size={40} className="text-gray-300" />
              </div>
              <p className="text-gray-900 font-bold text-lg mb-2">Belum ada riwayat perjalanan.</p>
              <p className="text-gray-500 mb-6">Yuk mulai jelajahi Bali dengan Kinship!</p>
              <button 
                onClick={() => setActiveTab('home')} 
                className="text-white bg-black px-6 py-3 rounded-full font-bold hover:bg-gray-800 transition shadow-lg"
              >
                Mulai Pesan Sekarang
              </button>
           </div>
        ) : (
           <div className="space-y-4">
              {history.map((item) => (
                 <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-5 mb-4 sm:mb-0">
                       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.type.includes('Shuttle') ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
                          {item.type.includes('Shuttle') ? <Bus size={28} /> : <Car size={28} />}
                       </div>
                       <div>
                          <div className="flex items-center gap-2 mb-1">
                             <h4 className="font-bold text-lg text-gray-900">{item.type}</h4>
                             {item.status === 'Selesai' && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Selesai</span>}
                          </div>
                          <p className="text-gray-600 text-sm font-medium">{item.detail}</p>
                          <p className="text-xs text-gray-400 mt-1">{item.date}</p>
                       </div>
                    </div>
                    <div className="text-right pl-0 sm:pl-4 self-end sm:self-center w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                       <span className="block font-bold text-lg text-gray-900">Rp {item.price.toLocaleString('id-ID')}</span>
                       <button className="text-xs text-blue-600 font-bold mt-1 hover:underline">Lihat Detail</button>
                    </div>
                 </div>
              ))}
           </div>
        )}
     </div>
  );
};

export default Activity;