import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ownerMenuLinks } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

const SideBar = ({ profileSize = 96 }) => {
  const location = useLocation();

  // ✅ get axios & user from context
  const { user, axios } = useAppContext();

  const [profileImage, setProfileImage] = useState("");

  // ============================
  // Sync profile image from backend
  // ============================
  useEffect(() => {
    if (user?.image) {
      setProfileImage(user.image);
    }
  }, [user]);

  // ============================
  // Upload profile image
  // ============================
  const handleImageUpload = async (file) => {
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("image", file);

      const { data } = await axios.put(
        "/api/user/profile-image",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      console.log("FILE SELECTED:", file);

      if (data?.success) {
        setProfileImage(data.user.image);
      }
    } catch (error) {
      console.error(
        "PROFILE IMAGE UPLOAD ERROR:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="
        w-64 min-h-screen flex flex-col
        bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
        text-white shadow-[0_0_40px_rgba(59,130,246,0.25)]
      "
    >
      {/* ================= PROFILE ================= */}
      <div className="px-6 py-8 border-b border-white/10 flex flex-col items-center text-center">
        <label htmlFor="profile" className="relative group cursor-pointer">
          <motion.img
            whileHover={{ scale: 1.08 }}
            src={profileImage || "/default-avatar.png"}
            alt="profile"
            style={{ width: profileSize, height: profileSize }}
            className="rounded-full object-cover border-2 border-blue-400 shadow-lg"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100
              flex items-center justify-center transition"
            style={{ width: profileSize, height: profileSize }}
          >
            <span className="material-symbols-outlined text-white text-xl">
              edit
            </span>
          </div>

          <input
            id="profile"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImageUpload(e.target.files[0])}
          />
        </label>

        <h3 className="mt-4 font-semibold text-white tracking-wide">
          {user?.name || "Loading..."}
        </h3>
        <p className="text-xs text-blue-300 capitalize">
          {user?.role || ""}
        </p>
      </div>

      {/* ================= NAVIGATION ================= */}
      {user?.role === "owner" && (
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {ownerMenuLinks.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all
                  ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/30"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2
                    h-6 w-1 bg-white rounded-full shadow-[0_0_10px_white]"
                  />
                )}

                <span className="material-symbols-outlined text-[20px]">
                  {item.name === "Dashboard" && "dashboard"}
                  {item.name === "Add car" && "add_circle"}
                  {item.name === "Manage Cars" && "directions_car"}
                  {item.name === "Manage Bookings" && "event_note"}
                </span>

                {item.name}
              </NavLink>
            );
          })}
        </nav>
      )}

      {/* ================= FOOTER ================= */}
      <div className="px-6 py-4 text-xs text-slate-400 text-center border-t border-white/10">
        © 2025 <span className="text-blue-400">CarRental Admin</span>
      </div>
    </motion.aside>
  );
};

export default SideBar;
