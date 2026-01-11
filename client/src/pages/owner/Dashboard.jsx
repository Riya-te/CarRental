import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { isOwner, axios, currency } = useAppContext();

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await axios.get("/api/owner/dashboard");
        if (data.success) {
          setDashboard(data.dashboard);
        }
      } catch (error) {
        console.error("DASHBOARD ERROR:", error);
      }
    };

    if (isOwner) fetchDashboard();
  }, [isOwner]);

  // 🚫 guard
  if (!isOwner || !dashboard) return null;

  const {
    totalCars,
    totalBookings,
    pendingBookings,
    completedBookings,
    monthlyRevenue,
    recentBookings,
  } = dashboard;

  return (
    <div className="space-y-14">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Cars, bookings, delivery & revenue overview
        </p>
      </div>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
        <StatCard title="Total Cars" value={totalCars} icon="directions_car" gradient="from-indigo-500 to-purple-500" />
        <StatCard title="Bookings" value={totalBookings} icon="event_note" gradient="from-blue-500 to-cyan-500" />
        <StatCard title="Confirmed" value={completedBookings} icon="check_circle" gradient="from-green-500 to-emerald-500" />
        <StatCard title="Pending" value={pendingBookings} icon="hourglass_empty" gradient="from-yellow-500 to-orange-500" />
      </div>

      {/* ===== RECENT BOOKINGS ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border p-6 shadow"
      >
        <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>

        {recentBookings.length === 0 ? (
          <p className="text-sm text-gray-400">No bookings yet</p>
        ) : (
          <div className="space-y-4">
            {recentBookings.map((b) => (
              <div key={b._id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">
                    {b.car.brand} {b.car.model}
                  </p>
                  <p className="text-xs text-gray-400">BK-{b._id}</p>
                </div>

                <div className="flex items-center gap-3">
                  <p className="font-semibold">
                    {currency}{b.price}
                  </p>

                  <StatusBadge status={b.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* ===== REVENUE ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
      >
        <h2 className="text-lg font-semibold">Monthly Revenue</h2>
        <p className="text-5xl font-extrabold mt-4">
          {currency}{monthlyRevenue}
        </p>
      </motion.div>

    </div>
  );
};

/* ===== COMPONENTS (UNCHANGED) ===== */

const StatCard = ({ title, value, icon, gradient }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className={`relative rounded-2xl p-6 text-white bg-gradient-to-r ${gradient} shadow-lg`}
  >
    <div className="relative flex justify-between items-center">
      <div>
        <p className="text-sm opacity-90">{title}</p>
        <p className="text-3xl font-bold mt-1">{value}</p>
      </div>
      <span className="material-symbols-outlined text-[34px]">
        {icon}
      </span>
    </div>
  </motion.div>
);

const StatusBadge = ({ status }) => {
  const map = {
    confirmed: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    cancelled: "bg-red-100 text-red-700",
    delivered: "bg-teal-100 text-teal-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${map[status]}`}>
      {status}
    </span>
  );
};

export default Dashboard;
