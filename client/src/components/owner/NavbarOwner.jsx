import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

const NavbarOwner = () => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  // 🛡 Safety: don’t render if user not loaded yet
  if (!user) return null;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full h-16 bg-white border-b shadow-sm px-8 flex items-center justify-between z-40"
    >
      {/* LEFT */}
      <div className="flex items-center gap-10">
        {/* Logo */}
        <button
          onClick={() => navigate("/owner")}
          className="flex items-center gap-2"
        >
          <img src={assets.logo} alt="logo" className="h-7" />
        </button>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {[
            { name: "Dashboard", path: "/owner" },
            { name: "Cars", path: "/owner/manage-cars" },
            { name: "List Car", path: "/owner/add-car" },
            { name: "Bookings", path: "/owner/manage-bookings" },
          ].map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative font-medium transition ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* CENTER (optional search – premium look only) */}
   

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* User */}
        <div className="flex items-center gap-3">
        
          <div className="hidden sm:block leading-tight">
          
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-semibold hover:scale-105 hover:shadow-md transition"
        >
          Logout
        </button>
      </div>
    </motion.header>
  );
};

export default NavbarOwner;
