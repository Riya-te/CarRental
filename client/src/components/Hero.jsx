import React from "react";
import { motion } from "framer-motion";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Hero = () => {
  const today = new Date().toISOString().split("T")[0];

  const {
    location,
    setLocation,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
    searchCars,
  } = useAppContext();

  return (
    <section
      className="
        relative overflow-hidden
        min-h-screen
        pt-28 md:pt-32
        flex flex-col items-center
        gap-12
        bg-gradient-to-b from-[#f8fbff] via-[#f2f6ff] to-white
        text-center px-4
      "
    >
      {/* Soft background glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="
          relative z-10
          text-4xl md:text-5xl lg:text-6xl
          font-semibold tracking-tight
          text-gray-900
        "
      >
        Luxury cars on rent
      </motion.h1>

      {/* Search Form */}
      <motion.form
        onSubmit={(e) => {
          e.preventDefault();
          console.log("SEARCH CLICKED", { location, pickupDate, returnDate });
          searchCars();
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="
          relative z-10
          w-full max-w-5xl
          bg-white/70 backdrop-blur-2xl
          rounded-2xl
          shadow-[0_30px_60px_rgba(0,0,0,0.08)]
          px-6 py-6 md:p--4
          grid grid-cols-1 md:grid-cols-4 gap-4
        "
      >
        {/* Location */}
        <div className="flex flex-col text-left">
          <label className="text-xs font-medium text-gray-500 mb-1">
            Location
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="
              px-4 py-3 rounded-xl border border-gray-200
              bg-white text-gray-800
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          >
            <option value="">Select city</option>
            {cityList.map((city, index) => (
              <option key={index} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Pick-up */}
        <div className="flex flex-col text-left">
          <label className="text-xs font-medium text-gray-500 mb-1">
            Pick-up
          </label>
          <input
            type="date"
            min={today}
            value={pickupDate}
            onChange={(e) => {
              setPickupDate(e.target.value);
              setReturnDate("");
            }}
            className="
              px-4 py-3 rounded-xl border border-gray-200
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
          />
        </div>

        {/* Return */}
        <div className="flex flex-col text-left">
          <label className="text-xs font-medium text-gray-500 mb-1">
            Return
          </label>
          <input
            type="date"
            min={pickupDate || today}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            disabled={!pickupDate}
            className="
              px-4 py-3 rounded-xl border border-gray-200
              focus:outline-none focus:ring-2 focus:ring-blue-500
              disabled:bg-gray-100 disabled:cursor-not-allowed
            "
          />
        </div>

        {/* Button */}
        <div className="flex items-end">
          <button
            type="submit"
            disabled={!location || !pickupDate || !returnDate}
            className="
              w-full py-3 rounded-xl
              bg-gradient-to-r from-blue-600 to-indigo-600
              text-white font-semibold
              flex items-center justify-center gap-2
              shadow-lg shadow-blue-500/30
              hover:shadow-xl hover:shadow-blue-500/40
              hover:scale-[1.04]
              transition-all duration-300
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            <img
              src={assets.search_icon}
              alt="search"
              className="w-5 h-5 brightness-200"
            />
            Search Cars
          </button>
        </div>
      </motion.form>

      {/* Hero Image */}
      <motion.div
        whileHover={{ scale: 1.04, y: -6 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        className="relative group flex justify-center"
      >
        {/* Glow Layer */}
        <div
          className="
            absolute inset-0
            rounded-full
            bg-gradient-to-r from-blue-500/30 to-indigo-500/30
            blur-3xl opacity-0
            group-hover:opacity-100
            transition-opacity duration-500
          "
        />

        {/* Car Image */}
        <motion.img
          src={assets.main_car}
          alt="car"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="
            relative z-10
            max-h-[220px] md:max-h-[320px]
            object-contain
            drop-shadow-[0_40px_60px_rgba(0,0,0,0.25)]
            transition-all duration-500
          "
        />
      </motion.div>
    </section>
  );
};

export default Hero;
