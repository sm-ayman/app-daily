import React from "react";
import pageError from "../../assets/error-404.png";
import { Link } from "react-router";
const PageNotFoundError = () => {
  return (
    <div className="my-20">
      <div className="flex justify-center">
        {" "}
        <img src={pageError} alt="" className="h-80" />
      </div>
      <div className="text-center my-5">
        <h1 className="text-2xl font-semibold">OPPS!! APP NOT FOUND</h1>
        <p className="text-gray-500">
          The App you are requesting is not found on our system. please try
          another apps
        </p>
      </div>
      <div className="text-center">
        <Link
          to={"/apps"}
          className="btn  text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
          hover:scale-105 transform transition duration-300 shadow-md hover:shadow-xl"
        >
          Go Back
        </Link>
      </div>
    </div>
  );
};

export default PageNotFoundError;
