/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import GPSView from './components/GPSView';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import CheckoutView from './components/CheckoutView';
import TrackingView from './components/TrackingView';
import SuccessView from './components/SuccessView';
import FeedbackView from './components/FeedbackView';
import { CartItem, Order, Screen } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('gps');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [order, setOrder] = useState<Order | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(35 * 60); // 35 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) =>
      prev.reduce((acc, item) => {
        if (item.id === id) {
          if (item.quantity > 1) {
            acc.push({ ...item, quantity: item.quantity - 1 });
          }
        } else {
          acc.push(item);
        }
        return acc;
      }, [] as CartItem[])
    );
  };

  const handleCheckout = () => {
    const newOrder: Order = {
      id: 'FUTA-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'waiting',
      createdAt: new Date().toISOString(),
      eta: Math.floor(timeRemaining / 60),
    };
    setOrder(newOrder);
    setCart([]);
    setCurrentScreen('tracking');
  };

  return (
    <div className="mobile-container overflow-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'gps' && (
          <motion.div
            key="gps"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <GPSView 
              onSelectStop={() => setCurrentScreen('home')} 
              timeRemaining={timeRemaining}
            />
          </motion.div>
        )}

        {currentScreen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 flex flex-col"
          >
            <HomeView 
              onStart={() => setCurrentScreen('menu')} 
              onBack={() => setCurrentScreen('gps')}
              timeRemaining={timeRemaining}
            />
          </motion.div>
        )}

        {currentScreen === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-4 overflow-hidden"
          >
            <MenuView
              cart={cart}
              onAdd={addToCart}
              onRemove={removeFromCart}
              onBack={() => setCurrentScreen('home')}
              onCheckout={() => setCurrentScreen('checkout')}
            />
          </motion.div>
        )}

        {currentScreen === 'checkout' && (
          <motion.div
            key="checkout"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex-1 flex flex-col overflow-auto"
          >
            <CheckoutView
              cart={cart}
              onBack={() => setCurrentScreen('menu')}
              onConfirm={handleCheckout}
            />
          </motion.div>
        )}

        {currentScreen === 'tracking' && order && (
          <motion.div
            key="tracking"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col overflow-auto"
          >
            <TrackingView 
              order={order} 
              timeRemaining={timeRemaining}
              onDone={() => setCurrentScreen('success')} 
            />
          </motion.div>
        )}

        {currentScreen === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex-1 flex flex-col"
          >
            <SuccessView onNext={() => setCurrentScreen('feedback')} />
          </motion.div>
        )}

        {currentScreen === 'feedback' && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="flex-1 flex flex-col"
          >
            <FeedbackView 
              onBack={() => setCurrentScreen('home')} 
              onSubmit={() => {
                setOrder(null);
                setCurrentScreen('home');
              }} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

