import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import UserRouter from "./route/UserRoute.js";
import ownerRouter from "./route/OwnerRoute.js";
import bookingRouter from "./route/BookingRoutes.js";
import carRoutes from "./route/CarRoute.js";

const app = express();

// Connect database
await connectDB();

// ===== CORS FIRST =====
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);



// ===== BODY PARSER =====
app.use(express.json());

// Routes
app.use("/api/user", UserRouter);
app.use("/api/owner", ownerRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/cars", carRoutes);

app.get("/", (req, res) => res.send("OK"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
