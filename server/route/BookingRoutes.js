import express from "express";
import {
  createBooking,
  getUserBookings,
  checkAvailabilityOfCar,
} from "../controllers/bookingController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

const bookingRouter = express.Router();

/* ================= CHECK CAR AVAILABILITY ================= */
/* Must be POST because we send pickupDate, returnDate, location */
bookingRouter.post(
  "/availability",
  checkAvailabilityOfCar
);

/* ================= CREATE BOOKING ================= */
bookingRouter.post(
  "/",
  authMiddleware,
  createBooking
);

/* ================= USER BOOKINGS ================= */
bookingRouter.get(
  "/me",
  authMiddleware,
  getUserBookings
);

export default bookingRouter;
