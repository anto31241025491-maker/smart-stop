import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, OrderStatus } from '../types';
import { CheckCircle2, Clock, MapPin, ChevronLeft, UtensilsCrossed, PackageCheck, Gift } from 'lucide-react';

interface TrackingViewProps {
  order: Order;
  timeRemaining: number;
  onDone: () => void;
}

export default function TrackingView({ order, timeRemaining, onDone }: TrackingViewProps) {
  const [status, setStatus] = useState<OrderStatus>('waiting');

  useEffect(() => {
    const checkStatus = () => {
      const minutesLeft = timeRemaining / 60;
      if (minutesLeft > 32) return 'waiting';
      if (minutesLeft > 28) return 'preparing';
      return 'ready';
    };

    setStatus(checkStatus());
    
    const demoProgress = setTimeout(() => {
       if (status === 'waiting') setStatus('preparing');
       else if (status === 'preparing') setStatus('ready');
    }, 10000);

    return () => clearTimeout(demoProgress);
  }, [timeRemaining, status]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusInfo = (s: OrderStatus) => {
    switch (s) {
      case 'waiting': 
        return { 
          text: 'Chờ xe đến trạm', 
          subtitle: 'Bếp sẽ chuẩn bị khi xe gần đến trạm (khoảng 30p)',
          color: 'text-amber-500', 
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-100',
          icon: <Clock className="w-12 h-12 text-amber-500 animate-pulse" /> 
        };
      case 'preparing': 
        return { 
          text: 'Đang nấu nướng', 
          subtitle: 'Bếp đang làm món ăn của bạn nóng hổi',
          color: 'text-futa-orange', 
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-100',
          icon: <UtensilsCrossed className="w-12 h-12 text-futa-orange animate-bounce" /> 
        };
      case 'ready': 
        return { 
          text: 'Sẵn sàng nhận món', 
          subtitle: 'Món ăn đã nóng hổi tại quầy Pick-up 01',
          color: 'text-futa-green', 
          bgColor: 'bg-green-50',
          borderColor: 'border-green-100',
          icon: <PackageCheck className="w-12 h-12 text-futa-green" /> 
        };
      default: 
        return { 
          text: 'Hoàn tất', 
          subtitle: 'Chúc bạn ngon miệng!',
          color: 'text-gray-800', 
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-100',
          icon: <CheckCircle2 className="w-12 h-12 text-gray-800" /> 
        };
    }
  };

  const statusInfo = getStatusInfo(status);

  return (
    <div className="flex-1 flex flex-col bg-gray-50 pb-10">
      {/* Header */}
      <div className="futa-gradient pt-12 pb-24 rounded-b-[3.5rem] px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16 blur-2xl" />
        
        <div className="relative z-10">
          <button onClick={onDone} className="mb-4 text-white p-2 -ml-2 bg-white/10 rounded-full active:scale-90 transition-transform">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-black text-white mb-1">Theo dõi đơn hàng</h1>
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest">
                ID: <span className="text-white">{order.id}</span>
              </p>
            </div>
            <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
               <span className="text-[10px] font-bold text-white uppercase tracking-wider">Live tracking</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-16 relative z-20 space-y-6">
        {/* Live Status Card */}
        <div className={`rounded-[2.5rem] p-8 shadow-xl shadow-gray-200/50 flex flex-col items-center border ${statusInfo.borderColor} ${statusInfo.bgColor} transition-colors duration-500`}>
          <div className="mb-6 p-4 bg-white rounded-3xl shadow-sm">
            {statusInfo.icon}
          </div>
          <h2 className={`text-2xl font-black mb-2 ${statusInfo.color}`}>{statusInfo.text}</h2>
          <p className="text-gray-500 text-sm font-medium mb-8 text-center">{statusInfo.subtitle}</p>
          <div className="w-full h-3 bg-white/50 rounded-full overflow-hidden mb-5 relative border border-gray-100">
             <motion.div 
               initial={{ width: '10%' }}
               animate={{ 
                 width: status === 'waiting' ? '33%' : status === 'preparing' ? '66%' : '100%',
                 backgroundColor: status === 'waiting' ? '#f59e0b' : status === 'preparing' ? '#FF6200' : '#00A651'
               }}
               className="absolute top-0 left-0 h-full transition-colors duration-500"
             />
          </div>

          <div className="flex justify-between w-full text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] px-1">
            <span className={status === 'waiting' ? 'text-amber-600' : ''}>Sắp đến</span>
            <span className={status === 'preparing' ? 'text-futa-orange' : ''}>Chế biến</span>
            <span className={status === 'ready' ? 'text-futa-green' : ''}>Sẵn sàng</span>
          </div>
        </div>

        {/* ETA Timer */}
        <div className="flex gap-4">
          <div className="flex-1 bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Xe đến sau</p>
            <p className="text-2xl font-black text-gray-800 font-mono tracking-tighter">{formatTime(timeRemaining)}</p>
          </div>
          <div className="flex-1 bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Điểm dừng</p>
            <p className="text-sm font-black text-gray-800">FUTA Bảo Lộc</p>
          </div>
        </div>

        {/* QR Code Card */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 flex flex-col items-center gap-6">
          <div className="text-center">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Mã nhận món QR</p>
            <p className="text-lg font-black text-gray-800">Quét tại quầy để nhận</p>
          </div>
          <div className="p-8 bg-white border-8 border-gray-50 rounded-[3rem] shadow-inner relative flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-dashed border-futa-orange/20 rounded-[3rem] scale-95" />
            <QRCodeSVG value={order.id} size={240} fgColor="#FF6200" bgColor="#FFFFFF" level="H" />
          </div>
          
          <div className="bg-futa-orange/5 rounded-2xl p-5 flex items-start gap-4 border border-futa-orange/10 w-full">
            <div className="p-3 bg-white rounded-2xl shadow-sm mt-0.5">
              <MapPin className="w-5 h-5 text-futa-orange" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-800 tracking-tight">Quầy FUTA Pick-up 01</p>
              <p className="text-xs text-gray-500 leading-relaxed font-medium mt-1">Xuất trình mã này tại quầy dành riêng cho khách đặt trước.</p>
            </div>
          </div>

          <AnimatePresence>
            {status === 'ready' && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={onDone}
                className="w-full futa-gradient py-5 rounded-[2rem] text-white font-black text-lg shadow-[0_15px_40px_rgba(255,98,0,0.3)] active:scale-95 transition-all"
              >
                Đã nhận món
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 flex flex-col gap-4">
           <h3 className="font-bold text-gray-800 flex items-center gap-2">
             <Gift className="w-4 h-4 text-futa-orange" />
             Quà tặng kèm
           </h3>
           <div className="p-4 bg-futa-orange/5 rounded-2xl border border-futa-orange/10">
              <p className="text-xs text-gray-600 font-medium italic">
                "Cảm ơn khách hàng thân thiết đã tin tưởng sử dụng dịch vụ. FUTA tặng bạn 01 chai nước suối miễn phí tại quầy."
              </p>
           </div>
        </div>

        <button 
          onClick={onDone}
          className="w-full py-6 text-gray-400 font-bold text-sm tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity"
        >
          Trở về màn hình chính
        </button>
      </div>
    </div>
  );
}
