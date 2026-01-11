import User from "../models/User.js";
import Otp from "../models/Otp.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import fs from "fs";
import imagekit from "../config/imagekit.js";
import { sendOtpMail } from "../utils/sendOtp.js";

// JWT
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// REGISTER
export const registerUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;
    email = email.trim().toLowerCase();

    if (!name || !email || password.length < 8) {
      return res.json({ success: false, message: "Invalid input" });
    }

    if (await User.findOne({ email })) {
      return res.json({ success: false, message: "User exists" });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: "user",
      image: "",
    });

    res.json({ success: true, token: generateToken(user._id) });
  } catch {
    res.status(500).json({ success: false });
  }
};

// LOGIN REQUEST (OTP)
export const loginRequest = async (req, res) => {
  try {
    let { email } = req.body;
    email = email.trim().toLowerCase();

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    // ❗ Clear old OTPs
    await Otp.deleteMany({ email });

    await Otp.create({
      email,
      otp, // (hashing optional – see note below)
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    const sent = await sendOtpMail(email, otp);

    if (!sent) {
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP email",
      });
    }

    res.json({ success: true });
  } catch (error) {
    console.error("LOGIN REQUEST ERROR:", error);
    res.status(500).json({ success: false });
  }
};


// VERIFY OTP
export const loginVerify = async (req, res) => {
  try {
    let { email, otp } = req.body;
    email = email.trim().toLowerCase();

    const record = await Otp.findOne({ email });

    if (
      !record ||
      record.otp !== otp ||
      record.expiresAt < Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    await Otp.deleteMany({ email });

    const user = await User.findOne({ email }).select("-password");

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      user,
    });
  } catch (error) {
    console.error("LOGIN VERIFY ERROR:", error);
    res.status(500).json({ success: false });
  }
};


// GET USER
export const getUserData = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json({ success: true, user });
};

// UPDATE PROFILE IMAGE (IMAGEKIT)
export const updateUserImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false });
    }

    const upload = await imagekit.upload({
      file: fs.readFileSync(req.file.path),
      fileName: req.file.originalname,
      folder: "/users",
    });

    fs.unlinkSync(req.file.path);

    const image = imagekit.url({
      path: upload.filePath,
      transformation: [{ width: 500 }, { quality: "auto" }, { format: "webp" }],
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { image },
      { new: true }
    ).select("-password");

    res.json({ success: true, user });
  } catch {
    res.status(500).json({ success: false });
  }
};
