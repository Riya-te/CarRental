import express from "express";
import {
  getAllCars,
  getCarDetails
} from "../controllers/CarController.js";

const router = express.Router();

// 🌍 Public routes
router.get("/", getAllCars);             // all cars
router.get("/:id", getCarDetails);        // single car

export default router;
