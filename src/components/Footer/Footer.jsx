import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white py-20 px-6 md:px-20 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold tracking-wide">appDaily</h1>
          <p className="text-sm mt-2 opacity-80">
            Explore, rate, and discover essential apps for everyone.
          </p>
        </div>

        <div className="flex gap-5 text-2xl">
          <a
            href="https://github.com/sm-ayman"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-110 hover:text-gray-200 duration-200"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/sultan-md-ayman/"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-110 hover:text-gray-200 duration-200"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.facebook.com/smayman98/"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-110 hover:text-gray-200 duration-200"
          >
            <FaFacebook />
          </a>
          <a
            href="mailto:sultanmdayman@gmail.com"
            className="hover:scale-110 hover:text-gray-200 duration-200"
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Right: Navigation Links */}
        <div className="text-center md:text-right space-y-2">
          <p className="text-sm opacity-80">
            <a href="/" className="hover:underline">
              Home
            </a>{" "}
            |{" "}
            <a href="/apps" className="hover:underline">
              Apps
            </a>{" "}
            |{" "}
            <a href="/installation" className="hover:underline">
              Installation
            </a>
          </p>
          <p className="text-xs opacity-70">
            © {new Date().getFullYear()} appDaily. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
