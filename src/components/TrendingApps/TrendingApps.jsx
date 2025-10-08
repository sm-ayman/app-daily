import React from "react";
import { Link, useLoaderData } from "react-router";
import { IoMdTrendingUp } from "react-icons/io";
import star from "../../assets/icon-ratings.png";
import { MdFileDownload } from "react-icons/md";

const TrendingApps = () => {
  const apps = useLoaderData();
  const trendingApps = apps.slice(0, 8);
//   console.log(trendingApps);

  const formatDownloads = (num) => {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1) + "M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(1) + "K";
    } else {
      return num.toString();
    }
  };

  return (
    <div className="md:px-15 px-5">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {trendingApps.map((trending) => (
          <div
            key={trending.id}
            className="bg-base-100 shadow-xl rounded-2xl overflow-hidden"
          >
            <img
              src={trending.image}
              alt={trending.name}
              className="w-full p-3 rounded-2xl"
            />
            <div className="p-4">
              <h2 className="font-semibold text-lg">{trending.title}</h2>
              <div className="flex justify-between mt-2 text-sm">
                <span className="bg-green-100 px-2 py-1 rounded flex items-center gap-1">
                  <MdFileDownload /> {formatDownloads(trending.downloads)}
                </span>
                <div className="bg-purple-100 px-2 py-1 rounded flex items-center gap-2">
                  {trending.ratingAvg}
                  <img src={star} alt="" className="h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <Link
          to={"/apps"}
          className="btn mt-10 text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
    hover:scale-105 transform transition duration-200"
        >
          See All Apps
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
