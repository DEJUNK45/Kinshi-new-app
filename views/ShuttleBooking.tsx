import React, { useState } from 'react';
import { Bus, ChevronRight, Clock, ArrowRight, MessageCircle, Wallet, CreditCard } from 'lucide-react';
import FullMap from '../components/FullMap';
import { ShuttleRoute } from '../types';
import { SHUTTLE_ROUTES } from '../constants';

interface ShuttleBookingProps {
  addToHistory: (type: string, detail: string, price: number) => void;
  showNotification: (msg: string) => void;
}

const ShuttleBooking: React.FC<ShuttleBookingProps> = ({ addToHistory, showNotification }) => {
  const [shuttleState, setShuttleState] = useState<'list' | 'detail' | 'booked'>('list');
  const [selectedRoute, setSelectedRoute] = useState<ShuttleRoute | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'transfer'>('transfer');

  const handleBookShuttle = () => {
    if (selectedRoute && selectedTime) {
        setShuttleState('booked');
        addToHistory('Bali Shuttle', `${selectedRoute.from} - ${selectedRoute.to} (${selectedTime})`, selectedRoute.price);
        showNotification('Silakan konfirmasi pesanan Anda via WhatsApp.');
        
        // Open WhatsApp
        const message = `Halo Kinship, saya ingin konfirmasi booking Shuttle:\n\n📍 Rute: ${selectedRoute.from} -> ${selectedRoute.to}\n⏰ Jam: ${selectedTime}\n💰 Harga: Rp ${selectedRoute.price.toLocaleString('id-ID')}\n💳 Pembayaran: ${paymentMethod === 'transfer' ? 'Transfer Bank' : 'Cash on Location'}\n\nMohon diproses, terima kasih.`;
        window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  const calculateETA = (startTime: string, duration: string) => {
     // Handle "Every Hour" or non-time formats
     if (!startTime.includes(':')) return null;

     try {
         const [startH, startM] = startTime.split(':').map(Number);
         
         let durH = 0;
         let durM = 0;
         
         // Parse "1j 15m", "45m", "1j"
         const hoursMatch = duration.match(/(\d+)j/);
         const minsMatch = duration.match(/(\d+)m/);
         
         if (hoursMatch) durH = parseInt(hoursMatch[1]);
         if (minsMatch) durM = parseInt(minsMatch[1]);
         
         let totalM = startM + durM;
         let totalH = startH + durH + Math.floor(totalM / 60);
         
         const finalM = totalM % 60;
         const finalH = totalH % 24;
         
         return `${String(finalH).padStart(2, '0')}:${String(finalM).padStart(2, '0')}`;
     } catch (e) {
         return null;
     }
  };

  return (
     <div className="flex h-full flex-col md:flex-row">
        {/* Left Panel: Routes */}
        <div className="w-full md:w-[480px] bg-white h-full shadow-2xl z-10 flex flex-col overflow-y-auto border-r border-gray-200 order-2 md:order-1">
           <div className="p-8 bg-purple-900 text-white sticky top-0 z-20">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                 <Bus className="text-purple-300" /> Bali Shuttle
              </h2>
              <p className="text-purple-200 text-sm mt-2 opacity-80">Layanan antar-jemput premium antar wilayah Bali & Luar Kota.</p>
           </div>

           {shuttleState === 'list' && (
              <div className="p-6 space-y-4 bg-gray-50/50 min-h-full">
                 <div className="flex justify-between items-end mb-2 px-1">
                    <p className="font-bold text-gray-800 text-sm uppercase tracking-wider">Rute Tersedia</p>
                    <span className="text-xs text-purple-600 font-medium cursor-pointer hover:underline">Lihat Semua</span>
                 </div>
                 
                 {SHUTTLE_ROUTES.map((route) => (
                    <div 
                      key={route.id}
                      onClick={() => {
                          setSelectedRoute(route); 
                          setShuttleState('detail');
                          setSelectedTime(null);
                      }}
                      className="group bg-white border border-gray-100 p-5 rounded-2xl cursor-pointer hover:border-purple-500 hover:ring-1 hover:ring-purple-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                       <div className="flex justify-between items-start mb-5">
                          <div className="flex flex-col gap-1.5">
                             <span className="text-lg font-bold text-gray-900">{route.from}</span>
                             <div className="flex items-center gap-2">
                                <div className="h-4 w-[1px] bg-gray-300 mx-1"></div>
                                <span className="text-gray-500 text-xs font-medium bg-gray-100 px-2 py-0.5 rounded">{route.duration}</span>
                             </div>
                             <span className="text-lg font-bold text-gray-900">{route.to}</span>
                          </div>
                          <div className="text-right">
                             <span className="block font-bold text-xl text-purple-700">Rp {route.price.toLocaleString('id-ID', { compactDisplay: "short" })}</span>
                             <span className="text-xs text-gray-400">/orang</span>
                          </div>
                       </div>
                       <div className="w-full bg-gray-50 text-gray-600 py-3 rounded-xl text-sm font-bold text-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                          Pilih Jadwal
                       </div>
                    </div>
                 ))}
                 <div className="h-8"></div>
              </div>
           )}

           {shuttleState === 'detail' && selectedRoute && (
              <div className="flex-1 flex flex-col bg-white">
                 <div className="p-6 flex-1 overflow-y-auto">
                    <button onClick={() => { setShuttleState('list'); setSelectedTime(null); }} className="text-sm font-medium text-gray-500 flex items-center mb-6 hover:text-black transition-colors group">
                       <div className="p-1 bg-gray-100 rounded-full mr-2 group-hover:bg-gray-200">
                        <ChevronRight className="rotate-180 w-4 h-4" /> 
                       </div>
                       Kembali ke Daftar Rute
                    </button>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-3xl mb-8 border border-purple-100 shadow-sm">
                       <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 leading-snug">
                            {selectedRoute.from} 
                            <div className="flex items-center justify-center gap-4 my-2 opacity-30">
                                <div className="h-[1px] bg-black w-12"></div>
                                <span className="text-xs uppercase tracking-widest">Menuju</span>
                                <div className="h-[1px] bg-black w-12"></div>
                            </div>
                            {selectedRoute.to}
                        </h3>
                       
                       <div className="flex justify-between items-center mb-6 border-b border-purple-100 pb-6">
                          <span className="text-gray-600 font-medium">Harga Tiket</span>
                          <span className="font-bold text-2xl text-purple-700">Rp {selectedRoute.price.toLocaleString('id-ID')}</span>
                       </div>
                       
                       <div className="mb-6">
                          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">1. Pilih Jam Keberangkatan</label>
                          <div className="grid grid-cols-2 gap-3">
                             {selectedRoute.times.map((time) => {
                                const isSelected = selectedTime === time;
                                return (
                                    <button 
                                        key={time} 
                                        onClick={() => setSelectedTime(time)}
                                        className={`py-3 px-4 border rounded-xl font-semibold transition-all ${
                                            isSelected 
                                            ? 'bg-black text-white border-black ring-2 ring-purple-200' 
                                            : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                                        }`}
                                    >
                                    {time}
                                    </button>
                                );
                             })}
                          </div>
                       </div>

                       {/* ETA Display */}
                       {selectedTime && calculateETA(selectedTime, selectedRoute.duration) && (
                           <div className="mb-6 bg-white p-4 rounded-xl border border-purple-100 shadow-sm animate-fade-in-up">
                               <div className="flex items-center justify-between text-sm">
                                   <div>
                                       <span className="text-gray-500 block text-xs mb-1">Berangkat</span>
                                       <span className="font-bold text-lg text-gray-900">{selectedTime}</span>
                                   </div>
                                   <div className="flex flex-col items-center px-4">
                                       <ArrowRight size={16} className="text-purple-300" />
                                       <span className="text-[10px] text-purple-400 font-medium mt-1">{selectedRoute.duration}</span>
                                   </div>
                                   <div className="text-right">
                                       <span className="text-gray-500 block text-xs mb-1">Estimasi Tiba</span>
                                       <span className="font-bold text-lg text-green-600 flex items-center gap-1">
                                           <Clock size={16} />
                                           {calculateETA(selectedTime, selectedRoute.duration)}
                                       </span>
                                   </div>
                               </div>
                           </div>
                       )}

                       {/* Payment Method */}
                       <div className="mb-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">2. Metode Pembayaran</label>
                            <div className="flex flex-col gap-3">
                                <div 
                                    onClick={() => setPaymentMethod('transfer')}
                                    className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${paymentMethod === 'transfer' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <CreditCard size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-gray-900">Transfer Bank (BCA/Mandiri)</p>
                                            <p className="text-xs text-gray-500">Konfirmasi bukti transfer via WA</p>
                                        </div>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'transfer' ? 'border-purple-600' : 'border-gray-300'}`}>
                                        {paymentMethod === 'transfer' && <div className="w-2.5 h-2.5 rounded-full bg-purple-600"></div>}
                                    </div>
                                </div>
                                
                                <div 
                                    onClick={() => setPaymentMethod('cash')}
                                    className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${paymentMethod === 'cash' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                            <Wallet size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-gray-900">Tunai / Cash</p>
                                            <p className="text-xs text-gray-500">Bayar di tempat / ke supir</p>
                                        </div>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cash' ? 'border-purple-600' : 'border-gray-300'}`}>
                                        {paymentMethod === 'cash' && <div className="w-2.5 h-2.5 rounded-full bg-purple-600"></div>}
                                    </div>
                                </div>
                            </div>
                       </div>
                    </div>
                 </div>
                 
                 <div className="p-6 border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] z-20">
                    <button 
                        onClick={handleBookShuttle} 
                        disabled={!selectedTime}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition shadow-xl flex items-center justify-center gap-2 ${
                            selectedTime 
                            ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-200 active:scale-[0.98]' 
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                        }`}
                    >
                       <MessageCircle size={24} />
                       {selectedTime ? 'Konfirmasi via WhatsApp' : 'Pilih Jam Dulu'}
                    </button>
                 </div>
              </div>
           )}

           {shuttleState === 'booked' && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 bg-purple-50/50">
                 <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-scale-in">
                    <Bus size={48} />
                 </div>
                 <h2 className="text-2xl font-bold text-purple-900 mb-2">Menunggu Konfirmasi</h2>
                 <p className="text-center text-gray-600 mb-8 max-w-xs">Silakan selesaikan pemesanan di WhatsApp dengan admin kami.</p>
                 
                 <div className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100 w-full max-w-sm mb-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-blue-500"></div>
                    <p className="text-center text-xs text-gray-400 uppercase tracking-widest mb-2">Kode Booking Sementara</p>
                    <p className="text-center font-mono text-2xl tracking-widest font-bold text-gray-900">PENDING</p>
                    {selectedTime && (
                        <div className="mt-4 pt-4 border-t border-gray-100 text-center space-y-2">
                             <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Jadwal</span>
                                <span className="font-bold">{selectedTime}</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Pembayaran</span>
                                <span className="font-bold text-purple-700 uppercase">{paymentMethod}</span>
                             </div>
                        </div>
                    )}
                 </div>

                 <button 
                    onClick={handleBookShuttle}
                    className="w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition flex items-center justify-center gap-2 mb-3"
                 >
                    <MessageCircle size={20} /> Buka WhatsApp Lagi
                 </button>
                 <button onClick={() => { setShuttleState('list'); setSelectedTime(null); }} className="text-gray-500 hover:text-black font-medium py-2">
                    Kembali ke Menu Utama
                 </button>
              </div>
           )}
        </div>

        {/* Right Panel: Map Preview for Route */}
        <div className="flex-1 relative bg-gray-100 order-1 md:order-2 h-48 md:h-full">
           <FullMap activeRoute={shuttleState !== 'booked'} />
           <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-lg max-w-xs border border-white/50 hidden md:block">
              <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Bus size={16} className="text-purple-600"/> Informasi Armada
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Armada Toyota HiAce Luxury kami dilengkapi dengan AC, USB Charger, Reclining Seat, dan Free Wi-Fi untuk kenyamanan perjalanan jauh Anda.
              </p>
           </div>
        </div>
     </div>
  );
};

export default ShuttleBooking;