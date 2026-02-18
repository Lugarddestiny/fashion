import React from "react";

const Header = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-8">
      <h2 className="text-4xl font-light text-gray-900 mb-4">{title}</h2>
      {subtitle && <p className="text-gray-600 max-w-md mx-auto">{subtitle}</p>}
      <div className="h-px w-12 bg-gray-300 mx-auto mt-8"></div>
    </div>
  );
};

export default Header;
