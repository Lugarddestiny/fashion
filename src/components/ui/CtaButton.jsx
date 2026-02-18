import React from "react";
import { ChevronRight, ArrowRight } from "lucide-react";

const CTAButton = ({
  text,
  variant = "black",
  pill = true,
  url,
  onClick,
  size = "medium",
  icon = "arrow",
  fullWidth = false,
}) => {
  // Variant styles
  const variants = {
    black: "bg-black text-white hover:bg-gray-800 active:bg-gray-900",
    red: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
    ghost:
      "bg-white text-black border border-gray-300 hover:border-gray-400 hover:bg-gray-50",
    outline:
      "bg-transparent text-black border-2 border-black hover:bg-black hover:text-white",
    white: "bg-white text-black hover:bg-gray-100 active:bg-gray-200",
    gradient:
      "bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-700 hover:to-red-600",
  };

  // Size styles
  const sizes = {
    small: "px-6 py-2.5 text-sm",
    medium: "px-8 py-3.5 text-sm",
    large: "px-10 py-4 text-base",
  };

  // Icon component
  const IconComponent = icon === "arrow" ? ArrowRight : ChevronRight;

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    } else if (url) {
      window.location.href = url;
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        group relative inline-flex items-center justify-center
        font-medium uppercase tracking-wider
        transition-all duration-300 ease-out
        ${variants[variant]}
        ${sizes[size]}
        ${pill ? "rounded-full" : "rounded-lg"}
        ${fullWidth ? "w-full" : ""}
        overflow-hidden
        hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]
      `}
    >
      {/* Hover background effect */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />

      {/* Shine effect on hover */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
        translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
      />

      {/* Button content */}
      <span className="relative flex items-center justify-center gap-2.5">
        {text}
        <IconComponent
          size={size === "small" ? 14 : 16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </button>
  );
};

export default CTAButton;
