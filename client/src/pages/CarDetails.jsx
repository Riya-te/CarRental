import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { axios, currency } = useAppContext();

  const [car, setCar] = useState(null);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  /* ================= FETCH CAR ================= */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const fetchCar = async () => {
      try {
        const { data } = await axios.get(`/api/cars/${id}`);
        if (data.success) {
          setCar(data.car);
        } else {
          toast.error("Car not found");
        }
      } catch (error) {
        console.error("FETCH CAR ERROR:", error);
        toast.error("Failed to load car details");
      }
    };

    fetchCar();
  }, [id]);

  /* ================= BOOK CAR ================= */
  const handleBooking = async () => {
    if (!pickupDate || !returnDate) {
      return toast.error("Please select pickup and return dates");
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      return toast.error("Return date must be after pickup date");
    }

    try {
      const { data } = await axios.post("/api/bookings", {
        carId: car._id,
        pickupDate,
        returnDate,
      });

      if (data.success) {
        toast.success("Booking confirmed!");
        navigate("/my-bookings");
      } else {
        toast.error(data.message || "Booking failed");
      }
    } catch (error) {
      console.error("BOOKING ERROR:", error);
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  if (!car) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  const today = new Date().toISOString().split("T")[0];
  const name = `${car.brand} ${car.model}`;

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-14 overflow-hidden">

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-black mb-10"
      >
        <img src={assets.arrow_icon} className="w-4 rotate-180" />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-12">

          {/* Image */}
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
            <img
              src={car.image}
              alt={name}
              className="w-full h-[480px] object-cover"
            />
          </div>

          {/* Title */}
          <div>
            <h1 className="text-5xl font-extrabold">{name}</h1>
            <p className="text-gray-500 mt-3 text-lg">
              {car.category} · {car.year}
            </p>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Spec icon={assets.users_icon} label={`${car.seatingCapacity} Seats`} />
            <Spec icon={assets.fuel_icon} label={car.fuelType} />
            <Spec icon={assets.car_icon} label={car.transmission} />
            <Spec icon={assets.location_icon} label={car.location} />
          </div>

          {/* Description */}
          <div className="bg-white rounded-3xl p-8 shadow">
            <h2 className="text-2xl font-semibold mb-3">Description</h2>
            <p className="text-gray-600 text-lg">
              {car.description}
            </p>
          </div>
        </div>

        {/* RIGHT — BOOKING */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 h-fit">

          <div className="flex items-end justify-between mb-8">
            <h3 className="text-5xl font-extrabold text-blue-600">
              {currency}{car.pricePerDay}
            </h3>
            <span className="text-gray-500 text-lg">per day</span>
          </div>

          <DateInput
            label="Pickup Date"
            value={pickupDate}
            setValue={setPickupDate}
            min={today}
          />

          <DateInput
            label="Return Date"
            value={returnDate}
            setValue={setReturnDate}
            min={pickupDate || today}
          />

          <button
            onClick={handleBooking}
            disabled={!car.isAvailable}
            className={`w-full py-5 mt-6 rounded-2xl text-lg font-bold ${
              car.isAvailable
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Book Luxury Ride
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= COMPONENTS ================= */

const Spec = ({ icon, label }) => (
  <div className="bg-white rounded-3xl p-6 text-center shadow">
    <img src={icon} className="w-7 mx-auto mb-2" />
    <p className="font-medium">{label}</p>
  </div>
);

const DateInput = ({ label, value, setValue, min }) => (
  <div className="mb-5">
    <label className="text-sm text-gray-600">{label}</label>
    <input
      type="date"
      min={min}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-full mt-2 px-5 py-3 rounded-2xl border"
    />
  </div>
);

export default CarDetails;
