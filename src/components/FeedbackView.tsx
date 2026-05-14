import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, X, CheckCircle2 } from 'lucide-react';

interface FeedbackViewProps {
  onBack: () => void;
  onSubmit: () => void;
}

const TAGS = ['Ngon', 'Nhận nhanh', 'Giá tốt', 'Phục vụ tốt', 'Món nóng', 'Món nguội', 'Chờ lâu'];

export default function FeedbackView({ onBack, onSubmit }: FeedbackViewProps) {
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      onSubmit();
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
      <div className="p-6">
        <button onClick={onBack} className="p-2 -ml-2 bg-gray-50 rounded-full active:scale-90 transition-transform">
          <X className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col px-8"
          >
            <h2 className="text-2xl font-black text-gray-800 mb-8 mt-4 leading-tight">
              Bạn nghĩ sao về <br />đơn hàng này?
            </h2>

            {/* Stars */}
            <div className="flex justify-center gap-2 mb-10">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onClick={() => setRating(s)}
                  className="transition-transform active:scale-90"
                >
                  <Star 
                    className={`w-10 h-10 ${s <= rating ? 'fill-futa-orange text-futa-orange' : 'text-gray-200'}`} 
                  />
                </button>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                    selectedTags.includes(tag)
                      ? 'bg-futa-orange border-futa-orange text-white shadow-md'
                      : 'border-gray-200 text-gray-400 bg-white'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <textarea
              placeholder="Chia sẻ ý kiến của bạn... (không bắt buộc)"
              className="w-full bg-gray-50 rounded-2xl p-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-futa-orange/20 border-none transition-all resize-none min-h-[120px]"
            />

            <div className="mt-auto py-8">
              <button
                onClick={handleSubmit}
                disabled={rating === 0}
                className={`w-full py-5 rounded-[2rem] font-black text-lg shadow-lg active:scale-95 transition-all ${
                  rating > 0 
                  ? 'futa-gradient text-white shadow-[0_15px_40px_rgba(255,98,0,0.3)]' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                }`}
              >
                Gửi đánh giá
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center px-8"
          >
            <div className="w-20 h-20 bg-futa-green/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-futa-green" />
            </div>
            <h3 className="text-xl font-black text-gray-800 text-center mb-2">Cảm ơn phản hồi của bạn!</h3>
            <p className="text-gray-400 text-center text-sm font-medium">Ý kiến của bạn giúp FUTA cải thiện <br />dịch vụ tốt hơn mỗi ngày.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
