import { MapPin, Bus, Clock, ChevronRight, ChevronLeft } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HomeViewProps {
  onStart: () => void;
  onBack: () => void;
  timeRemaining: number;
}

export default function HomeView({ onStart, onBack, timeRemaining }: HomeViewProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 flex flex-col p-6 overflow-y-auto">
      <div className="flex items-center justify-start mb-2">
        <button 
          onClick={onBack}
          className="flex items-center gap-1 p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-futa-orange transition-colors" />
          <span className="text-sm font-bold text-gray-400 group-hover:text-futa-orange transition-colors">Quay lại Bản đồ</span>
        </button>
      </div>

      <div className="flex flex-col mb-8 items-center text-center">
        <div className="w-24 h-24 mb-4 rounded-[2rem] bg-white shadow-2xl flex items-center justify-center p-4 border border-futa-orange/10 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400" alt="FUTA" className="w-full h-full object-cover rounded-2xl scale-125" />
        </div>
        <h1 className="text-4xl font-black text-futa-orange tracking-tighter">FUTA Smart Stop</h1>
        <p className="text-gray-400 text-xs mt-2 font-bold uppercase tracking-widest">Bữa ăn trọn vẹn trên mọi nẻo đường</p>
      </div>

      <div className="bg-white rounded-[3rem] shadow-[0_30px_70px_rgba(255,98,0,0.12)] p-8 border border-orange-50 flex-1 relative overflow-hidden flex flex-col">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-futa-orange/5 rounded-full -mr-20 -mt-20 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-futa-orange/5 rounded-full -ml-16 -mb-16 blur-xl" />
        
        <div className="relative z-10 flex-1 flex flex-col">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-futa-orange/10 rounded-2xl">
              <MapPin className="w-7 h-7 text-futa-orange" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-0.5">Trạm dừng chân</p>
              <h2 className="text-xl font-bold text-gray-800">FUTA Rest Stop Bảo Lộc</h2>
            </div>
          </div>

          <div className="space-y-5 mb-8">
            <div className="bg-gray-50/80 p-5 rounded-[2rem] border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl shadow-sm">
                  <Bus className="w-6 h-6 text-futa-orange" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Xe đến sau</p>
                  <p className="text-2xl font-black text-gray-800 font-mono tracking-tighter">
                    {formatTime(timeRemaining)}
                  </p>
                </div>
              </div>
              <div className="px-3 py-1 bg-futa-orange/10 rounded-full">
                <span className="text-[10px] font-bold text-futa-orange uppercase">Live</span>
              </div>
            </div>

            <div className="bg-gray-50/80 p-5 rounded-[2rem] border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-white rounded-2xl shadow-sm">
                <Clock className="w-6 h-6 text-futa-green" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Thời gian nghỉ</p>
                <p className="text-xl font-bold text-gray-800">20 Phút</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50/50 border border-orange-100 rounded-3xl p-5 mb-8 flex gap-3 items-start">
             <div className="mt-1">✨</div>
             <p className="text-sm text-futa-orange font-medium leading-relaxed">
               Dịch vụ đặt món trước giúp bạn thưởng thức bữa ăn nóng hổi ngay khi xe vừa tới trạm mà không cần chờ đợi.
             </p>
          </div>

          <div className="mt-auto">
            <button
              onClick={onStart}
              className="w-full futa-gradient h-16 rounded-[1.5rem] text-white font-bold text-lg shadow-[0_10px_30px_rgba(255,98,0,0.3)] flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              Đặt món trước ngay
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-center text-gray-400 text-[10px] font-bold uppercase tracking-widest opacity-60">
          Chương trình thí điểm FUTA Group
        </p>
      </div>
    </div>
  );
}
