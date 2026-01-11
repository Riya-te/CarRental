import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import { sendBookingConfirmationMail } from "../utils/sendBookingMail.js";
import { sendBookingCancellationMail } from "../utils/sendBookingCancellationMail.js";

/* ============================
   CHECK AVAILABILITY (HELPER)
============================ */
const checkAvailability = async (carId, pickupDate, returnDate) => {
  const start = new Date(pickupDate);
  const end = new Date(returnDate);

  const bookings = await Booking.find({
    car: carId,
    pickupDate: { $lte: end },
    returnDate: { $gte: start },
    status: { $ne: "cancelled" },
  });

  return bookings.length === 0;
};

/* ============================
   CHECK AVAILABLE CARS
============================ */
export const checkAvailabilityOfCar = async (req, res) => {
  try {
    const { location, pickupDate, returnDate } = req.body;

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    const cars = await Car.find({
      location,
      isAvailable: true,
    });

    const availableCars = [];

    for (const car of cars) {
      const free = await checkAvailability(car._id, start, end);
      if (free) availableCars.push(car);
    }

    res.json({ success: true, availableCars });
  } catch (error) {
    console.error("CHECK AVAILABILITY ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ============================
   CREATE BOOKING
============================ */
export const createBooking = async (req, res) => {
  try {
    const userId = req.user._id;
    const { carId, pickupDate, returnDate } = req.body;

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking dates",
      });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    const available = await checkAvailability(carId, start, end);
    if (!available) {
      return res.status(409).json({
        success: false,
        message: "Car not available for selected dates",
      });
    }

    const days =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;

    const price = car.pricePerDay * days;

    const booking = await Booking.create({
      car: carId,
      owner: car.owner,
      user: userId,
      pickupDate: start,
      returnDate: end,
      price,
      status: "confirmed",
    });

    /* ================= SEND EMAIL ================= */
    await sendBookingConfirmationMail({
      to: req.user.email,
      name: req.user.name,
      car,
      pickupDate: start,
      returnDate: end,
      price,
    });

    res.status(201).json({
      success: true,
      message: "Booking confirmed & email sent",
      booking,
    });
  } catch (error) {
    console.error("CREATE BOOKING ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ============================
   USER BOOKINGS
============================ */
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("car") // ✅ full car
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.error("USER BOOKINGS ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ============================
   OWNER BOOKINGS (FULL FIX)
============================ */
export const getOwnerBookings = async (req, res) => {
  try {
    if (req.user.role !== "owner") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const bookings = await Booking.find({ owner: req.user._id })
      .populate("car")           // 🔥 FULL car (image, location, price, etc.)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.error("OWNER BOOKINGS ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ============================
   CHANGE BOOKING STATUS
============================ */
/* ============================
   CHANGE BOOKING STATUS (FIXED)
============================ */
export const changeBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await Booking.findById(id)
      .populate("car")
      .populate("user");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    /* ================= VALIDATE STATUS ================= */
    const allowedStatuses = ["confirmed", "cancelled", "completed"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status",
      });
    }

    /* ================= PREVENT PAST CANCELLATION ================= */
    if (
      status === "cancelled" &&
      new Date(booking.pickupDate) < new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel past or ongoing booking",
      });
    }

    /* ================= UPDATE DATABASE ================= */
    booking.status = status;
    await booking.save();

    /* ================= SEND CANCELLATION EMAIL ================= */
    if (status === "cancelled") {
      await sendBookingCancellationMail({
        to: booking.user.email,
        name: booking.user.name,
        car: booking.car,
        pickupDate: booking.pickupDate,
        returnDate: booking.returnDate,
      });
    }

    return res.json({
      success: true,
      message: "Booking status updated successfully",
    });
  } catch (error) {
    console.error("CHANGE STATUS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update booking status",
    });
  }
};

