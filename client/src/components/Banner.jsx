import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const Banner = () => {
  // Mouse parallax for 3D feel
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 25;
      const y = (e.clientY / window.innerHeight - 0.5) * 25;
      document.documentElement.style.setProperty("--bx", `${x}px`);
      document.documentElement.style.setProperty("--by", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="px-4 md:px-12 lg:px-20 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="
          relative overflow-hidden
          rounded-[2.5rem]
          max-w-7xl mx-auto
          px-6 md:px-10 lg:px-12
          py-8 md:py-10
          flex flex-col md:flex-row
          items-center justify-between
          gap-8
          bg-white/60 backdrop-blur-2xl
          border border-white/30
          shadow-2xl
        "
      >
        {/* 🌈 Animated Light Gradient Layer */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-r
            from-blue-300/30 via-purple-300/30 to-cyan-300/30
            bg-[length:300%_300%]
            animate-bannerGradient
          "
        />

        {/* ✨ Floating Orbs (3D feel) */}
        <div className="banner-orb orb-a" />
        <div className="banner-orb orb-b" />
        <div className="banner-orb orb-c" />

        {/* Left Content */}
        <div className="relative z-10 max-w-md">
          <h2
            className="
              text-xl md:text-2xl lg:text-3xl font-bold leading-snug
              bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900
              bg-clip-text text-transparent
              drop-shadow-[0_2px_8px_rgba(255,255,255,0.7)]
            "
          >
            Do You Own a Luxury Car?
          </h2>

          <p className="mt-3 text-sm md:text-base text-gray-700 leading-relaxed">
            Monetize your vehicle effortlessly by listing it on CarRental.
            We handle insurance, verification and secure payments — stress-free.
          </p>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="
              mt-5 inline-flex items-center
              bg-gradient-to-r from-blue-600 to-purple-600
              text-white
              px-6 py-3 rounded-xl
              text-sm font-semibold
              shadow-lg hover:shadow-2xl
              transition
            "
          >
            List your car
          </motion.button>
        </div>

        {/* Car Image */}
        <motion.img
          src={assets.banner_car_image}
          alt="Luxury Car"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          animate={{ y: [0, -6, 0] }}
          className="
            relative z-10
            w-full
            max-w-[220px]
            md:max-w-[320px]
            lg:max-w-[420px]
            object-contain
            drop-shadow-2xl
          "
        />
      </motion.div>
    </section>
  );
};

export default Banner;
