import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { FaCreditCard, FaLock, FaApplePay, FaGooglePay, FaCheckCircle, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";

const Payment = () => {
  const { cart, orderType, subtotal, tax, serviceCharge, total, clearCart } = useCart();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderTrackingId, setOrderTrackingId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [cardName, setCardName] = useState(user ? user.name : "");
  const navigate = useNavigate();

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
       // Save to the database!
       const res = await axios.post(`${API_BASE_URL}/api/order`, {
          customerName: cardName,
          userId: user ? user.id : null,
          items: cart,
          orderType,
          subtotal,
          tax,
          serviceCharge,
          totalAmount: total,
          paymentMethod
       });
       
       setOrderTrackingId(res.data.orderId);
       setIsSuccess(true);
       clearCart();
    } catch (err) {
       alert("Failed to process order: " + (err.response?.data?.error || err.message));
    } finally {
       setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="container mx-auto py-32 flex flex-col items-center"
      >
        <div className="bg-white/40 backdrop-blur-3xl border border-white/20 p-20 rounded-[4rem] text-center shadow-2xl max-w-xl mx-auto flex flex-col items-center">
          <div className="bg-green-500 w-24 h-24 rounded-full flex items-center justify-center text-white text-5xl mb-8 shadow-xl shadow-green-200 animate-bounce">
            <FaCheckCircle />
          </div>
          <h2 className="text-4xl font-black text-gray-800 mb-4 tracking-tight">Payment Successful!</h2>
          <p className="text-gray-500 mb-4 text-lg">Your order is being prepared with love and will be with you shortly.</p>
          <p className="text-gray-400 font-mono bg-white px-4 py-2 border border-gray-100 rounded-lg mb-10 shadow-inner">
             Tracking ID: {orderTrackingId || `#${Math.floor(Math.random() * 100000)}`}
          </p>
          <button 
            onClick={() => navigate("/")}
            className="bg-gray-900 text-white px-12 py-5 rounded-3xl font-bold text-xl hover:bg-gray-800 transition-all shadow-xl active:scale-95 duration-200"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto py-12 px-4 max-w-5xl"
    >
      <div className="flex flex-col md:flex-row gap-12">
        {/* Left: Payment Form */}
        <div className="flex-1">
          <div className="mb-10">
            <h1 className="text-4xl font-black text-gray-800 tracking-tight mb-2">Checkout</h1>
            <p className="text-gray-500 font-medium">Select your preferred payment method</p>
          </div>

          <div className="flex gap-4 lg:gap-6 mb-10 overflow-x-auto pb-4">
            <button 
              onClick={() => setPaymentMethod("Credit Card")}
              className={`flex-1 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 transition-all shadow-sm ${
                paymentMethod === "Credit Card" ? "bg-white border-2 border-red-500 text-red-500 shadow-lg shadow-red-50" : "bg-white/20 backdrop-blur-md hover:bg-white text-gray-600 border border-white/10"
              }`}
            >
              <FaCreditCard className="text-3xl" />
              <span className="font-bold text-sm">Credit Card</span>
            </button>
            <button 
              onClick={() => setPaymentMethod("Apple Pay")}
              className={`flex-1 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 transition-all shadow-sm ${
                paymentMethod === "Apple Pay" ? "bg-white border-2 border-gray-800 text-gray-900 shadow-lg" : "bg-white/20 backdrop-blur-md hover:bg-white text-gray-600 border border-white/10"
              }`}
            >
              <FaApplePay className="text-4xl" />
              <span className="font-bold text-sm">Apple Pay</span>
            </button>
            <button 
              onClick={() => setPaymentMethod("Google Pay")}
              className={`flex-1 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 transition-all shadow-sm ${
                paymentMethod === "Google Pay" ? "bg-white border-2 border-gray-800 text-gray-900 shadow-lg" : "bg-white/20 backdrop-blur-md hover:bg-white text-gray-600 border border-white/10"
              }`}
            >
              <FaGooglePay className="text-4xl" />
              <span className="font-bold text-sm">Google Pay</span>
            </button>
          </div>

          <form onSubmit={handlePayment} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-800 uppercase tracking-widest px-1">Cardholder Name</label>
              <input 
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                type="text"
                autoComplete="cc-name"
                placeholder="Jane Doe" 
                required
                className="w-full bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-5 outline-none focus:border-red-500 transition-all text-gray-800 font-medium shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-800 uppercase tracking-widest px-1">Card Number</label>
              <div className="relative">
                <input 
                  type="text"
                  autoComplete="cc-number"
                  placeholder="0000 0000 0000 0000" 
                  required
                  className="w-full bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-5 pr-14 outline-none focus:border-red-500 transition-all text-gray-800 font-medium shadow-sm"
                />
                <FaCreditCard className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-800 uppercase tracking-widest px-1">Expiry Date</label>
                <input 
                  type="text"
                  autoComplete="cc-exp"
                  placeholder="MM/YY" 
                  required
                  className="w-full bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-5 outline-none focus:border-red-500 transition-all text-gray-800 font-medium shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-800 uppercase tracking-widest px-1">CVV</label>
                <div className="relative">
                  <input 
                    type="password"
                    autoComplete="cc-csc"
                    placeholder="***" 
                    required
                    maxLength="3"
                    className="w-full bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-5 outline-none focus:border-red-500 transition-all text-gray-800 font-medium shadow-sm"
                  />
                  <FaLock className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 text-md" />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isProcessing || cart.length === 0}
              className={`w-full py-6 rounded-[2.5rem] font-black text-xl flex items-center justify-center gap-4 transition-all shadow-xl active:scale-[0.98] duration-300 mt-10 ${
                isProcessing || cart.length === 0 ? "bg-gray-400 cursor-not-allowed text-white" : "bg-red-500 hover:bg-red-600 text-white shadow-red-200"
              }`}
            >
              {isProcessing ? (
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : (
                <>Pay ${total.toFixed(2)} <FaChevronRight className="text-sm" /></>
              )}
            </button>
          </form>
          
          <div className="mt-8 flex items-center justify-center gap-2 text-gray-400 font-medium text-sm">
            <FaLock />
            <span>Encrypted and Secure 256-bit Connection</span>
          </div>
        </div>

        {/* Right: Summary Card */}
        <div className="w-full md:w-80 flex-shrink-0">
          <div className="bg-gray-900 rounded-[3rem] p-10 text-white shadow-2xl sticky top-8">
            <h3 className="text-xl font-bold mb-8 border-b border-white/10 pb-4">Pay To</h3>
            <div className="mb-10">
              <p className="text-3xl font-black tracking-tight text-white mb-1">
                FOOD<span className="text-red-500">EAT</span>
              </p>
              <p className="text-gray-500 text-sm font-medium">Fine Dining Restaurant</p>
            </div>
            <div className="space-y-4">
               <div className="flex justify-between text-sm text-gray-400">
                  <span>Merchant ID</span>
                  <span>#FE-99210</span>
               </div>
               <div className="flex justify-between text-sm text-gray-400">
                  <span>Order Type</span>
                  <span className="font-bold text-white">{orderType}</span>
               </div>
               <div className="pt-6 border-t border-white/10 flex flex-col gap-1">
                  <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Total Amount</span>
                  <span className="text-4xl font-black text-white font-mono">${total.toFixed(2)}</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Payment;
