import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const CarCard = ({ car }) => {
  const navigate = useNavigate();
  const { currency } = useAppContext();

  // ✅ CORRECT FIELD MAPPING (camelCase)
  const name = `${car.brand} ${car.model}`;
  const type = car.category || "—";
  const seats = car.seatingCapacity || car.seating_capacity || "—";
  const fuel = car.fuelType || car.fuel_type || "—";
  const transmission = car.transmission || "—";
  const location = car.location || "—";
  const available = car.isAvailable; // ✅ correct

  return (
    <div
      onClick={() => navigate(`/CarDetails/${car._id}`)}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
    >
      {/* IMAGE */}
      <div className="relative">
        <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
          {available ? "Available Now" : "Unavailable"}
        </span>

        <img
          src={car.image}
          alt={name}
          className="w-full h-52 object-cover"
        />

        <div className="absolute bottom-4 right-4 bg-black/80 text-white px-4 py-2 rounded-xl text-sm">
          <span className="text-lg font-semibold">
            {currency}{car.pricePerDay}
          </span>{" "}
          / day
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-gray-500">
            {type} · {car.year}
          </p>
        </div>

        {/* SPECS */}
        <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <img src={assets.users_icon} className="w-4 h-4" />
            <span>{seats} Seats</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.fuel_icon} className="w-4 h-4" />
            <span className="capitalize">{fuel}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.car_icon} className="w-4 h-4" />
            <span className="capitalize">{transmission}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={assets.location_icon} className="w-4 h-4" />
            <span className="truncate">{location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
