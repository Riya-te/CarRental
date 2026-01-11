import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import SideBar from "../../components/owner/SideBar";
import NavbarOwner from "../../components/owner/NavbarOwner";
import { useAppContext } from "../../context/AppContext";

const Layout = () => {
  const navigate = useNavigate();

  const { user, isOwner, loading } = useAppContext();

  useEffect(() => {
    // wait until auth state is loaded
    if (loading) return;

    // redirect if not owner
    if (!user || !isOwner) {
      navigate("/", { replace: true });
      return;
    }

    // show welcome toast once per session
    const hasWelcomed = sessionStorage.getItem("ownerWelcomed");

    if (!hasWelcomed && user?.name) {
      toast.success(`Welcome back, ${user.name} 👋`, {
        position: "top-right",
        autoClose: 2500,
        pauseOnHover: true,
      });

      sessionStorage.setItem("ownerWelcomed", "true");
    }
  }, [user, isOwner, loading, navigate]);

  // Optional loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <NavbarOwner />

      {/* Body */}
      <div className="flex flex-1">
        <SideBar />
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
