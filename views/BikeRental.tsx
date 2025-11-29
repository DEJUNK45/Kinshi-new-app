import React from 'react';
import { Bike, Check, Star } from 'lucide-react';
import { BIKE_OPTIONS } from '../constants';
import { BikeOption } from '../types';

interface BikeRentalProps {
  addToHistory: (type: string, detail: string, price: number) => void;
  showNotification: (msg: string) => void;
}

const BikeRental: React.FC<BikeRentalProps> = ({ addToHistory, showNotification }) => {
  const handleRent = (bike: BikeOption) => {
    addToHistory('Sewa Motor', `${bike.name} (1 Hari)`, bike.pricePerDay);
    showNotification(`${bike.name} berhasil dipesan! Unit akan diantar ke lokasi Anda.`);
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar">
       <header className="mb-10">
          <div className="flex items-center gap-4 mb-4">
             <div className="bg-orange-100 p-3 rounded-2xl text-orange-600">
                <Bike size={32} />
             </div>
             <div>
                <h1 className="text-3xl font-extrabold text-gray-900">Sewa Motor Bali</h1>
                <p className="text-gray-500">Unit terbaru, bersih, dan diantar ke hotel/villa Anda.</p>
             </div>
          </div>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BIKE_OPTIONS.map((bike) => (
             <div key={bike.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                <div className="h-56 overflow-hidden relative">
                   <img src={bike.image} alt={bike.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                      <Star size={12} className="text-yellow-400 fill-current" />
                      5.0
                   </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                   <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{bike.name}</h3>
                      <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded uppercase tracking-wider">{bike.type}</span>
                   </div>
                   
                   <div className="space-y-2 mb-6 flex-1">
                      {bike.features.map((feature, i) => (
                         <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                            <Check size={14} className="text-green-500" />
                            {feature}
                         </div>
                      ))}
                   </div>

                   <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div>
                         <span className="block text-2xl font-bold text-gray-900">Rp {bike.pricePerDay.toLocaleString('id-ID')}</span>
                         <span className="text-xs text-gray-400">/ 24 jam</span>
                      </div>
                      <button 
                         onClick={() => handleRent(bike)}
                         className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg shadow-orange-200 active:scale-95"
                      >
                         Pesan
                      </button>
                   </div>
                </div>
             </div>
          ))}
       </div>
       
       <div className="mt-12 bg-gray-50 rounded-2xl p-6 text-center text-gray-500 text-sm">
          <p>Syarat Sewa: E-KTP Asli / Passport & Deposit Uang Tunai Rp 500.000 (Dikembalikan saat selesai)</p>
       </div>
    </div>
  );
};

export default BikeRental;