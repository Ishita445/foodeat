import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import TopList from "./components/TopList/TopList";
import Banner from "./components/Banner/Banner";
import OurServices from "./components/OurServices/OurServices";
import Menu from "./pages/Menu";
import Bill from "./pages/Bill";
import Payment from "./pages/Payment";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";

import BgImage from "./assets/2.png";

const bgStyle = {
  backgroundImage: `url(${BgImage})`,
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const HomePage = () => (
  <>
    <Hero />
    <TopList />
    <Banner />
    <OurServices />
  </>
);

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div style={bgStyle} className="overflow-x-hidden min-h-screen">
            <div className="min-h-screen bg-white/50 backdrop-blur-3xl">
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/bill" element={<Bill />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/login" element={<Login />} />
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute adminOnly={true}>
                      <AdminPanel />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </div>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
