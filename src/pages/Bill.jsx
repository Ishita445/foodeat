import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { FaTrash, FaPlus, FaMinus, FaReceipt, FaCreditCard } from "react-icons/fa";
import { Link } from "react-router-dom";

const Bill = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, tax, serviceCharge, total } = useCart();

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container mx-auto py-32 text-center"
      >
        <div className="bg-white/40 backdrop-blur-xl border border-white/20 p-16 rounded-[3rem] shadow-2xl max-w-2xl mx-auto">
          <FaReceipt className="text-8xl text-red-100 mx-auto mb-8" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Your tray is empty</h2>
          <p className="text-gray-500 mb-10">Looks like you haven't added anything to your order yet.</p>
          <Link to="/menu" className="bg-red-500 text-white px-10 py-5 rounded-3xl font-bold text-lg hover:bg-red-600 transition-all shadow-xl shadow-red-200 active:scale-95 inline-block">
            Browse Menu
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="container mx-auto py-12 px-4"
    >
      <div className="flex items-center gap-4 mb-12">
        <div className="bg-red-500 p-4 rounded-3xl text-white shadow-lg">
          <FaReceipt className="text-3xl" />
        </div>
        <h1 className="text-4xl font-black text-gray-800 tracking-tight">Order Summary</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 flex flex-col sm:flex-row items-center gap-8 shadow-sm transition-all hover:bg-white/60"
              >
                <div className="w-40 h-40 flex-shrink-0 overflow-hidden rounded-[2rem] shadow-lg">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-1">{item.desc}</p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-10 h-10 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-600 hover:bg-red-50 transition-colors shadow-sm"
                    >
                      <FaMinus />
                    </button>
                    <span className="text-xl font-black text-gray-800 w-8 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-10 h-10 rounded-2xl bg-gray-900 text-white flex items-center justify-center hover:bg-red-500 transition-colors shadow-sm"
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-center sm:items-end gap-3 px-4">
                  <span className="text-2xl font-black text-gray-900 font-mono">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors p-3 rounded-2xl hover:bg-red-50"
                  >
                    <FaTrash />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bill Details */}
        <div className="lg:col-span-4">
          <div className="bg-gray-900 text-white rounded-[3rem] p-10 shadow-2xl sticky top-8">
            <h2 className="text-2xl font-bold mb-10 pb-6 border-b border-white/10">Order Total</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex justify-between items-center text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-mono text-lg">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>Tax (18%)</span>
                <span className="text-white font-mono text-lg">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>Service Charge</span>
                <span className="text-white font-mono text-lg">${serviceCharge.toFixed(2)}</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-xl font-bold">Total Payable</span>
                <span className="text-3xl font-black text-red-500 font-mono">${total.toFixed(2)}</span>
              </div>
            </div>

            <Link 
              to="/payment"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-4 transition-all shadow-xl shadow-red-900/40 active:scale-[0.98] duration-200"
            >
              Checkout <FaCreditCard />
            </Link>
            
            <p className="text-center text-gray-500 text-xs mt-8 uppercase tracking-[0.2em] font-semibold">
              Secure Checkout Powering FOOD EAT
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Bill;
