import React from 'react';
import { Home, Car, Bus, FileText, User, Bike, Map } from 'lucide-react';
import { TabId } from '../types';

interface SidebarProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems: { id: TabId; icon: React.ElementType; label: string }[] = [
    { id: 'home', icon: Home, label: 'Beranda' },
    { id: 'rides', icon: Car, label: 'Pesan Mobil' },
    { id: 'shuttle', icon: Bus, label: 'Bali Shuttle' },
    { id: 'bike', icon: Bike, label: 'Sewa Motor' },
    { id: 'tour', icon: Map, label: 'Day Tour' },
    { id: 'activity', icon: FileText, label: 'Aktivitas' },
    { id: 'account', icon: User, label: 'Akun Saya' },
  ];

  return (
    <div className="w-16 md:w-20 lg:w-64 bg-white h-full border-r border-gray-200 flex flex-col shadow-xl z-30 flex-shrink-0 transition-all duration-300">
      <div className="p-4 lg:p-6 flex items-center justify-center lg:justify-start gap-3">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
           <span className="text-white font-bold text-lg">K</span>
        </div>
        <span className="font-bold text-xl hidden lg:block tracking-tight truncate">Kinship</span>
      </div>

      <nav className="flex-1 px-2 lg:px-4 py-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center justify-center lg:justify-start gap-4 px-2 lg:px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-black text-white shadow-md' 
                : 'text-gray-500 hover:bg-gray-100 hover:text-black'
            }`}
          >
            <item.icon size={22} className={activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-black'} />
            <span className="font-medium hidden lg:block whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100 hidden md:block">
         <div className="flex items-center justify-center lg:justify-start gap-3 px-2 lg:px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 text-gray-500">
                <User size={16} />
            </div>
            <div className="hidden lg:block overflow-hidden">
                <p className="text-sm font-bold truncate">Wisatawan</p>
                <p className="text-xs text-gray-500 truncate">Gold Member</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Sidebar;