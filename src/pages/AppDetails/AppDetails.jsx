import React from "react";
import { useParams } from "react-router";
import useApp from "../../hooks/useApps";
import { MdFileDownload } from "react-icons/md";
import starIcon from "../../assets/icon-ratings.png";
import reviewIcon from "../../assets/icon-review.png";
import AppNotFoundError from "../Errors/AppNotFoundError";
import { ToastContainer, toast } from "react-toastify";

const AppDetails = () => {
  const { id } = useParams();
  const { apps } = useApp();
  const app = apps.find((a) => a.id === parseInt(id));

  const formatDownloads = (num) => {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1) + "M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(1) + "K";
    } else {
      return num.toString();
    }
  };

  const installBtnHandler = (app) => {
    toast.success(`${app.title} Installed Successfully!`, {
      position: "top-center",
      autoClose: 3000,
      theme: "light",
    });
  };

  if (!app) return <AppNotFoundError />;

  return (
    <div className="max-w-7xl mx-auto p-5 md:p-10 my-5">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 p-6 rounded-2xl shadow-sm">
        <img
          src={app.image}
          alt={app.title}
          className="w-40 h-40 md:w-60 md:h-60 rounded-2xl object-contain"
        />

        <div className="flex-1">
          <h1 className="text-2xl md:text-4xl font-bold text-[#392F5A]">
            {app.title}
          </h1>
          <p className="mt-1 text-indigo-600 pt-3">
            Developed by{" "}
            <span className="font-semibold">{app.companyName}</span>
          </p>
          <div className="my-5 border-b border-purple-400"></div>

          <div className="flex flex-col md:flex-row gap-6 text-center md:text-left">
            <div>
              <p className="text-lg font-bold">
                {formatDownloads(app.downloads)}
              </p>
              <div className="flex items-center justify-center md:justify-start gap-1 text-indigo-600">
                <MdFileDownload />
                <span className="text-lg">Downloads</span>
              </div>
            </div>
            <div>
              <p className="text-lg font-bold">{app.ratingAvg}</p>
              <div className="flex items-center justify-center md:justify-start gap-1 text-indigo-600">
                <img src={starIcon} alt="star" className="h-5" />
                <span className="text-lg">Average Ratings</span>
              </div>
            </div>
            <div>
              <p className="text-lg font-bold">{app.reviews}</p>
              <div className="flex items-center justify-center md:justify-start gap-1 text-indigo-600">
                <img src={reviewIcon} alt="review" className="h-5" />
                <span className="text-lg">Total Reviews</span>
              </div>
            </div>
          </div>

          {/* Install Button */}
          <button
            onClick={() => installBtnHandler(app)}
            className="relative overflow-hidden cursor-pointer mt-6 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105"
          >
            Install Now ({app.size}MB)
            <span className="absolute top-0 left-0 w-1/2 h-full bg-white opacity-20 transform -skew-x-12 animate-shine"></span>
          </button>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
