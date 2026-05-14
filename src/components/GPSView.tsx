import { motion } from 'motion/react';
import { Bus, MapPin, Navigation, Info, ChevronRight, Clock } from 'lucide-react';

interface GPSViewProps {
  onSelectStop: () => void;
  timeRemaining: number;
}

export default function GPSView({ onSelectStop, timeRemaining }: GPSViewProps) {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-100 relative overflow-hidden">
      {/* Mock Map Background */}
      <div className="absolute inset-0 z-0">
        <svg width="100%" height="100%" viewBox="0 0 400 800" className="opacity-10">
          {/* Roads */}
          <path d="M 0 400 L 400 400" stroke="#CBD5E1" strokeWidth="20" fill="none" />
          <path d="M 0 100 L 400 300" stroke="#E2E8F0" strokeWidth="15" fill="none" />
          <path d="M 0 600 L 400 500" stroke="#E2E8F0" strokeWidth="15" fill="none" />
          
          {/* Minor Streets */}
          <path d="M 100 0 L 100 800" stroke="#F1F5F9" strokeWidth="8" fill="none" />
          <path d="M 300 0 L 300 800" stroke="#F1F5F9" strokeWidth="8" fill="none" />
          
          {/* Blocks - Distributed building clusters */}
          {/* Top Left Quadrant */}
          <rect x="10" y="10" width="40" height="30" rx="2" fill="#E2E8F0" />
          <rect x="60" y="15" width="25" height="20" rx="1" fill="#F1F5F9" />
          <rect x="120" y="10" width="50" height="40" rx="3" fill="#F8FAFC" />
          
          {/* Middle Left Quadrant */}
          <rect x="15" y="130" width="30" height="60" rx="2" fill="#E2E8F0" />
          <rect x="55" y="140" width="35" height="45" rx="2" fill="#F1F5F9" />
          <rect x="105" y="125" width="60" height="80" rx="4" fill="#F8FAFC" />
          <rect x="20" y="210" width="70" height="40" rx="2" fill="#F1F5F9" />
          <rect x="110" y="220" width="40" height="30" rx="1" fill="#E2E8F0" />

          {/* Bottom Left Quadrant */}
          <rect x="10" y="420" width="80" height="60" rx="4" fill="#F8FAFC" />
          <rect x="100" y="430" width="60" height="40" rx="3" fill="#F1F5F9" />
          <rect x="25" y="500" width="45" height="45" rx="2" fill="#E2E8F0" />
          <rect x="85" y="520" width="70" height="60" rx="3" fill="#F8FAFC" />
          <rect x="20" y="650" width="120" height="80" rx="5" fill="#F1F5F9" />

          {/* Top Right Quadrant */}
          <rect x="230" y="10" width="60" height="40" rx="3" fill="#F8FAFC" />
          <rect x="310" y="15" width="70" height="50" rx="4" fill="#E2E8F0" />
          <rect x="240" y="70" width="40" height="20" rx="1" fill="#F1F5F9" />
          <rect x="290" y="80" width="90" height="60" rx="4" fill="#F8FAFC" />

          {/* Middle Right Quadrant */}
          <rect x="220" y="160" width="40" height="40" rx="2" fill="#E2E8F0" />
          <rect x="275" y="170" width="50" height="90" rx="3" fill="#F1F5F9" />
          <rect x="340" y="180" width="45" height="45" rx="2" fill="#F8FAFC" />
          <rect x="225" y="230" width="35" height="60" rx="2" fill="#F1F5F9" />
          <rect x="220" y="310" width="160" height="70" rx="6" fill="#F8FAFC" />

          {/* Bottom Right Quadrant */}
          <rect x="240" y="420" width="50" height="50" rx="3" fill="#E2E8F0" />
          <rect x="310" y="430" width="70" height="100" rx="4" fill="#F1F5F9" />
          <rect x="230" y="500" width="60" height="40" rx="2" fill="#F8FAFC" />
          <rect x="220" y="560" width="160" height="90" rx="6" fill="#F1F5F9" />
          <rect x="250" y="680" width="110" height="70" rx="4" fill="#E2E8F0" />
        </svg>
      </div>

      {/* Map Content Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Bus Track */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-futa-orange/80 translate-x-[-1px]"></div>
        
        {/* Bus Marker */}
        <motion.div 
          className="absolute left-1/2 pointer-events-auto"
          initial={{ top: '70%' }}
          animate={{ top: '40%' }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ translateX: '-50%', translateY: '-50%' }}
        >
          <div className="relative">
            <div className="bg-futa-orange p-2 rounded-full shadow-lg border-2 border-white">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
              <div className="whitespace-nowrap bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold border border-futa-orange/20 shadow-sm uppercase tracking-wider text-futa-orange">
                Chuyến: BKS 51B-123.45
              </div>
            </div>
            {/* Direction indicator */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-futa-orange rotate-180" />
          </div>
        </motion.div>

        {/* Smart Stop Marker */}
        <div 
          className="absolute left-1/2 top-[22%] pointer-events-auto cursor-pointer group"
          onClick={onSelectStop}
          style={{ translateX: '-50%', translateY: '-50%' }}
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <div className="bg-futa-red p-2.5 rounded-full shadow-xl border-2 border-white group-hover:bg-red-600 transition-colors">
                <MapPin className="w-7 h-7 text-white fill-white/20" />
              </div>
              {/* Pulse effect */}
              <div className="absolute inset-0 bg-futa-red rounded-full animate-ping opacity-25" />
            </div>
            <div className="mt-1 bg-white px-2 py-0.5 rounded-full shadow-md border border-futa-red/20 group-hover:border-futa-red transition-colors">
              <span className="text-[12px] font-bold text-futa-red whitespace-nowrap uppercase tracking-tight">Trạm Dừng Bảo Lộc</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Top Overlay UI */}
      <div className="relative z-10 p-4">
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-futa-orange/10 rounded-full flex items-center justify-center">
                <Navigation className="w-5 h-5 text-futa-orange" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 leading-tight">Đang di chuyển</h3>
                <p className="text-[10px] text-gray-500 font-medium">TP.HCM → Đà Lạt</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl font-black text-futa-orange">35<span className="text-xs font-bold ml-1 uppercase">phút</span></div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">đến trạm tiếp theo</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sheets Overlay */}
      <div className="mt-auto relative z-10 p-4 pb-6">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-[1.5rem] shadow-2xl p-3.5 border border-gray-100 overflow-hidden"
        >
          <div className="w-8 h-1 bg-gray-200 rounded-full mx-auto mb-3" />
          
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=200&h=200&fit=crop" 
                alt="Rest Stop" 
                className="w-14 h-14 rounded-lg object-cover border border-gray-100"
              />
              <div className="absolute -bottom-1 -right-1 bg-futa-orange p-1 rounded-full border-2 border-white">
                <MapPin className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-gray-900 text-xs">Trạm Dừng Bảo Lộc</h4>
                <div className="bg-futa-green/10 px-1.5 py-0.5 rounded">
                  <span className="text-[10px] font-bold text-futa-green uppercase">Đang mở</span>
                </div>
              </div>
              <p className="text-[10px] font-medium text-gray-400 mt-0.5">Dự kiến ghé lúc 14:30 (35 phút nữa)</p>
            </div>
          </div>

          <button 
            onClick={onSelectStop}
            className="w-full futa-gradient text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-futa-orange/20 active:scale-[0.98] transition-transform text-sm"
          >
            <span>Đặt món trước</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
