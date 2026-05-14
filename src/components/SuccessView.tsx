import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star } from 'lucide-react';

interface SuccessViewProps {
  onNext: () => void;
}

export default function SuccessView({ onNext }: SuccessViewProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-white p-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 12, stiffness: 200 }}
        className="w-32 h-32 bg-futa-green/10 rounded-full flex items-center justify-center mb-8"
      >
        <CheckCircle2 className="w-16 h-16 text-futa-green" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-black text-gray-800 text-center mb-4"
      >
        Hoàn tất nhận món!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-gray-500 text-center mb-12 leading-relaxed"
      >
        Chúc bạn ngon miệng! Cảm ơn bạn đã sử dụng dịch vụ <span className="text-futa-orange font-bold">FUTA Smart Stop</span>.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        onClick={onNext}
        className="w-full futa-gradient py-5 rounded-[2rem] text-white font-black text-lg shadow-[0_15px_40px_rgba(255,98,0,0.3)] active:scale-95 transition-all flex items-center justify-center gap-2"
      >
        Đánh giá dịch vụ
        <Star className="w-5 h-5 fill-white" />
      </motion.button>
    </div>
  );
}
