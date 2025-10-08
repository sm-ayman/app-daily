import React from "react";
import logo from "/logo.png";

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      {/* Spinner */}
      {/* <div className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-8 shadow-lg"></div> */}
      <img src={logo} alt="Logo" className="w-12 h-12  animate-spin" />
      {/* Loading Text */}
      <div className="flex items-center gap-2">
        <span className="md:text-4xl text-xl font-bold text-blue-600 animate-pulse mt-10">
          Loading...
        </span>
      </div>

      {/* Optional subtitle */}
      <p className="mt-4 text-gray-500 text-lg animate-pulse">
        Please wait while we load your apps
      </p>
    </div>
  );
};

export default LoadingSpinner;
