import Car from "../models/Car.js";

/* ============================
   GET ALL CARS (PUBLIC)
============================ */
export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find({ isAvailable: true })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      cars
    });
  } catch (error) {
    console.error("GET CARS ERROR:", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

/* ============================
   GET SINGLE CAR DETAILS
============================ */
export const getCarDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const car = await Car.findById(id)
      .populate("owner", "name email");

    if (!car || !car.isAvailable) {
      return res.status(404).json({
        success: false,
        message: "Car not found"
      });
    }

    res.json({
      success: true,
      car
    });
  } catch (error) {
    console.error("CAR DETAILS ERROR:", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
