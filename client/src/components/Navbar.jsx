import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { assets, menuLinks } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isOwner, logout, becomeOwner } = useAppContext();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showNav, setShowNav] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      setShowNav(!(window.scrollY > lastY && window.scrollY > 80));
      lastY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      animate={{ y: showNav ? 0 : "-100%" }}
      className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b"
    >
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        <button onClick={() => navigate("/")}>
          <img src={assets.logo} className="h-9" />
        </button>

        <div className="hidden sm:flex gap-6">
          {menuLinks.map((l) => (
            <Link
              key={l.name}
              to={l.path}
              className={
                location.pathname === l.path
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700"
              }
            >
              {l.name}
            </Link>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center h-10 w-56 rounded-full border px-3">
            <FiSearch />
            <input
              className="flex-1 px-2 outline-none"
              placeholder="Search cars..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {!user && (
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2 bg-blue-600 text-white rounded-full"
            >
              Login
            </button>
          )}

          {user && (
            <>
              <button
                onClick={() =>
                  isOwner ? navigate("/owner/add-car") : becomeOwner()
                }
                className="px-6 py-2 bg-black text-white rounded-full"
              >
                List Your Car
              </button>

              {isOwner && (
                <button
                  onClick={() => navigate("/owner")}
                  className="px-6 py-2 bg-green-600 text-white rounded-full"
                >
                  Dashboard
                </button>
              )}

              <button
                onClick={logout}
                className="px-4 py-2 bg-red-500 text-white rounded-full"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
