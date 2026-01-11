import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const stored = JSON.parse(localStorage.getItem("myBookings")) || [];
    setBookings(stored);
  }, []);

  if (!bookings.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">No bookings found</p>
        <button
          onClick={() => navigate("/cars")}
          className="px-6 py-3 bg-black text-white rounded-xl"
        >
          Browse Cars
        </button>
      </div>
    );
  }

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-20 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[420px] h-[420px] bg-indigo-500/20 blur-[160px] rounded-full" />
      <div className="absolute top-1/3 -right-40 w-[420px] h-[420px] bg-purple-500/20 blur-[160px] rounded-full" />

      <h1 className="text-5xl font-extrabold mb-16 text-center tracking-tight">
        My Bookings
      </h1>

      <div className="space-y-16 relative z-10">
        {bookings.map((booking) => {
          const {
            car,
            pickupDate,
            returnDate,
            pickupAddress,
            status,
            id,
            price,
          } = booking;

          const days =
            (new Date(returnDate) - new Date(pickupDate)) /
            (1000 * 60 * 60 * 24);

          return (
            <motion.div
              key={id}
              whileHover={{
                scale: 1.01,
                boxShadow:
                  "0 25px 60px rgba(99,102,241,0.25), 0 0 0 1px rgba(139,92,246,0.35)",
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-10 bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-xl overflow-hidden border border-white/40"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-[320px] object-cover"
                />

                {/* Status */}
                <span
                  className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow
                    ${
                      status === "confirmed"
                        ? "bg-green-600 text-white"
                        : status === "delivered"
                        ? "bg-teal-600 text-white"
                        : "bg-red-500 text-white"
                    }
                  `}
                >
                  {status.toUpperCase()}
                </span>
              </div>

              {/* Details */}
              <div className="lg:col-span-2 p-8 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">
                      {car.brand} {car.model}
                    </h2>
                    <p className="text-gray-500">
                      {car.category} · {car.year}
                    </p>
                    <p className="mt-1 text-sm text-gray-400 font-medium">
                      Booking #<span className="text-gray-700">BK-{id}</span>
                    </p>
                  </div>

                  {/* ✅ USE STORED PRICE */}
                  <p className="text-2xl font-extrabold text-gray-900">
                    ${price}
                  </p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  <Spec icon={assets.users_icon} label={`${car.seating_capacity} Seats`} />
                  <Spec icon={assets.fuel_icon} label={car.fuel_type} />
                  <Spec icon={assets.car_icon} label={car.transmission} />
                  <Spec icon={assets.location_icon} label={car.location} />
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t">
                  <Info label="Pickup Date" value={pickupDate} />
                  <Info label="Return Date" value={returnDate} />
                  <Info label="Total Days" value={days} />
                  <Info label="Per Day" value={`$${car.pricePerDay}`} />
                </div>

                {/* Pickup */}
                <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-gray-400">Pickup Location</p>
                    <p className="font-semibold text-gray-900 flex items-center gap-2">
                      <img src={assets.location_icon} className="w-4" />
                      {car.location}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Pickup Address</p>
                    <p className="font-semibold text-gray-900">
                      {pickupAddress}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

/* Components */
const Spec = ({ icon, label }) => (
  <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
    <img src={icon} className="w-5" />
    {label}
  </div>
);

const Info = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-400">{label}</p>
    <p className="font-semibold text-gray-900">{value}</p>
  </div>
);

export default MyBookings;
