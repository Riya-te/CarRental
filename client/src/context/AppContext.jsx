import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

/* ================= AXIOS INSTANCE ================= */
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  /* ================= AUTH STATE ================= */
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(true);

  /* ================= SEARCH STATE ================= */
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [availableCars, setAvailableCars] = useState([]);

  /* ================= DATA ================= */
  const [cars, setCars] = useState([]);

  /* ================= OTP ================= */
  const [otpSent, setOtpSent] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");

  /* ================= CONFIG ================= */
  const currency = "₹";

  /* ================= FETCH USER ================= */
  const fetchUser = async () => {
    try {
      const { data } = await api.get("/api/user/profile");
      if (data.success) {
        setUser(data.user);
        setIsOwner(data.user.role === "owner");
      }
    } catch (error) {
      console.error("FETCH USER ERROR:", error.response?.status);

      if (error.response?.status === 401) {
        logout(false);
      }
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH CARS ================= */
  const fetchCars = async () => {
    try {
      const { data } = await api.get("/api/cars");
      if (data.success) setCars(data.cars);
    } catch (error) {
      console.error("FETCH CARS ERROR:", error);
    }
  };

  /* ================= SEARCH CARS ================= */
  const searchCars = async () => {
    if (!location || !pickupDate || !returnDate) {
      toast.error("Please select location and dates");
      return;
    }

    try {
      const { data } = await api.post("/api/bookings/availability", {
        location,
        pickupDate,
        returnDate,
      });

      if (data.success) {
        setAvailableCars(data.availableCars);
        navigate("/cars");
      } else {
        toast.error("No cars available");
      }
    } catch {
      toast.error("Search failed");
    }
  };

  /* ================= OTP STEP 1 ================= */
  const requestOtp = async (email) => {
    try {
      const { data } = await api.post("/api/user/login-request", { email });

      if (data.success) {
        setOtpSent(true);
        setOtpEmail(email);
        toast.success("OTP sent to your email");
        return true;
      }

      toast.error(data.message);
      return false;
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      return false;
    }
  };

  /* ================= OTP STEP 2 ================= */
  const verifyOtp = async (otp) => {
    try {
      const { data } = await api.post("/api/user/login-verify", {
        email: otpEmail,
        otp,
      });

      if (data.success) {
        localStorage.setItem("token", data.token);

        // 🔥 CRITICAL FIX
        api.defaults.headers.common.Authorization = `Bearer ${data.token}`;

        setToken(data.token);
        setOtpSent(false);

        toast.success("Login successful");
        navigate("/owner");

        return true;
      }

      toast.error(data.message);
      return false;
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      return false;
    }
  };

  /* ================= LOGOUT ================= */
  const logout = (redirect = true) => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsOwner(false);
    setOtpSent(false);
    setOtpEmail("");
    delete api.defaults.headers.common.Authorization;

    if (redirect) navigate("/login");
  };

  /* ================= INIT ================= */
  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      setToken(storedToken);
      api.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
    }

    fetchCars();
  }, []);

  /* ================= TOKEN SYNC (IMPORTANT) ================= */
  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      fetchUser();
    } else {
      delete api.defaults.headers.common.Authorization;
      setLoading(false);
    }
  }, [token]);

  /* ================= CONTEXT ================= */
  return (
    <AppContext.Provider
      value={{
        axios: api,

        user,
        token,
        isOwner,
        loading,

        cars,
        availableCars,

        location,
        setLocation,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,

        searchCars,

        otpSent,
        requestOtp,
        verifyOtp,

        fetchCars,
        logout,

        currency,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
