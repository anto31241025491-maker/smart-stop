import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, Star, Clock, Plus, Minus, ShoppingBag, Flame } from 'lucide-react';
import { Category, Product, CartItem } from '../types';
import { MENU_ITEMS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface MenuViewProps {
  cart: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (id: string) => void;
  onBack: () => void;
  onCheckout: () => void;
}

const CATEGORIES: Category[] = ['Best Seller', 'Món Nóng', 'Đồ Uống', 'Combo Nhanh', 'Món Chay'];

export default function MenuView({ cart, onAdd, onRemove, onBack, onCheckout }: MenuViewProps) {
  const [activeTab, setActiveTab] = useState<Category>('Best Seller');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => 
      item.categories.includes(activeTab) && 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getItemQuantity = (id: string) => {
    return cart.find(i => i.id === id)?.quantity || 0;
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-50 relative overflow-hidden">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center gap-4 shadow-sm z-20">
        <button onClick={onBack} className="p-2 -ml-2 bg-gray-50 rounded-full active:scale-90 transition-transform">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm món ngon FUTA..."
            className="w-full bg-gray-100 rounded-2xl py-3 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-futa-orange/20 transition-all border-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 overflow-x-auto no-scrollbar z-10 sticky top-0">
        <div className="flex px-4 gap-8 min-w-max">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`py-4 text-sm font-bold relative transition-colors ${
                activeTab === cat ? 'text-futa-orange' : 'text-gray-400'
              }`}
            >
              <div className="flex items-center gap-1.5">
                {cat === 'Best Seller' && <Flame className={`w-3.5 h-3.5 ${activeTab === cat ? 'text-futa-orange' : 'text-gray-400'}`} />}
                {cat}
              </div>
              {activeTab === cat && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-futa-orange rounded-t-full"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto p-4 pb-32">
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              filteredItems.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={getItemQuantity(product.id)}
                  onAdd={() => onAdd({ ...product, quantity: 1 })}
                  onRemove={() => onRemove(product.id)}
                />
              ))
            ) : (
              <div className="py-20 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                   <Search className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-gray-400 font-bold mb-1">Không tìm thấy món này</p>
                <p className="text-gray-300 text-xs">Thử tìm kiếm với danh mục khác nhé</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Cart Bar */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 max-w-md mx-auto z-50"
          >
            <button
              onClick={onCheckout}
              className="w-full futa-gradient h-16 rounded-[2rem] shadow-[0_15px_40px_rgba(255,98,0,0.4)] flex items-center px-8 text-white relative overflow-hidden group active:scale-95 transition-all"
            >
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-4 flex-1 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md border border-white/30">
                  <ShoppingBag className="w-5 h-5 text-white" />
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white text-futa-orange text-[11px] font-black rounded-full flex items-center justify-center shadow-md">
                    {cartCount}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-white/70 font-black uppercase tracking-wider">Xem giỏ hàng</p>
                  <p className="text-lg font-black tracking-tight">
                    {cartTotal.toLocaleString('vi-VN')}đ
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 relative z-10 bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-md border border-white/10">
                <p className="text-xs font-black uppercase tracking-widest">Tiếp</p>
                <ChevronLeft className="w-4 h-4 rotate-180" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

function ProductCard({ product, quantity, onAdd, onRemove }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
    >
      <div className="h-48 w-full relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
        <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-2xl flex items-center gap-1.5 shadow-sm">
           <Star className="w-3 h-3 fill-futa-orange text-futa-orange" />
           <span className="text-xs font-black text-gray-800">{product.rating}</span>
        </div>
        <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/20 backdrop-blur-md rounded-2xl flex items-center gap-1.5 text-white shadow-sm border border-white/20">
           <Clock className="w-3 h-3" />
           <span className="text-xs font-bold">{product.prepTime}</span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-black text-gray-800 text-xl leading-tight">{product.name}</h3>
          <p className="text-futa-orange font-black text-xl tracking-tight">
            {product.price.toLocaleString('vi-VN')}đ
          </p>
        </div>
        
        <p className="text-sm text-gray-400 font-medium mb-6 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
              product.status === 'available' ? 'bg-green-50 text-futa-green' : 'bg-gray-100 text-gray-400'
            }`}>
              {product.status === 'available' ? 'Có sẵn' : 'Hết hàng'}
            </span>
          </div>
          
          <div className="flex items-center">
            {quantity > 0 ? (
              <div className="flex items-center bg-gray-50 rounded-2xl p-1.5 gap-5 border border-gray-100">
                <button
                  onClick={(e) => { e.stopPropagation(); onRemove(); }}
                  className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-gray-500 shadow-sm active:scale-90 transition-transform border border-gray-100"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-base font-black w-4 text-center text-gray-800 font-mono">{quantity}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); onAdd(); }}
                  className="w-10 h-10 rounded-2xl bg-futa-orange text-white flex items-center justify-center shadow-lg shadow-futa-orange/20 active:scale-90 transition-transform"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                disabled={product.status === 'out_of_stock'}
                onClick={(e) => { e.stopPropagation(); onAdd(); }}
                className={`flex items-center gap-2 h-12 px-6 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                  product.status === 'available' 
                  ? 'bg-futa-orange text-white shadow-lg shadow-futa-orange/20 hover:shadow-futa-orange/40 active:scale-95' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Thêm vào giỏ
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
