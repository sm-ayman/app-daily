import React, { useState, useEffect } from "react";
import { getStoredApps, removeFromAppDB } from "../../utility/addToDB";
import useApp from "../../hooks/useApps";
import starIcon from "../../assets/icon-ratings.png";
import { MdFileDownload } from "react-icons/md";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { ToastContainer, toast } from "react-toastify";
import { FaSort } from "react-icons/fa";

const Installation = () => {
  const { apps, loading } = useApp();
  const [installedAppId, setInstalledAppId] = useState(getStoredApps());
  const [sortedInstalledApps, setSortedInstalledApps] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const installed = apps.filter((app) => installedAppId.includes(app.id));
    setSortedInstalledApps(installed);
  }, [apps, installedAppId]);

  const formatDownloads = (num) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
    return num.toString();
  };

  const handleUninstallBtn = (id) => {
    removeFromAppDB(id);
    toast.error(`App Uninstalled!`, {
      position: "top-center",
      autoClose: 1000,
    });
    setInstalledAppId((prev) => prev.filter((appId) => appId !== id));
    setSortedInstalledApps((prev) => prev.filter((app) => app.id !== id));
  };

  const handleSort = (order) => {
    const sorted = [...sortedInstalledApps].sort((a, b) =>
      order === "high-low"
        ? b.downloads - a.downloads
        : a.downloads - b.downloads
    );
    setSortedInstalledApps(sorted);
    setShowDropdown(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="md:px-15 px-2">
      <ToastContainer />
      <div className="text-center my-10 flex flex-col gap-3">
        <h1 className="text-2xl flex items-center gap-2 justify-center">
          <span className="text-[#392F5A] font-bold text-xl md:text-2xl">
            Your Installed Apps
          </span>
        </h1>
        <p className="text-gray-600">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 my-5 relative">
        <h3 className="text-sm md:text-lg font-bold underline text-center md:text-left">
          (<span>{sortedInstalledApps.length}</span>) Apps Found
        </h3>

        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="btn flex items-center gap-2"
          >
            <span>Sort By Downloads</span>
            <FaSort />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-indigo-600 rounded-lg shadow-md z-10">
              <button
                onClick={() => handleSort("high-low")}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                🔽 High → Low
              </button>
              <button
                onClick={() => handleSort("low-high")}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                🔼 Low → High
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {sortedInstalledApps.map((app) => (
          <div
            key={app.id}
            className="bg-white shadow-lg rounded-xl p-4 flex items-center justify-between transition duration-300 ease-in-out hover:shadow-xl"
          >
            <div className="flex items-center gap-4">
              <img
                src={app.image}
                alt={app.title}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-contain border border-gray-100"
              />
              <div className="flex flex-col">
                <h2 className="font-semibold text-base sm:text-lg text-gray-800">
                  {app.title}
                </h2>
                <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                  <span className="flex items-center gap-1">
                    <MdFileDownload className="text-indigo-500 h-4 w-4" />
                    {formatDownloads(app.downloads)}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={starIcon} alt="star" className="h-3 w-3" />
                    <span className="text-sm font-medium">{app.ratingAvg}</span>
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleUninstallBtn(app.id)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-4 rounded-lg shadow-md transition duration-150 ease-in-out whitespace-nowrap"
            >
              Uninstall
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;
