import React from "react";
import { Link, useLocation } from "react-router";
import logo from "../../assets/logo.png";
import { FaAppStore, FaGithub, FaHome } from "react-icons/fa";
import { MdOutlineInstallMobile } from "react-icons/md";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? " font-semibold border-b-2 border-indigo-600"
      : "text-gray-600";

  const links = (
    <>
      <li>
        <Link to="/" className={`flex items-center gap-2 ${isActive("/")}`}>
          <FaHome />
          <span>Home</span>
        </Link>
      </li>
      <li>
        <Link
          to="/apps"
          className={`flex items-center gap-2 ${isActive("/apps")}`}
        >
          <FaAppStore />
          <span>Apps</span>
        </Link>
      </li>
      <li>
        <Link
          to="/installation"
          className={`flex items-center gap-2 ${isActive("/installation")}`}
        >
          <MdOutlineInstallMobile />
          <span>Installation</span>
        </Link>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm fixed top-0 left-0 right-0 z-50 px-4 md:py-3 md:px-15">
      <div className="navbar-start">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="appDaily logo" className="h-10 md:h-12" />
          <h1 className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            appDaily
          </h1>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-lg menu-horizontal px-1 gap-2">{links}</ul>
      </div>

      <div className="navbar-end">
        <Link
          to="https://github.com/sm-ayman"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2 md:px-6 md:py-3 rounded-md text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 duration-200"
        >
          <FaGithub size={20} />
          <span>Contribute</span>
        </Link>

        <div className="dropdown dropdown-end lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
