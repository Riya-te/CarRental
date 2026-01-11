import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope
} from "react-icons/fa";
import { assets } from "../assets/assets";

const Footer = () => {
  // Mouse parallax for 3D bubbles
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      document.documentElement.style.setProperty("--fx", `${x}px`);
      document.documentElement.style.setProperty("--fy", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/30">
      {/* 🌤️ Light base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]" />

      {/* 🌈 Animated soft gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-300/20 via-purple-300/20 to-cyan-300/20 animate-footerGradient" />

      {/* 🫧 3D Floating Bubbles */}
      <div className="footer-bubble bubble-1" />
      <div className="footer-bubble bubble-2" />
      <div className="footer-bubble bubble-3" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16">
        {/* TOP GRID */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-4 gap-12"
        >
          {/* BRAND */}
          <div>
            <img src={assets.logo} alt="CarRental" className="h-9 mb-4" />

            <p className="text-gray-700 text-sm leading-relaxed max-w-sm">
              Premium car rental service with a wide selection of luxury and
              everyday vehicles. Drive with comfort, confidence, and style.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: <FaFacebookF />, bg: "hover:bg-blue-600" },
                { icon: <FaInstagram />, bg: "hover:bg-pink-500" },
                { icon: <FaTwitter />, bg: "hover:bg-sky-500" },
                { icon: <FaEnvelope />, bg: "hover:bg-indigo-600" }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className={`
                    w-9 h-9 flex items-center justify-center
                    rounded-full bg-white/70 backdrop-blur
                    text-gray-600 ${item.bg}
                    hover:text-white
                    shadow-md transition
                  `}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-gray-900 uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {["Home", "Browse Cars", "List Your Car", "About Us"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-blue-600 transition">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-gray-900 uppercase mb-4">
              Resources
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "Help Center",
                "Terms of Service",
                "Privacy Policy",
                "Insurance"
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-blue-600 transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-gray-900 uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>1234 Luxury Drive</li>
              <li>San Francisco, CA</li>
              <li className="hover:text-blue-600 cursor-pointer transition">
                +1 234 567 890
              </li>
              <li className="hover:text-blue-600 cursor-pointer transition">
                info@carrental.com
              </li>
            </ul>
          </div>
        </motion.div>

        {/* BOTTOM BAR */}
        <div className="mt-12 pt-6 border-t border-white/40 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} CarRental. All rights reserved.</p>

          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-blue-600 transition"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
