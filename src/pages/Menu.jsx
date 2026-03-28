import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { FaCalendarAlt, FaUsers, FaClock, FaUser, FaPhone } from "react-icons/fa";
import axios from "axios";
import API_BASE_URL from "../config";
import BurgerImg from "../assets/burger.png";
import PastaImg from "../assets/pasta.png";
import SaladImg from "../assets/salad.png";
import Item1 from "../assets/3.png";
import Item2 from "../assets/4.png";
import Item3 from "../assets/5.png";

const menuItems = [
  { id: 1, name: "Gourmet Truffle Burger", price: 15.99, image: BurgerImg, category: "Mains", rating: 4.8, desc: "Prime beef patty, black truffle aioli, aged cheddar, and caramelized onions." },
  { id: 2, name: "Linguine Gamberetto", price: 18.50, image: PastaImg, category: "Mains", rating: 4.9, desc: "Fresh linguine with succulent shrimp, cherry tomatoes, and a white wine sauce." },
  { id: 3, name: "Zesty Quinoa Bowl", price: 12.00, image: SaladImg, category: "Salads", rating: 4.7, desc: "Tricolor quinoa, avocado, pomegranate seeds, and lemon-tahini dressing." },
  { id: 4, name: "Classic Avocado Toast", price: 10.99, image: Item1, category: "Breakfast", rating: 4.5, desc: "Sourdough bread, mashed avocado, poached egg, and chili flakes." },
  { id: 5, name: "Honey Glazed Salmon", price: 22.00, image: Item2, category: "Mains", rating: 4.9, desc: "Pan-seared Atlantic salmon with honey-soy glaze and ginger bok choy." },
  { id: 6, name: "Wild Berry Pancake", price: 11.50, image: Item3, category: "Breakfast", rating: 4.6, desc: "Fluffy pancakes topped with a medley of fresh berries and maple syrup." },
];

const Menu = () => {
  const { addToCart, orderType, setOrderType, reservation, setReservation } = useCart();
  const { user } = useAuth();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, name: user.name }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReserve = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      await axios.post(`${API_BASE_URL}/api/reserve`, {
         ...formData,
         userId: user?.id || null 
      });
      setReservation(formData);
      alert("Table Reserved Successfully!");
    } catch (err) {
      alert("Failed to reverse table: " + (err.response?.data?.error || err.message));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto py-12 px-4"
    >
      {/* Header & Toggle Section */}
      <div className="flex flex-col items-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-8 tracking-tighter">Choose Your Experience</h1>
        
        <div className="flex p-1 bg-gray-100 rounded-[2rem] shadow-inner mb-12">
          <button 
            onClick={() => setOrderType("Dine In")}
            className={`px-10 py-4 rounded-[1.8rem] font-bold text-lg transition-all duration-300 ${
              orderType === "Dine In" ? "bg-red-500 text-white shadow-xl" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Dine In
          </button>
          <button 
            onClick={() => setOrderType("Takeaway")}
            className={`px-10 py-4 rounded-[1.8rem] font-bold text-lg transition-all duration-300 ${
              orderType === "Takeaway" ? "bg-red-500 text-white shadow-xl" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Takeaway
          </button>
        </div>

        <p className="text-gray-500 max-w-xl text-center">
          {orderType === "Dine In" 
            ? "Reserve a table for a premium dining experience at our restaurant."
            : "Order now and pick up your meal at your convenience."}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {orderType === "Dine In" && !reservation ? (
          <motion.div
            key="reservation-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto mb-20 bg-white/40 backdrop-blur-3xl border border-white/20 p-10 rounded-[3rem] shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="p-4 bg-red-500 rounded-2xl text-white shadow-lg">
                <FaCalendarAlt className="text-2xl" />
              </div>
              <h2 className="text-3xl font-black text-gray-800">Table Reservation</h2>
            </div>

            <form onSubmit={handleReserve} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 px-3">Full Name</label>
                <div className="relative">
                   <FaUser className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                   <input 
                     required 
                     name="name" 
                     onChange={handleInputChange} 
                     type="text" 
                     autoComplete="name"
                     placeholder="John Doe" 
                     className="w-full bg-white/60 border border-white/20 rounded-2xl p-5 pl-12 outline-none focus:border-red-500 shadow-sm transition-all" 
                   />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 px-3">Phone Number</label>
                <div className="relative">
                   <FaPhone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                   <input 
                     required 
                     name="phone" 
                     onChange={handleInputChange} 
                     type="tel" 
                     autoComplete="tel"
                     placeholder="+1 (555) 000-0000" 
                     className="w-full bg-white/60 border border-white/20 rounded-2xl p-5 pl-12 outline-none focus:border-red-500 shadow-sm transition-all" 
                   />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 px-3">Date</label>
                <input required name="date" onChange={handleInputChange} type="date" className="w-full bg-white/60 border border-white/20 rounded-2xl p-5 outline-none focus:border-red-500 shadow-sm transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 px-3">Time</label>
                  <div className="relative">
                    <FaClock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                    <input required name="time" onChange={handleInputChange} type="time" className="w-full bg-white/60 border border-white/20 rounded-2xl p-5 pl-12 outline-none focus:border-red-500 shadow-sm transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 px-3">Guests</label>
                  <div className="relative">
                    <FaUsers className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                    <select name="guests" onChange={handleInputChange} className="w-full bg-white/60 border border-white/20 rounded-2xl p-5 pl-12 outline-none focus:border-red-500 shadow-sm transition-all appearance-none cursor-pointer">
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="4">4 People</option>
                      <option value="6">6+ People</option>
                    </select>
                  </div>
                </div>
              </div>
              <button 
                type="submit"
                disabled={isProcessing}
                className={`md:col-span-2 text-white py-6 rounded-3xl font-black text-xl transition-all shadow-xl active:scale-95 duration-200 mt-4 ${
                  isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-gray-900 hover:bg-red-500"
                }`}
              >
                {isProcessing ? "Reserving..." : "Reserve My Table"}
              </button>
            </form>
          </motion.div>
        ) : reservation ? (
          <motion.div 
             key="reservation-success"
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="max-w-xl mx-auto mb-20 bg-green-50/50 backdrop-blur-xl border border-green-200 p-8 rounded-[2.5rem] flex items-center justify-between shadow-lg"
          >
             <div>
                <p className="text-green-800 font-bold mb-1">✅ Table Reserved for {reservation.name}</p>
                <p className="text-green-600 text-sm">{reservation.date} at {reservation.time} • {reservation.guests} People</p>
             </div>
             <button 
                onClick={() => setReservation(null)}
                className="text-green-800 text-xs font-bold uppercase tracking-widest hover:underline"
             >
                Change
             </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {menuItems.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/50 flex flex-col transition-all group"
          >
            <div className="relative overflow-hidden h-64">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-gray-800 shadow-sm">
                ⭐ {item.rating}
              </div>
              <div className="absolute bottom-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                {item.category}
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800 leading-tight">{item.name}</h3>
                <span className="text-xl font-bold text-red-500 font-mono">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-2">{item.desc}</p>
              
              <button 
                disabled={orderType === "Dine In" && !reservation}
                onClick={() => addToCart(item)}
                className={`w-full py-4 rounded-2xl font-semibold transition-all shadow-lg active:scale-95 duration-200 ${
                  orderType === "Dine In" && !reservation
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-900 text-white hover:bg-red-500"
                }`}
              >
                {orderType === "Dine In" && !reservation ? "Reserve First" : "Add to Cart"}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Menu;
