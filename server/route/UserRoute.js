import express from "express";
import upload from "../middleware/multer.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  registerUser,
  loginRequest,
  loginVerify,
  getUserData,
  updateUserImage,
} from "../controllers/Usercontroller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login-request", loginRequest);
router.post("/login-verify", loginVerify);
router.get("/profile", authMiddleware, getUserData);

// ✅ PROFILE IMAGE FOR ALL USERS
router.put(
  "/profile-image",
  authMiddleware,
  (req, res, next) => {
    console.log("👉 PROFILE IMAGE ROUTE HIT");
    next();
  },
  upload.single("image"),
  updateUserImage
);


export default router;
