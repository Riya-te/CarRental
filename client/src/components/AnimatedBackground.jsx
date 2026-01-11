import React, { useEffect } from "react";

const AnimatedBackground = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;

      document.documentElement.style.setProperty("--x", `${x}px`);
      document.documentElement.style.setProperty("--y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base Light Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]" />

      {/* Soft Animated Gradient */}
      <div className="absolute inset-0 animate-gradient bg-[length:300%_300%] bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-cyan-400/20" />

      {/* Luxury Floating Orbs */}
      <div className="orb orb-light-1" />
      <div className="orb orb-light-2" />
      <div className="orb orb-light-3" />
    </div>
  );
};

export default AnimatedBackground;
