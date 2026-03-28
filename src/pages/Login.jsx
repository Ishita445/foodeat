import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isProcessing, setIsProcessing] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      if (isLoginView) {
        const user = await login(formData.email, formData.password);
        alert("Login Successful!");
        if (user && user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        await signup(formData.name, formData.email, formData.password);
        alert("Signup successful, please log in!");
        setIsLoginView(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto py-24 px-4 flex justify-center"
    >
      <div className="bg-white/40 backdrop-blur-3xl border border-white/20 p-12 rounded-[3rem] shadow-2xl max-w-lg w-full">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-gray-800 tracking-tight">
            {isLoginView ? "Welcome Back" : "Join FOOD EAT"}
          </h2>
          <p className="text-gray-500 mt-2">
            {isLoginView ? "Log in to access your delicious favorites." : "Sign up to track orders & book tables."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence>
            {!isLoginView && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2 overflow-hidden"
              >
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 px-3">Full Name</label>
                <div className="relative">
                  <FaUser className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                  <input required={!isLoginView} name="name" onChange={handleInputChange} type="text" placeholder="John Doe" className="w-full bg-white/60 border border-white/20 rounded-[2rem] p-5 pl-12 outline-none focus:border-red-500 shadow-sm transition-all" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-widest text-gray-700 px-3">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input 
                required 
                name="email" 
                onChange={handleInputChange} 
                type="email" 
                autoComplete="email"
                placeholder="john@example.com" 
                className="w-full bg-white/60 border border-white/20 rounded-[2rem] p-5 pl-14 text-lg text-gray-800 outline-none focus:border-red-500 shadow-sm transition-all" 
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-widest text-gray-700 px-3">Password</label>
            <div className="relative">
              <FaLock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input 
                required 
                name="password" 
                onChange={handleInputChange} 
                type="password" 
                autoComplete={isLoginView ? "current-password" : "new-password"}
                placeholder="********" 
                className="w-full bg-white/60 border border-white/20 rounded-[2rem] p-5 pl-14 text-lg text-gray-800 outline-none focus:border-red-500 shadow-sm transition-all" 
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full text-white py-6 rounded-3xl font-black text-2xl flex items-center justify-center gap-4 transition-all shadow-xl active:scale-[0.98] duration-300 mt-6 ${
              isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600 shadow-red-200"
            }`}
          >
            {isProcessing ? "Processing..." : isLoginView ? "Log In" : "Sign Up"}
          </button>
        </form>

        <div className="mt-8 text-center text-gray-600 text-base font-medium">
          {isLoginView ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setIsLoginView(!isLoginView)}
            className="text-red-600 font-bold hover:underline text-lg ml-1"
          >
            {isLoginView ? "Sign Up" : "Log In"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;
