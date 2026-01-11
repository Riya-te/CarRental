import express from "express";
import upload from "../middleware/multer.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import ownerOnly from "../middleware/ownerMiddleware.js";

import {
  addCar,
  changeRoleToOwner,
  getOwnerCars,
  toggleCarAvailability,
  deleteCar,
  getDashboardData,
} from "../controllers/ownerController.js";

import {
  getOwnerBookings,
  changeBookingStatus,
} from "../controllers/bookingController.js";

const router = express.Router();

/* ================= OWNER ROLE ================= */
router.post("/change-role", authMiddleware, changeRoleToOwner);

/* ================= CARS ================= */
router.post(
  "/add-car",
  authMiddleware,
  ownerOnly,
  upload.single("image"),
  addCar
);

router.get(
  "/cars",
  authMiddleware,
  ownerOnly,
  getOwnerCars
);

router.post(
  "/toggle-car",
  authMiddleware,
  ownerOnly,
  toggleCarAvailability
);

router.post(
  "/delete-car",
  authMiddleware,
  ownerOnly,
  deleteCar
);

/* ================= DASHBOARD ================= */
router.get(
  "/dashboard",
  authMiddleware,
  ownerOnly,
  getDashboardData
);

/* ================= BOOKINGS ================= */

// 🔥 OWNER BOOKINGS
router.get(
  "/bookings",
  authMiddleware,
  ownerOnly,
  getOwnerBookings
);

// 🔥 CHANGE BOOKING STATUS (CANCEL / CONFIRM)
// Sends cancellation email automatically
router.patch(
  "/booking/:id",
  authMiddleware,
  ownerOnly,
  changeBookingStatus
);

export default router;
