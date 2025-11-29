import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import Sidebar from './components/Sidebar';
import HomeView from './views/Home';
import RideBooking from './views/RideBooking';
import ShuttleBooking from './views/ShuttleBooking';
import BikeRental from './views/BikeRental';
import DayTour from './views/DayTour';
import Activity from './views/Activity';
import Account from './views/Account';
import { TabId, HistoryItem } from './types';
import { MOCK_HISTORY } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [history, setHistory] = useState<HistoryItem[]>([...MOCK_HISTORY]);
  const [notification, setNotification] = useState<string | null>(null);

  const addToHistory = (type: string, detail: string, price: number) => {
    const newEntry: HistoryItem = {
      id: Date.now(),
      type,
      detail,
      price,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      status: 'Selesai'
    };
    setHistory([newEntry, ...history]);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="flex h-screen w-full bg-white font-sans text-slate-900 overflow-hidden relative selection:bg-purple-100 selection:text-purple-900">
      
      {/* Global Toast Notification */}
      <div 
        className={`fixed top-6 right-6 z-50 transition-all duration-500 transform ${
            notification ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 pr-8 border border-slate-700">
            <CheckCircle size={20} className="text-green-400" />
            <span className="font-medium">{notification}</span>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 h-full relative bg-white overflow-hidden">
         {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} />}
         {activeTab === 'rides' && <RideBooking addToHistory={addToHistory} showNotification={showNotification} />}
         {activeTab === 'shuttle' && <ShuttleBooking addToHistory={addToHistory} showNotification={showNotification} />}
         {activeTab === 'bike' && <BikeRental addToHistory={addToHistory} showNotification={showNotification} />}
         {activeTab === 'tour' && <DayTour addToHistory={addToHistory} showNotification={showNotification} />}
         {activeTab === 'activity' && <Activity history={history} setActiveTab={setActiveTab} />}
         {activeTab === 'account' && <Account />}
      </main>
    </div>
  );
};

export default App;