import React from "react";

const Title = ({ title, subtitle, align = "center" }) => {
  const alignmentClasses = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  return (
    <div
      className={`
        flex flex-col gap-2
        ${alignmentClasses[align]}
      `}
    >
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
        {title}
      </h1>

      {subtitle && (
        <p className="text-gray-600 text-sm md:text-base max-w-2xl">
          {subtitle}
        </p>
      )}

      {/* Accent line (optional modern touch) */}
      <span
        className={`
          mt-2 h-1 w-12 rounded-full
          bg-gradient-to-r from-blue-600 to-indigo-600
          ${align === "center" ? "mx-auto" : ""}
        `}
      />
    </div>
  );
};

export default Title;
