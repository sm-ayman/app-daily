import React from "react";
import { FaDownload, FaStar } from "react-icons/fa";
import { SiGoogleplay } from "react-icons/si";

const Stats = () => {
  const stats = [
    {
      icon: <FaDownload size={28} />,
      value: "29.6M",
      title: "Total Downloads",
      desc: "21% more than last month",
    },
    {
      icon: <FaStar size={28} />,
      value: "906K",
      title: "Total Reviews",
      desc: "46% more than last month",
    },
    {
      icon: <SiGoogleplay size={28} />,
      value: "132+",
      title: "Active Apps",
      desc: "31 more will Launch",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-purple-600 to-purple-500 text-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Trusted by Millions, Built for You
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-2">
              <p className="text-white/90 font-semibold">{stat.title}</p>
              <div className="flex items-center gap-2 text-2xl md:text-3xl font-extrabold">
                <span>{stat.value}</span>
                <span className="text-white ms-2">{stat.icon}</span>
              </div>

              <p className="text-white/70 text-sm">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
