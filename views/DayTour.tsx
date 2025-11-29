import React from 'react';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import { TOUR_PACKAGES } from '../constants';
import { TourPackage } from '../types';

interface DayTourProps {
  addToHistory: (type: string, detail: string, price: number) => void;
  showNotification: (msg: string) => void;
}

const DayTour: React.FC<DayTourProps> = ({ addToHistory, showNotification }) => {
  const handleBook = (tour: TourPackage) => {
    addToHistory('Day Tour', tour.title, tour.price);
    showNotification('Booking Tour Berhasil! Tim kami akan menghubungi Anda via WhatsApp.');
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar">
       <header className="mb-10">
          <div className="flex items-center gap-4 mb-4">
             <div className="bg-teal-100 p-3 rounded-2xl text-teal-600">
                <Calendar size={32} />
             </div>
             <div>
                <h1 className="text-3xl font-extrabold text-gray-900">Explore Bali Tours</h1>
                <p className="text-gray-500">Paket wisata harian lengkap dengan supir & bbm. All-in.</p>
             </div>
          </div>
       </header>

       <div className="space-y-6">
          {TOUR_PACKAGES.map((tour) => (
             <div key={tour.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row group">
                <div className="md:w-1/3 h-64 md:h-auto overflow-hidden relative">
                   <img src={tour.image} alt={tour.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute top-4 left-4 bg-black/60 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-bold">
                      Best Seller
                   </div>
                </div>
                
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                   <div>
                       <div className="flex justify-between items-start mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">{tour.title}</h3>
                          <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">
                             <Clock size={12} /> {tour.duration}
                          </div>
                       </div>
                       <p className="text-gray-500 mb-6">{tour.description}</p>
                       
                       <div>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Highlights</p>
                          <div className="flex flex-wrap gap-2">
                             {tour.highlights.map((highlight, i) => (
                                <span key={i} className="inline-flex items-center gap-1 bg-teal-50 text-teal-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                                   <MapPin size={12} /> {highlight}
                                </span>
                             ))}
                          </div>
                       </div>
                   </div>

                   <div className="flex items-end justify-between mt-8 pt-6 border-t border-gray-50">
                      <div>
                         <span className="text-xs text-gray-400 block mb-1">Harga per mobil (Max 5 org)</span>
                         <span className="block text-3xl font-bold text-gray-900">Rp {tour.price.toLocaleString('id-ID')}</span>
                      </div>
                      <button 
                         onClick={() => handleBook(tour)}
                         className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-teal-200 active:scale-95 flex items-center gap-2"
                      >
                         Booking <ArrowRight size={18} />
                      </button>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export default DayTour;