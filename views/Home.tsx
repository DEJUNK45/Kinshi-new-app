import React from 'react';
import { Car, Bus, Bike, Calendar } from 'lucide-react';
import { TabId } from '../types';

interface HomeProps {
  setActiveTab: (tab: TabId) => void;
}

const HomeView: React.FC<HomeProps> = ({ setActiveTab }) => {
  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar">
      <header className="mb-10 animate-fade-in-up">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
          Explore Bali, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Tanpa Ribet.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl">
          Satu aplikasi untuk private car, shuttle antar kota, dan sewa motor di Pulau Dewata.
        </p>
      </header>

      {/* Services Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div onClick={() => setActiveTab('rides')} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
           <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Car size={28} />
           </div>
           <h3 className="font-bold text-lg mb-1">Private Car</h3>
           <p className="text-sm text-gray-500">Sewa mobil dengan supir ramah.</p>
        </div>

        <div onClick={() => setActiveTab('shuttle')} className="bg-white p-6 rounded-2xl shadow-sm border border-purple-100 hover:shadow-xl hover:-translate-y-1 hover:border-purple-300 transition-all duration-300 cursor-pointer group relative overflow-hidden">
           <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">Populer</div>
           <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Bus size={28} />
           </div>
           <h3 className="font-bold text-lg mb-1">Bali Shuttle</h3>
           <p className="text-sm text-gray-500">Antar jemput Canggu, Ubud, Uluwatu.</p>
        </div>

        <div onClick={() => setActiveTab('bike')} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
           <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Bike size={28} />
           </div>
           <h3 className="font-bold text-lg mb-1">Sewa Motor</h3>
           <p className="text-sm text-gray-500">Lepas kunci atau dengan ojek.</p>
        </div>

         <div onClick={() => setActiveTab('tour')} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
           <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Calendar size={28} />
           </div>
           <h3 className="font-bold text-lg mb-1">Day Tour</h3>
           <p className="text-sm text-gray-500">Paket wisata 10 jam keliling Bali.</p>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-black rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
         {/* Abstract Circles */}
         <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
         <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
               <h2 className="text-3xl font-bold mb-2">Promo Grand Opening!</h2>
               <p className="text-gray-300 mb-6 max-w-md leading-relaxed">Diskon 50% untuk perjalanan Shuttle pertama Anda ke Ubud atau Uluwatu. <br/>Kode: <span className="font-mono bg-white/10 px-2 py-1 rounded text-yellow-400">KINSHIPBALI</span></p>
               <button onClick={() => setActiveTab('shuttle')} className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors shadow-lg active:scale-95">
                  Coba Shuttle Sekarang
               </button>
            </div>
            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-md border border-white/10 shadow-inner w-full md:w-auto min-w-[280px]">
               <div className="flex items-center gap-4 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full ring-4 ring-green-500/20"></div>
                  <span className="font-semibold text-sm tracking-wide">Canggu Station</span>
               </div>
               <div className="h-8 border-l-2 border-dashed border-gray-500 ml-1.5 opacity-50"></div>
               <div className="flex items-center gap-4 mt-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full ring-4 ring-purple-500/20"></div>
                  <span className="font-semibold text-sm tracking-wide">Ubud Center</span>
               </div>
               <div className="mt-6 text-right border-t border-white/10 pt-4">
                  <span className="text-xs line-through text-gray-400 block mb-1">Rp 75.000</span>
                  <span className="block text-2xl font-bold text-green-400">Rp 37.500</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default HomeView;