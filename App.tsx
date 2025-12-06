import React, { useState } from 'react';
import { InvitationData, AppState } from './types';
import InvitationCard from './components/InvitationCard';
import FloatingHearts from './components/FloatingHearts';
import { Mail, Heart } from 'lucide-react';

const invitationData: InvitationData = {
  guestName: "糖糖小兔",
  restaurantName: "仧乆 (cháng jiǔ) · 意思餐廳",
  roomNumber: "8808",
  pax: 2,
  date: "12月7日 晚宴",
  perks: "极致的浪漫", // Updated value as requested
  address: "荷叶地街道齐云山路与汤池路交口百利中心南塔写字楼8楼811室",
  phone: "17505698815"
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.CLOSED);

  const handleOpen = () => {
    setAppState(AppState.OPENING);
    setTimeout(() => {
      setAppState(AppState.OPEN);
    }, 800); // Wait for transition
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-100 to-rose-200 flex items-center justify-center p-4 overflow-hidden relative font-sans">
      <FloatingHearts />
      
      {/* Overlay Content */}
      <div className="relative z-10 w-full flex justify-center">
        
        {appState === AppState.CLOSED && (
          <div 
            className="group cursor-pointer transform transition-all duration-500 hover:scale-105"
            onClick={handleOpen}
          >
            <div className="relative bg-white w-80 h-56 rounded-lg shadow-2xl flex items-center justify-center border-2 border-pink-200 overflow-hidden">
                {/* Envelope Flap Appearance */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-pink-50 to-white opacity-50"></div>
                
                <div className="text-center z-10 space-y-4">
                     <div className="bg-pink-100 p-4 rounded-full inline-block shadow-inner">
                        <Mail className="w-12 h-12 text-pink-500" />
                     </div>
                     <div>
                        <p className="text-gray-500 text-sm tracking-widest uppercase mb-1">To</p>
                        <h2 className="text-3xl text-gray-800 font-cursive">{invitationData.guestName}</h2>
                     </div>
                     <div className="pt-2">
                        <span className="text-xs text-pink-400 bg-pink-50 px-3 py-1 rounded-full border border-pink-100 animate-pulse">
                            点击开启 Click to Open
                        </span>
                     </div>
                </div>
            </div>
          </div>
        )}

        {appState === AppState.OPENING && (
           <div className="transition-all duration-700 transform scale-110 opacity-0">
               <Heart className="w-32 h-32 text-pink-500 fill-pink-500 animate-ping" />
           </div>
        )}

        {appState === AppState.OPEN && (
          <InvitationCard data={invitationData} />
        )}

      </div>
      
      {/* Decorative footer */}
      <div className="absolute bottom-4 text-center w-full z-0 opacity-50">
        <p className="text-[10px] text-pink-400 uppercase tracking-[0.3em]">Romantic Dinner Invitation</p>
      </div>
    </div>
  );
};

export default App;