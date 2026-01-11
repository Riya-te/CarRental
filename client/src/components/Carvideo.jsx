import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CarVideo = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div
      className="
        relative w-full h-[85vh] overflow-hidden
        shadow-2xl group
      "
    >
      {/* Video */}
      <video
        className="
          absolute inset-0 w-full h-full object-cover
          transition-transform duration-[2000ms]
          scale-105 group-hover:scale-110
        "
        src="/car_video.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Premium Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 via-transparent to-purple-600/30" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-6">
        <div className="animate-heroFade">
          
          {/* Clickable Title */}
          <h1
            onClick={() => navigate("/cars")}
            className="
              cursor-pointer
              text-6xl md:text-7xl font-extrabold tracking-tight
              bg-gradient-to-r from-white via-blue-200 to-white
              bg-clip-text text-transparent
              drop-shadow-2xl
              transition-all duration-500
              hover:scale-105 hover:text-white
            "
          >
            Drive Luxury
          </h1>

          {/* Divider */}
          <div className="mx-auto mt-5 mb-6 w-24 h-[3px] rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          {/* Subtitle */}
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
            Premium cars · Seamless booking · Elite experience
          </p>

          {/* CTA Button */}
          <button
            onClick={() => navigate("/cars")}
            className="
              mt-10 px-10 py-4 rounded-full text-lg font-bold
              bg-gradient-to-r from-blue-600 to-purple-600
              shadow-lg hover:shadow-2xl
              transition-all duration-500
              hover:scale-110
            "
          >
            Explore Cars
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarVideo;
