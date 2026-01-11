import React, { useEffect } from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const FeaturedSection = () => {
  const navigate = useNavigate();

  // ✅ get cars + fetchCars from context
  const { cars, fetchCars } = useAppContext();

  // fetch cars on mount (public)
  useEffect(() => {
    if (!cars.length) {
      fetchCars();
    }
  }, []);
  

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Section Title */}
        <Title
          title="Featured Vehicles"
          subtitle="Explore our selection of premium vehicles available for your next adventure."
          align="center"
        />

        {/* Cars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 w-full">
          {cars.slice(0, 4).map((car) => (
            <CarCard key={car._id} car={car} />
          ))}

          {cars.length === 0 && (
            <p className="col-span-full text-center text-gray-400">
              No cars available at the moment
            </p>
          )}
        </div>

        {/* CTA */}
        <button
          onClick={() => {
            navigate("/cars");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="
            mt-16 flex items-center gap-2
            px-7 py-3 rounded-full
            border border-blue-600
            text-blue-600 font-medium
            hover:bg-blue-600 hover:text-white
            transition-all
          "
        >
          Explore all cars
          <img src={assets.arrow_icon} alt="arrow" className="w-4 h-4" />
        </button>

      </div>
    </section>
  );
};

export default FeaturedSection;
