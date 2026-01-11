import User from "../models/User.js";
import Car from "../models/Car.js";
import fs from "fs";
import imagekit from "../config/imagekit.js";
import Booking from "../models/Booking.js";

// CHANGE ROLE
export const changeRoleToOwner = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.json({ success: false });

  user.role = "owner";
  await user.save();
  res.json({ success: true });
};

// ADD CAR
export const addCar = async (req, res) => {
  try {
    console.log("===== ADD CAR =====");
    console.log("USER:", req.user?.id);
    console.log("FILE:", req.file);
    console.log("BODY:", req.body);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Car image is required",
      });
    }

    const carData = JSON.parse(req.body.carData);

    // Upload to ImageKit
    const upload = await imagekit.upload({
      file: fs.readFileSync(req.file.path),
      fileName: req.file.originalname,
      folder: "/cars",
    });

    // Delete temp file
    fs.unlinkSync(req.file.path);

    const image = imagekit.url({
      path: upload.filePath,
      transformation: [
        { width: 1280 },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    // ✅ MAP FIELDS EXPLICITLY (CRITICAL FIX)
    const car = await Car.create({
      brand: carData.brand,
      model: carData.model,
      year: Number(carData.year),
      pricePerDay: Number(carData.pricePerDay),
      category: carData.category,
      transmission: carData.transmission,
      fuelType: carData.fuel_type,              // 👈 FIX
      seatingCapacity: carData.seating_capacity, // 👈 FIX
      location: carData.location,
      description: carData.description || "",
      image,
      owner: req.user.id,
      isAvailable: true,
    });

    res.json({
      success: true,
      message: "Car added successfully",
      car,
    });

  } catch (error) {
    console.error("ADD CAR ERROR FULL:", error);

    if (error.name === "ValidationError") {
      console.error("VALIDATION ERRORS:", error.errors);
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// OTHER OWNER FUNCTIONS (unchanged)
export const getOwnerCars = async (req, res) => {
  const cars = await Car.find({ owner: req.user.id });
  res.json({ success: true, cars });
};

export const toggleCarAvailability = async (req, res) => {
  const car = await Car.findById(req.body.carId);
  car.isAvailable = !car.isAvailable;
  await car.save();
  res.json({ success: true });
};

export const deleteCar = async (req, res) => {
  await Car.findByIdAndDelete(req.body.carId);
  res.json({ success: true });
};

export const getDashboardData = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || user.role !== "owner") {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // ================= CARS =================
    const cars = await Car.find({ owner: user._id });
    const totalCars = cars.length;
    const availableCars = cars.filter(c => c.isAvailable).length;

    // ================= BOOKINGS =================
    const bookings = await Booking.find({ owner: user._id })
      .populate("car")
      .sort({ createdAt: -1 });

    const totalBookings = bookings.length;
    const pendingBookings = bookings.filter(b => b.status === "pending").length;
    const completedBookings = bookings.filter(b => b.status === "confirmed").length;

    // ================= RECENT BOOKINGS =================
    const recentBookings = bookings.slice(0, 5);

    // ================= MONTHLY REVENUE =================
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyRevenue = bookings
      .filter(b => {
        const date = new Date(b.createdAt);
        return (
          b.status === "confirmed" &&
          date.getMonth() === currentMonth &&
          date.getFullYear() === currentYear
        );
      })
      .reduce((sum, b) => sum + (b.price || 0), 0);

    res.json({
      success: true,
      dashboard: {
        totalCars,
        availableCars,
        totalBookings,
        pendingBookings,
        completedBookings,
        monthlyRevenue,
        recentBookings,
      },
    });

  } catch (error) {
    console.error("DASHBOARD ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
