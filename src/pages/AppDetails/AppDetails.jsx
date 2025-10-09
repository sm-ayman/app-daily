import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useApp from "../../hooks/useApps";
import { MdFileDownload } from "react-icons/md";
import starIcon from "../../assets/icon-ratings.png";
import reviewIcon from "../../assets/icon-review.png";
import AppNotFoundError from "../Errors/AppNotFoundError";
import { ToastContainer, toast } from "react-toastify";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { addToAppDB, getStoredApps } from "../../utility/addToDB";

const AppDetails = () => {
  const { id } = useParams();
  const { apps } = useApp();
  const app = apps.find((a) => a.id === parseInt(id));

  const [isInstalled, setIsInstalled] = useState(false);

  const formatDownloads = (num) => {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1) + "M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(1) + "K";
    } else {
      return num.toString();
    }
  };

  useEffect(() => {
    const installedApps = getStoredApps();
    if (installedApps.includes(app?.id)) {
      setIsInstalled(true);
    }
  }, [app]);

  const installBtnHandler = (app) => {
    toast.success(`${app.title} Installed Successfully!`, {
      position: "top-center",
      autoClose: 1000,
      theme: "light",
    });
    setIsInstalled(true);
    addToAppDB(app.id);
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

          {/* install-btn */}
          <div className="flex md:justify-start justify-center">
            <button
              onClick={() => installBtnHandler(app)}
              disabled={isInstalled}
              className={`relative overflow-hidden cursor-pointer mt-6 px-6 py-3 font-semibold rounded-lg shadow-md transition transform hover:scale-105 
      ${
        isInstalled
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-green-500 text-white hover:shadow-xl"
      }`}
            >
              {isInstalled ? "Installed" : `Install Now (${app.size}MB)`}
              {!isInstalled && (
                <span className="absolute top-0 left-0 w-1/2 h-full bg-white opacity-20 transform -skew-x-12 animate-shine"></span>
              )}
            </button>
          </div>
          <ToastContainer />
        </div>
      </div>
      {/* review-chart */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-[#392F5A] mb-6 text-center md:text-left">
          Ratings
        </h2>

        <div className="w-full">
          <div className="h-[220px] sm:h-[300px] md:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={[...app.ratings].reverse()}
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: "#4f46e5", fontSize: 12 }}
                  width={60}
                />
                <XAxis
                  type="number"
                  tick={{ fill: "#4f46e5", fontSize: 12 }}
                  domain={[0, "dataMax + 10"]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="#f59e0b"
                  barSize={18}
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-[#392F5A] mb-6 text-center md:text-left">
          Description
        </h2>
        <p>{app.description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
