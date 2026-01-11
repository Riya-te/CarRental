import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";

/* ================= OWNER MANAGE BOOKINGS ================= */
const ManageBookings = () => {
  const { isOwner, axios, currency } = useAppContext();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ================= FETCH OWNER BOOKINGS ================= */
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get("/api/owner/bookings");

        if (data.success) {
          setBookings(data.bookings);
        } else {
          setError("Failed to fetch bookings");
        }
      } catch (err) {
        console.error("FETCH BOOKINGS ERROR:", err);
        setError("Unable to load bookings");
      } finally {
        setLoading(false);
      }
    };

    if (isOwner) fetchBookings();
  }, [isOwner, axios]);

  /* ================= OWNER GUARD ================= */
  if (!isOwner) return null;

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading bookings...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div className="text-center mt-20 text-red-500">
        {error}
      </div>
    );
  }

  /* ================= CANCEL BOOKING ================= */
  const cancelBooking = async (id) => {
    try {
      await axios.patch(`/api/owner/booking/${id}`, {
        status: "cancelled",
      });

      setBookings((prev) =>
        prev.map((b) =>
          b._id === id ? { ...b, status: "cancelled" } : b
        )
      );
    } catch (err) {
      console.error("CANCEL BOOKING ERROR:", err);
      alert("Failed to cancel booking");
    }
  };

  /* ================= EMPTY STATE ================= */
  if (!bookings.length) {
    return (
      <div className="text-gray-500 text-center mt-20">
        No bookings found
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Manage Bookings</h1>

      <div className="bg-white rounded-2xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left">Booking</th>
              <th className="px-6 py-4 text-left">Dates</th>
              <th className="px-6 py-4 text-left">Amount</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((b) => {
              const isPast =
                new Date(b.pickupDate) < new Date();

              return (
                <tr
                  key={b._id}
                  className="border-b last:border-none"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium">
                      {b.car.brand} {b.car.model}
                    </p>
                    <p className="text-xs text-gray-400">
                      BK-{b._id.slice(-6)}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p>
                      {new Date(
                        b.pickupDate
                      ).toLocaleDateString()}
                    </p>
                    <p>
                      {new Date(
                        b.returnDate
                      ).toLocaleDateString()}
                    </p>
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {currency}
                    {b.price}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={b.status} />
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      disabled={
                        b.status !== "confirmed" || isPast
                      }
                      onClick={() =>
                        cancelBooking(b._id)
                      }
                      className={`px-4 py-2 rounded-lg text-xs font-semibold
                        ${
                          b.status === "confirmed" &&
                          !isPast
                            ? "bg-red-500 text-white hover:bg-red-600"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        }
                      `}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ================= STATUS BADGE ================= */
const StatusBadge = ({ status }) => {
  const styles = {
    confirmed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
};

export default ManageBookings;
