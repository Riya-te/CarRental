import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

/* Floating background animation */
const floatingBlob = {
  animate: {
    y: [0, -60, 0],
    x: [0, 40, 0],
    transition: {
      duration: 18,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const Cars = () => {
  const navigate = useNavigate();
  const { cars, fetchCars } = useAppContext(); // ✅ from context
  const [search, setSearch] = useState("");

  /* ===== LOAD CARS FROM API ===== */
  useEffect(() => {
    fetchCars();
  }, []);

  /* ===== SEARCH FILTER ===== */
  const filteredCars = cars.filter((car) =>
    `${car.brand} ${car.model}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden">

      {/* Floating Gradients */}
      <motion.div {...floatingBlob} className="absolute -top-40 -left-40 w-[420px] h-[420px] bg-primary/20 rounded-full blur-[160px]" />
      <motion.div {...floatingBlob} transition={{ duration: 22, repeat: Infinity }} className="absolute top-1/3 -right-40 w-[380px] h-[380px] bg-blue-400/20 rounded-full blur-[160px]" />
      <motion.div {...floatingBlob} transition={{ duration: 26, repeat: Infinity }} className="absolute bottom-0 left-1/4 w-[320px] h-[320px] bg-purple-300/20 rounded-full blur-[160px]" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative py-24 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Title
            title="Available Cars"
            subtitle="Browse premium cars with real-time availability"
          />

          {/* Search */}
          <div className="relative mt-12">
            <input
              type="text"
              placeholder="Search by brand or model"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-16 pr-16 py-4 rounded-full bg-white border border-gray-300 shadow-md focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>
      </motion.div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-gray-700 text-sm font-medium">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredCars.length}
          </span>{" "}
          Cars
        </p>
      </div>

      {/* Cars Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-3 gap-10 max-lg:grid-cols-2 max-sm:grid-cols-1 relative z-10">
        {filteredCars.map((car, index) => (
          <motion.div
            key={car._id}
            onClick={() => navigate(`/carDetails/${car._id}`)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -12, scale: 1.05 }}
            className="cursor-pointer rounded-2xl bg-white border shadow-lg hover:shadow-2xl overflow-hidden max-w-[420px] mx-auto"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-[190px] object-cover"
              />

              {car.isAvailable && (
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                  Available Now
                </span>
              )}

              <span className="absolute bottom-3 right-3 bg-black text-white text-sm px-3 py-1.5 rounded-lg">
                ${car.pricePerDay} / day
              </span>
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {car.brand} {car.model}
              </h3>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700 font-medium">
                <Spec icon={assets.users_icon} label={`${car.seatingCapacity} Seats`} />
                <Spec icon={assets.fuel_icon} label={car.fuelType} />
                <Spec icon={assets.car_icon} label={car.transmission} />
                <Spec icon={assets.location_icon} label={car.location} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* ===== REUSABLE SPEC ===== */
const Spec = ({ icon, label }) => (
  <div className="flex items-center gap-1">
    <img src={icon} className="w-4" />
    <span>{label}</span>
  </div>
);

export default Cars;
