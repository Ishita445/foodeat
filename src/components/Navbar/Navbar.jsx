import React from "react";
import Profile from "../../assets/profile.png";
import { IoIosArrowDown } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className=" py-4 lg:py-6">
      <div className="container flex justify-between items-center px-4 mx-auto">
        {/* logo section */}
        <div>
          <Link to="/">
            <p className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-800">
              FOOD<span className="text-red-500">EAT</span>
            </p>
          </Link>
        </div>
        {/* Menu section */}
        <div className="flex justify-center items-center gap-6 lg:gap-10">
          <ul className="gap-8 hidden sm:flex font-medium text-gray-600">
            <li>
              <Link to="/" className="hover:text-red-500 transition-colors uppercase">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-red-500 transition-colors uppercase">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/bill" className="hover:text-red-500 transition-colors uppercase">
                Orders
              </Link>
            </li>
            {user?.role === "admin" && (
              <li>
                <Link to="/admin" className="text-red-600 font-bold hover:text-red-700 transition-colors uppercase">
                  Admin Panel
                </Link>
              </li>
            )}
          </ul>
          {/* login and cart section */}
          <div className="flex gap-4 lg:gap-6 items-center">
            <Link to="/bill" className="relative group">
              <FaShoppingCart className="text-2xl text-gray-700 group-hover:text-red-500 transition-colors cursor-pointer" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-md shadow-red-200 animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
               <div className="flex items-center gap-3 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/40 shadow-sm cursor-pointer hover:bg-white/60 transition-all font-semibold group/profile">
                  <div className="hidden sm:flex items-center gap-1.5 border-r border-gray-200 pr-3 mr-1">
                     <span className="text-red-500">Hi,</span>
                     <span className="text-gray-800">{user.name.split(" ")[0]}</span>
                  </div>
                  <img src={Profile} alt="Profile" className="w-8 h-8 rounded-full border-2 border-red-100 object-cover" />
                  
                  <button 
                    onClick={handleLogout}
                    title="Log Out"
                    className="ml-1 text-gray-500 hover:text-red-500 transition-colors"
                  >
                     <FaSignOutAlt className="text-xl" />
                  </button>
               </div>
            ) : (
               <Link 
                 to="/login"
                 className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full font-bold shadow-lg hover:bg-red-500 hover:shadow-red-200/50 transition-all active:scale-95 duration-200"
               >
                  <FaUserCircle className="text-lg" />
                  <span className="hidden sm:inline">Sign In</span>
               </Link>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
