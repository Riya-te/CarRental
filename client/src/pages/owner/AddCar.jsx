import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

const CATEGORY_OPTIONS = ["SUV", "Sedan", "Hatchback", "Luxury", "Sports"];
const TRANSMISSION_OPTIONS = ["Automatic", "Manual"];
const FUEL_OPTIONS = ["Petrol", "Diesel", "Electric", "Hybrid"];

const AddCar = () => {
  const { axios, currency } = useAppContext();

  const [image, setImage] = useState(null);
  const [form, setForm] = useState({
    brand: "",
    model: "",
    year: "",
    pricePerDay: "",
    category: "",
    transmission: "",
    fuel_type: "",
    seating_capacity: "",
    location: "",
    description: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "brand",
      "model",
      "year",
      "pricePerDay",
      "category",
      "transmission",
      "fuel_type",
      "seating_capacity",
      "location",
    ];

    for (let field of requiredFields) {
      if (!form[field]) {
        toast.error("Please fill all required fields");
        return;
      }
    }

    if (!image) {
      toast.error("Please upload a car image");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append(
        "carData",
        JSON.stringify({
          ...form,
          pricePerDay: Number(form.pricePerDay),
        })
      );

      const { data } = await axios.post(
        "/api/owner/add-car",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (data.success) {
        toast.success("Car listed successfully!");
        setForm({
          brand: "",
          model: "",
          year: "",
          pricePerDay: "",
          category: "",
          transmission: "",
          fuel_type: "",
          seating_capacity: "",
          location: "",
          description: "",
        });
        setImage(null);
      }
    } catch (error) {
      console.error("ADD CAR ERROR:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative max-w-5xl mx-auto bg-gradient-to-br from-white/80 via-white/60 to-indigo-50/80 backdrop-blur-2xl rounded-[2.8rem] shadow-[0_40px_120px_rgba(99,102,241,0.25)] border border-white/50 p-12"
    >
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-gray-900 via-indigo-700 to-purple-700 bg-clip-text text-transparent">
          Add New Car
        </h1>
        <p className="text-gray-500 mt-2">
          List your luxury vehicle for premium bookings
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">

        {/* IMAGE UPLOAD (unchanged) */}
        {/* ... same as before ... */}

        {/* INPUT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <Input label="Brand" name="brand" value={form.brand} onChange={handleChange} />
          <Input label="Model" name="model" value={form.model} onChange={handleChange} />
          <Input label="Year" name="year" value={form.year} onChange={handleChange} />
          <Input label={`Daily Price (${currency})`} name="pricePerDay" value={form.pricePerDay} onChange={handleChange} />

          {/* 🔽 CATEGORY DROPDOWN */}
          <Select
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            options={CATEGORY_OPTIONS}
          />

          {/* 🔽 TRANSMISSION DROPDOWN */}
          <Select
            label="Transmission"
            name="transmission"
            value={form.transmission}
            onChange={handleChange}
            options={TRANSMISSION_OPTIONS}
          />

          {/* 🔽 FUEL TYPE DROPDOWN */}
          <Select
            label="Fuel Type"
            name="fuel_type"
            value={form.fuel_type}
            onChange={handleChange}
            options={FUEL_OPTIONS}
          />

          <Input
            label="Seating Capacity"
            name="seating_capacity"
            value={form.seating_capacity}
            onChange={handleChange}
          />
        </div>

        <Input
          label="Location"
          name="location"
          value={form.location}
          onChange={handleChange}
          full
        />

        {/* DESCRIPTION (unchanged) */}

        {/* SUBMIT */}
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
          className="px-12 py-5 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-lg font-bold shadow-xl"
        >
          ✓ List Your Car
        </motion.button>
      </form>
    </motion.div>
  );
};

/* ================= INPUT ================= */
const Input = ({ label, full, ...props }) => (
  <div className={full ? "md:col-span-2" : ""}>
    <label className="text-sm font-semibold text-gray-700 mb-2 block">
      {label}
    </label>
    <input
      {...props}
      className="w-full rounded-2xl px-6 py-4 bg-white/70 border border-gray-200 focus:ring-4 focus:ring-indigo-500/20 transition"
    />
  </div>
);

/* ================= SELECT (NEW) ================= */
const Select = ({ label, options, ...props }) => (
  <div>
    <label className="text-sm font-semibold text-gray-700 mb-2 block">
      {label}
    </label>
    <select
      {...props}
      className="w-full rounded-2xl px-6 py-4 bg-white/70 border border-gray-200 focus:ring-4 focus:ring-indigo-500/20 transition"
    >
      <option value="">Select {label}</option>
      {options.map((opt) => (
        <option key={opt} value={opt.toLowerCase()}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export default AddCar;
