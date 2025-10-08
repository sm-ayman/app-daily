import React from "react";
import { Link } from "react-router";
import googlePlay from "../../assets/playstore.png";
import appStore from "../../assets/appstore.png";
import heroImg from "../../assets/hero.png";
import Stats from "../Stats/Stats";
import useApp from "../../hooks/useApps";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const Hero = () => {
  const { loading } = useApp();
  if (loading) return <LoadingSpinner></LoadingSpinner>;
  return (
    <div>
      <div className="text-center pt-20 pb-20 space-y-6">
        <h1 className="md:text-6xl text-2xl font-extrabold leading-tight">
          <span className="text-[#18181B]">We Build</span>
          <br />
          <span className="text-[#632EE3]">Productive</span>{" "}
          <span className="text-[#392F5A]">Apps</span>
        </h1>
        <p className="md:max-w-4xl mx-auto text-gray-600 text-sm md:text-lg">
          At <span className="italic font-bold">appDaily</span>, we craft
          innovative apps designed to make everyday life simpler, smarter, and
          more exciting.Our goal is to turn your ideas into digital experiences
          that truly make an impact.
        </p>
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <Link
            to={"https://play.google.com/store/"}
            className="btn btn-soft bg-white md:p-7 rounded-md shadow"
          >
            <img src={googlePlay} alt="" className="md:h-10 h-5" />
            <span>Google Play</span>
          </Link>
          <Link
            to={"https://www.apple.com/app-store/"}
            className="btn btn-soft bg-white md:p-7 rounded-md shadow"
          >
            <img src={appStore} alt="" className="md:h-10 h-5" />
            <span>App Store</span>
          </Link>
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex justify-center">
          <img src={heroImg} alt="" />
        </div>
        {/* stats */}
        <Stats></Stats>
      </div>
    </div>
  );
};

export default Hero;
