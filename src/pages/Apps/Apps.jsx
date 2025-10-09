import React, { useState, useEffect } from "react";
import { RiAppsFill } from "react-icons/ri";
import star from "../../assets/icon-ratings.png";
import { MdFileDownload } from "react-icons/md";
import useApp from "../../hooks/useApps";
import { Link } from "react-router";
import AppNotFoundError from "../Errors/AppNotFoundError";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

const Apps = () => {
  const { apps, loading, error } = useApp();
  const [search, setSearch] = useState("");
  const [filteredApps, setFilteredApps] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    setSearchLoading(true);

    const timer = setTimeout(() => {
      const term = search.trim().toLowerCase();
      const searched = term
        ? apps.filter((app) => app.title.toLowerCase().includes(term))
        : apps;
      setFilteredApps(searched);
      setSearchLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, apps]);

  const formatDownloads = (num) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
    return num.toString();
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <AppNotFoundError />;

  return (
    <div className="px-5 md:px-10">
      <div className="text-center my-10 flex flex-col gap-3">
        <h1 className="text-2xl flex items-center gap-2 justify-center">
          <span className="text-[#392F5A] font-bold text-xl md:text-2xl">
            Our All Applications
          </span>
          <RiAppsFill size={30} color="indigo" />
        </h1>
        <p className="text-gray-600">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 my-5">
        <h3 className="text-sm md:text-lg font-bold underline text-center md:text-left">
          (<span>{filteredApps.length}</span>) Apps Found
        </h3>

        <label className="flex items-center gap-2 border-2 border-purple-500 rounded-full px-4 py-2 w-full md:w-72 focus-within:ring-2 focus-within:ring-purple-400 transition-all duration-300">
          <svg
            className="h-5 w-5 text-purple-500 opacity-70"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            onChange={handleSearch}
            value={search}
            type="search"
            required
            placeholder="Search Apps Here"
            className="outline-none flex-1 bg-transparent text-purple-700 placeholder-purple-400 text-sm md:text-base"
          />
        </label>
      </div>

      {searchLoading ? (
        <LoadingSpinner />
      ) : filteredApps.length > 0 ? (
        // Apps Grid
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 cursor-pointer">
          {filteredApps.map((app) => (
            <Link
              key={app.id}
              to={`/appDetails/${app.id}`}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div
                className="bg-base-100 shadow-lg rounded-2xl overflow-hidden 
                transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-200"
              >
                <div className="overflow-hidden">
                  <img
                    src={app.image}
                    alt={app.name}
                    className="w-full p-3 rounded-2xl transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <h2 className="font-semibold text-lg text-gray-800">
                    {app.title}
                  </h2>
                  <div className="flex justify-between mt-2 text-sm">
                    <span className="bg-green-100 px-2 py-1 rounded flex items-center gap-1 text-green-700 font-medium">
                      <MdFileDownload /> {formatDownloads(app.downloads)}
                    </span>
                    <div className="bg-purple-100 px-2 py-1 rounded flex items-center gap-2 text-purple-700 font-medium">
                      {app.ratingAvg}
                      <img src={star} alt="star" className="h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        // search result not found
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold text-gray-500">
            ! No App Found 😕
          </h2>
          <p className="text-gray-400 mt-2">
            Try searching with a different name or keyword.
          </p>
          <div className="text-center">
            <button
              onClick={() => setSearch("")}
              className="btn mt-10 text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
                hover:scale-105 transform transition duration-300 shadow-md hover:shadow-xl"
            >
              All Apps
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Apps;
