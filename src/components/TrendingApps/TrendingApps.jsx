import React from "react";
import { Link } from "react-router";
import { IoMdTrendingUp } from "react-icons/io";
import star from "../../assets/icon-ratings.png";
import { MdFileDownload } from "react-icons/md";
import useApp from "../../hooks/useApps";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const TrendingApps = () => {
  const { apps, loading, error } = useApp();
  console.log(apps);
  //   const apps = useLoaderData();
  const trendingApps = apps.slice(0, 8);

  const formatDownloads = (num) => {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1) + "M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(1) + "K";
    } else {
      return num.toString();
    }
  };

  if (loading) return <LoadingSpinner></LoadingSpinner>;
  if (error) return <PageNotFoundError />;

  return (
    <div className="md:px-15 px-5">
      {/* Header */}
      <div className="text-center my-10 flex flex-col gap-3">
        <h1 className="text-2xl flex items-center gap-2 justify-center">
          <span className="text-[#392F5A] font-bold text-xl md:text-2xl">
            Trending Apps
          </span>
          <IoMdTrendingUp size={30} color="indigo" />
        </h1>
        <p className="text-gray-600">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 cursor-pointer">
        {trendingApps.map((trending) => (
          <Link onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} to={`/appDetails/${trending.id}`}>
            <div
              key={trending.id}
              className="bg-base-100 shadow-lg rounded-2xl overflow-hidden 
            transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-200"
            >
              <div className="overflow-hidden">
                <img
                  src={trending.image}
                  alt={trending.name}
                  className="w-full p-3 rounded-2xl transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-lg text-gray-800">
                  {trending.title}
                </h2>
                <div className="flex justify-between mt-2 text-sm">
                  <span className="bg-green-100 px-2 py-1 rounded flex items-center gap-1 text-green-700 font-medium">
                    <MdFileDownload /> {formatDownloads(trending.downloads)}
                  </span>
                  <div className="bg-purple-100 px-2 py-1 rounded flex items-center gap-2 text-purple-700 font-medium">
                    {trending.ratingAvg}
                    <img src={star} alt="star" className="h-4" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Button */}
      <div className="text-center">
        <Link
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          to={"/apps"}
          className="btn mt-10 text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
          hover:scale-105 transform transition duration-300 shadow-md hover:shadow-xl"
        >
          See All Apps
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
