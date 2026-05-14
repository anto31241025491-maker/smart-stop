import { ChevronLeft, MapPin, Wallet, CreditCard, Apple, Check, ReceiptText, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { useState } from 'react';
import { motion } from 'motion/react';

interface CheckoutViewProps {
  cart: CartItem[];
  onBack: () => void;
  onConfirm: () => void;
}

const PAYMENT_METHODS = [
  { id: 'futa_pay', name: 'Ví FUTA Pay', subtitle: 'Ưu đãi hoàn tiền 2%', icon: <Wallet className="w-5 h-5" />, color: 'bg-futa-orange' },
  { id: 'momo', name: 'Ví MoMo', subtitle: 'Thanh toán một chạm', icon: <img src="https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png" className="w-5 h-5 object-contain" />, color: 'bg-pink-500' },
  { id: 'vnpay', name: 'VNPay QR', subtitle: 'Quét mã nhanh chóng', icon: <CreditCard className="w-5 h-5" />, color: 'bg-blue-600' },
];

export default function CheckoutView({ cart, onBack, onConfirm }: CheckoutViewProps) {
  const [paymentMethod, setPaymentMethod] = useState('futa_pay');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  return (
    <div className="flex-1 flex flex-col bg-gray-50 min-h-full pb-32">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
        <button onClick={onBack} className="p-2 -ml-2 bg-gray-50 rounded-full active:scale-90 transition-transform">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h2 className="text-xl font-black text-gray-800">Xác nhận thanh toán</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Pickup Location */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-futa-orange/5 rounded-full -mr-12 -mt-12" />
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 bg-futa-orange/10 rounded-2xl">
              <MapPin className="w-6 h-6 text-futa-orange" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Điểm nhận món</p>
              <h3 className="text-lg font-black text-gray-800">Quầy FUTA Pick-up 01</h3>
              <p className="text-xs text-gray-500 mt-1 font-medium">Trạm dừng chân FUTA Bảo Lộc</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-xl border border-orange-100">
            <div className="w-1.5 h-1.5 bg-futa-orange rounded-full animate-pulse" />
            <p className="text-xs text-futa-orange font-bold uppercase tracking-tight">
              Xe sẽ đến trạm sau 32 phút
            </p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <ReceiptText className="w-5 h-5 text-gray-400" />
              <h3 className="font-black text-gray-800 text-lg">Giỏ hàng của bạn</h3>
            </div>
            <button onClick={onBack} className="text-xs font-bold text-futa-orange bg-orange-50 px-3 py-1.5 rounded-full hover:bg-orange-100">Thay đổi</button>
          </div>
          
          <div className="space-y-5">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-50">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-black text-gray-800 leading-tight">{item.name}</p>
                    <p className="text-xs text-gray-400 font-bold mt-1">Số lượng: <span className="text-gray-800">{item.quantity}</span></p>
                  </div>
                </div>
                <p className="text-sm font-black text-gray-800 tracking-tight">
                  {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                </p>
              </div>
            ))}
          </div>
          
          <div className="border-t border-dashed border-gray-100 mt-6 pt-6 space-y-3">
            <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
              <p>Tạm tính</p>
              <p className="text-gray-600">{subtotal.toLocaleString('vi-VN')}đ</p>
            </div>
            <div className="flex justify-between text-xs font-bold text-futa-green uppercase tracking-widest">
              <p>Phí chuẩn bị món</p>
              <p>Miễn phí</p>
            </div>
            <div className="flex justify-between items-end pt-3">
              <p className="text-sm font-black text-gray-800 uppercase tracking-widest opacity-40">Tổng cộng</p>
              <p className="text-2xl font-black text-futa-orange tracking-tighter">{total.toLocaleString('vi-VN')}đ</p>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="w-5 h-5 text-futa-green" />
            <h3 className="font-black text-gray-800 text-lg">Phương thức thanh toán</h3>
          </div>
          <div className="space-y-3">
            {PAYMENT_METHODS.map((method) => (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                  paymentMethod === method.id 
                    ? 'border-futa-orange bg-orange-50/30' 
                    : 'border-gray-100 bg-white hover:bg-gray-50'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm flex-shrink-0 ${method.color}`}>
                  {method.icon}
                </div>
                <div className="flex-1 text-left">
                   <p className="text-sm font-black text-gray-800">{method.name}</p>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{method.subtitle}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  paymentMethod === method.id ? 'bg-futa-orange border-futa-orange' : 'border-gray-200'
                }`}>
                  {paymentMethod === method.id && <Check className="w-4 h-4 text-white stroke-[4]" />}
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-2 py-4">
           <ShieldCheck className="w-4 h-4 text-gray-300" />
           <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
             Mọi thanh toán đều được mã hóa <br /> & bảo mật bởi FUTA Group
           </p>
        </div>
      </div>

      {/* Footer Button */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-white border-t border-gray-100 shadow-2xl z-50">
        <button
          onClick={onConfirm}
          className="w-full futa-gradient py-5 rounded-[1.5rem] text-white font-black text-lg shadow-[0_10px_30px_rgba(255,98,0,0.3)] active:scale-[0.98] transition-all"
        >
          Thanh toán & Đặt chỗ
        </button>
      </div>
    </div>
  );
}
