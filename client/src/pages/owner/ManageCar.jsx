import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Trash2 } from "lucide-react";
import { useAppContext } from "../../context/AppContext";

export default function ManageCar() {
  const { isOwner, axios, currency } = useAppContext();
  const [cars, setCars] = useState([]);

  /* ================= FETCH OWNER CARS ================= */
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const { data } = await axios.get("/api/owner/cars");
        if (data.success) {
          setCars(data.cars);
        }
      } catch (error) {
        console.error("FETCH OWNER CARS ERROR:", error);
      }
    };

    if (isOwner) fetchCars();
  }, [isOwner]);

  // 🚫 owner guard
  if (!isOwner) return null;

  /* ================= TOGGLE AVAILABILITY ================= */
  const toggleAvailability = async (id) => {
    try {
      await axios.post("/api/owner/toggle-car", { carId: id });
      setCars((prev) =>
        prev.map((car) =>
          car._id === id
            ? { ...car, isAvailable: !car.isAvailable }
            : car
        )
      );
    } catch (error) {
      console.error("TOGGLE ERROR:", error);
    }
  };

  /* ================= DELETE CAR ================= */
  const deleteCar = async (id) => {
    if (!window.confirm("Delete this car?")) return;

    try {
      await axios.post("/api/owner/delete-car", { carId: id });
      setCars((prev) => prev.filter((car) => car._id !== id));
    } catch (error) {
      console.error("DELETE ERROR:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-6 md:p-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">
          Manage Cars
        </h1>
        <p className="text-slate-500 mt-2">
          All your listed cars appear here.
        </p>
      </motion.div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border">
        <table className="w-full">
          <thead className="bg-slate-100 text-slate-600 text-sm">
            <tr>
              <th className="p-5 text-left">Car</th>
              <th className="p-5 text-left">Category</th>
              <th className="p-5 text-left">Price / Day</th>
              <th className="p-5 text-left">Status</th>
              <th className="p-5 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {cars.map((car, index) => (
              <motion.tr
                key={car._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: "#f8fafc" }}
                className="border-t"
              >
                {/* Car */}
                <td className="p-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="w-20 h-14 rounded-xl object-cover shrink-0 shadow"
                    />
                    <div>
                      <p className="font-semibold text-slate-800">
                        {car.brand} <span className="font-bold">{car.model}</span>
                      </p>
                      <p className="text-sm text-slate-500">
                        {car.seatingCapacity} seats · {car.transmission}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="p-5 font-medium text-slate-700">
                  {car.category}
                </td>

                {/* Price */}
                <td className="p-5 font-semibold text-slate-800">
                  {currency}{car.pricePerDay}/day
                </td>

                {/* Status */}
                <td className="p-5">
                  <button
                    onClick={() => toggleAvailability(car._id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                      car.isAvailable
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-red-100 text-red-600 hover:bg-red-200"
                    }`}
                  >
                    {car.isAvailable ? "Available" : "Not Available"}
                  </button>
                </td>

                {/* Actions */}
                <td className="p-5 flex gap-3">
                  <button
                    onClick={() =>
                      alert(
                        `${car.brand} ${car.model}\n\n${car.description || ""}`
                      )
                    }
                    className="p-2 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() => deleteCar(car._id)}
                    className="p-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}

            {cars.length === 0 && (
              <tr>
                <td colSpan="5" className="p-10 text-center text-slate-400">
                  No cars available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
