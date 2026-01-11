import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function Login() {
  const {
    user,
    isOwner,
    requestOtp,
    verifyOtp,
    otpSent,
  } = useAppContext();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ✅ Redirect AFTER successful login */
  useEffect(() => {
    if (user) {
      navigate(isOwner ? "/owner" : "/");
    }
  }, [user, isOwner, navigate]);

  /* ================= SEND OTP ================= */
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    const success = await requestOtp(form.email, form.password);
    setLoading(false);

    if (!success) {
      toast.error("Failed to send OTP");
    }
  };

  /* ================= VERIFY OTP ================= */
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    const success = await verifyOtp(form.otp);
    setLoading(false);

    if (!success) {
      toast.error("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617] px-4">
      <motion.form
        onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          w-full max-w-md
          space-y-6
          p-10
          rounded-3xl
          bg-white/10
          backdrop-blur-2xl
          border border-white/20
          shadow-[0_20px_60px_rgba(0,0,0,0.45)]
        "
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white">
            {otpSent ? "Verify OTP" : "Welcome Back"}
          </h2>
          <p className="text-sm text-slate-300">
            {otpSent
              ? "Enter the OTP sent to your email"
              : "Sign in to access your dashboard"}
          </p>
        </div>

        {/* EMAIL */}
        {!otpSent && (
          <input
            type="email"
            placeholder="Email address"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full px-4 py-3 rounded-xl bg-white/15 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        )}

        {/* PASSWORD */}
        {!otpSent && (
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full px-4 py-3 pr-12 rounded-xl bg-white/15 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        )}

        {/* OTP */}
        {otpSent && (
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            required
            value={form.otp}
            onChange={(e) =>
              setForm({ ...form, otp: e.target.value })
            }
            className="
              w-full px-4 py-3 text-center tracking-widest
              rounded-xl bg-white/15 text-white outline-none
              focus:ring-2 focus:ring-green-500
            "
          />
        )}

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: loading ? 1 : 1.04 }}
          whileTap={{ scale: loading ? 1 : 0.97 }}
          disabled={loading}
          className={`
            w-full py-3 rounded-xl font-semibold text-white
            ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : otpSent
                ? "bg-gradient-to-r from-green-600 to-emerald-600"
                : "bg-gradient-to-r from-blue-600 to-indigo-600"
            }
          `}
        >
          {loading
            ? "Please wait..."
            : otpSent
            ? "Verify OTP"
            : "Send OTP"}
        </motion.button>

        {/* Signup */}
        {!otpSent && (
          <p className="text-center text-sm text-slate-300">
            Don’t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-blue-400 font-semibold hover:underline"
            >
              Sign up
            </button>
          </p>
        )}
      </motion.form>
    </div>
  );
}
