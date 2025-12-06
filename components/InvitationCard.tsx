import React from 'react';
import { InvitationData } from '../types';
import { MapPin, Phone, User, Clock, Gift, Star, Navigation, Heart } from 'lucide-react';

interface InvitationCardProps {
  data: InvitationData;
}

const InvitationCard: React.FC<InvitationCardProps> = ({ data }) => {
  // Hardcoded poem as requested by the user
  const poem = `暮色漸沉春意濃，
牡丹芍藥待君容。
佳釀清歌花影動，
誠邀卿共月下逢。`;

  const handleOpenMap = () => {
    // Construct a map search query
    const query = encodeURIComponent(`${data.restaurantName} ${data.address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="relative w-full max-w-md bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl shadow-pink-200 border border-pink-100 overflow-hidden animate-[fadeIn_1s_ease-out]">
      {/* Header Image Placeholder */}
      <div className="h-48 w-full bg-gradient-to-b from-pink-200 to-pink-50 relative">
        <img 
            src="https://picsum.photos/800/400?grayscale&blur=2" 
            alt="Romantic Atmosphere" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-pink-800">
           <div className="bg-white/80 p-3 rounded-full mb-2 shadow-lg">
                <Heart className="w-8 h-8 text-pink-500 fill-pink-500 animate-pulse" />
           </div>
           <h1 className="font-cursive text-4xl text-pink-600 drop-shadow-sm">预定请柬</h1>
        </div>
      </div>

      <div className="p-8 space-y-6">
        
        {/* Guest Name & Fixed Poem */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">To: {data.guestName}</h2>
          <div className="min-h-[80px] flex items-center justify-center">
              <p className="font-cursive text-xl text-pink-600 leading-relaxed whitespace-pre-line">
                {poem}
              </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="space-y-4">
            
            {/* Restaurant */}
            <div className="flex items-start space-x-4 p-3 bg-pink-50 rounded-xl border border-pink-100 transition hover:shadow-md">
                <div className="p-2 bg-white rounded-full shadow-sm">
                    <Star className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                    <p className="text-xs text-pink-400 uppercase font-semibold tracking-wider">餐厅</p>
                    <p className="text-gray-800 font-bold text-lg">{data.restaurantName}</p>
                    <p className="text-gray-500 text-sm">Room {data.roomNumber}</p>
                </div>
            </div>

            {/* Time & Pax */}
            <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-pink-50 rounded-xl border border-pink-100">
                     <Clock className="w-5 h-5 text-pink-400" />
                     <div>
                        <p className="text-xs text-pink-400 font-semibold">时间</p>
                        <p className="text-gray-700 font-medium">{data.date}</p>
                     </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-pink-50 rounded-xl border border-pink-100">
                     <User className="w-5 h-5 text-pink-400" />
                     <div>
                        <p className="text-xs text-pink-400 font-semibold">人数</p>
                        <p className="text-gray-700 font-medium">{data.pax} 位</p>
                     </div>
                </div>
            </div>

             {/* Perks (Label: Exclusive Perks, Value: Ultimate Romance) */}
            <div className="flex items-center space-x-3 p-3 bg-pink-50 rounded-xl border border-pink-100">
                <Gift className="w-5 h-5 text-pink-400" />
                <div>
                <p className="text-xs text-pink-400 font-semibold">专属礼遇</p>
                <p className="text-gray-700 font-medium">{data.perks}</p>
                </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-3 p-3 bg-pink-50 rounded-xl border border-pink-100 cursor-pointer hover:bg-pink-100 transition" onClick={handleOpenMap}>
                <MapPin className="w-5 h-5 text-pink-400 mt-1 flex-shrink-0" />
                <div className="flex-grow">
                    <p className="text-xs text-pink-400 font-semibold mb-1">地址 (点击导航)</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{data.address}</p>
                </div>
                <Navigation className="w-4 h-4 text-pink-300 self-center" />
            </div>

            {/* Phone */}
             <div className="flex items-center space-x-3 p-3 bg-pink-50 rounded-xl border border-pink-100">
                <Phone className="w-5 h-5 text-pink-400" />
                <div>
                <p className="text-xs text-pink-400 font-semibold">联系电话</p>
                <a href={`tel:${data.phone}`} className="text-gray-700 font-medium hover:text-pink-600 underline decoration-pink-200 underline-offset-2">
                    {data.phone}
                </a>
                </div>
            </div>
        </div>

        <div className="pt-4 text-center">
            <p className="text-xs text-pink-300 italic">May the flowers bloom for you.</p>
        </div>
      </div>
    </div>
  );
};

export default InvitationCard;