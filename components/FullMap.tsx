import React from 'react';
import { MapPin, Car } from 'lucide-react';
import { DriverLocation } from '../types';

interface FullMapProps {
  activeRoute?: boolean;
  driverLocation?: DriverLocation | null;
}

const FullMap: React.FC<FullMapProps> = ({ activeRoute, driverLocation }) => {
  return (
    <div className="absolute inset-0 z-0 bg-slate-50 overflow-hidden pointer-events-none">
      {/* Grid Pattern */}
      <div 
        className="absolute top-0 left-0 w-full h-full opacity-30" 
        style={{ 
          backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', 
          backgroundSize: '24px 24px' 
        }} 
      />
      
      {/* Decorative Roads */}
      <div className="absolute top-0 right-1/4 w-8 h-full bg-white border-x-4 border-slate-200 transform -skew-x-12 opacity-60" />
      <div className="absolute top-1/3 left-0 w-full h-8 bg-white border-y-4 border-slate-200 transform skew-y-6 opacity-60" />
      
      {/* Map Markers (Dynamic based on route) */}
      {activeRoute && (
        <>
           {/* Start Point */}
           <div className="absolute top-1/3 left-1/3 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-bounce">
              <div className="bg-slate-900 text-white px-3 py-1 rounded-full shadow-lg text-xs font-bold mb-1">Pickup</div>
              <MapPin size={40} className="text-slate-900 fill-current" />
           </div>
           {/* End Point */}
           <div className="absolute top-2/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="bg-red-600 text-white px-3 py-1 rounded-full shadow-lg text-xs font-bold mb-1">Dropoff</div>
              <MapPin size={40} className="text-red-600 fill-current" />
           </div>
           {/* Route Line Simulation */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path 
                d="M 33% 33% Q 50% 50% 75% 66%" 
                fill="none" 
                stroke="#0f172a" 
                strokeWidth="4" 
                strokeDasharray="10,5" 
                className="opacity-50"
              />
           </svg>
        </>
      )}

      {/* Driver Animation */}
      {driverLocation && (
         <div 
            className="absolute top-1/2 left-1/2 bg-black p-2 rounded-full shadow-xl z-20 transition-all duration-1000 ease-in-out" 
            style={{ transform: `translate(${driverLocation.x}px, ${driverLocation.y}px)` }}
         >
            <Car className="text-white" size={20} />
         </div>
      )}
    </div>
  );
};

export default FullMap;