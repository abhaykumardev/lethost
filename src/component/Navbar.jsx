import React, { useState } from "react";
import { FaBars, FaServer } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="w-full bg-white fixed z-50 shadow">
      <div className="flex items-center justify-between px-6 sm:px-14 md:px24 py-4">
        <div className="flex items-center space-x-6">
          <div className="flex items-center gap-2">
            <FaServer className="text-purple-500 text-2xl"></FaServer>
            <span className="text-2xl font-bold text-shadow-gray-950">
              LetHost
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6 font-semibold text-shadow-gray-950 ml-6">
            <Link
              className={location.pathname === "/" ? "text-blue-900" : ""}
              to={"/"}
            >
              Home
            </Link>
            <Link
              className={
                location.pathname === "/hosting" ? "text-blue-900" : ""
              }
              to={"/hosting"}
            >
              Hosting
            </Link>
            <Link
              className={location.pathname === "/domain" ? "text-blue-900" : ""}
              to={"/domain"}
            >
              Domain
            </Link>
            <Link
              className={location.pathname === "/about" ? "text-blue-900" : ""}
              to={"/about"}
            >
              About
            </Link>
            <Link
              className={
                location.pathname === "/contact" ? "text-blue-900" : ""
              }
              to={"/contact"}
            >
              Contact
            </Link>
          </div>
        </div>

        {/* auth button */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            className="text-shadow-black font-semibold rounded cursor-pointer"
            to={"/auth"}
          >
            Login
          </Link>
          <Link
            className="px-6 py-2.5 bg-purple-600 text-white font-semibold rounded cursor-pointer"
            to={"/auth"}
          >
            Sign up
          </Link>
        </div>

        {/* mobile version */}
        <div className="md:hidden z-20">
          {showMenu ? (
            <FaXmark
              className="text-indigo-950 text-2xl cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            />
          ) : (
            <FaBars
              className="text-indigo-950 text-2xl cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            />
          )}
        </div>
      </div>

      {showMenu && (
        <div className="md:hidden flex flex-col items-center justify-center space-y-6 font-semibold text-white fixed w-64 h-screen bg-purple-400 top-0 right-0">
          <Link onClick={() => setShowMenu(!showMenu)} to={"/"}>
            Home
          </Link>
          <Link onClick={() => setShowMenu(!showMenu)} to={"/hosting"}>
            Hosting
          </Link>
          <Link onClick={() => setShowMenu(!showMenu)} to={"/domain"}>
            Domain
          </Link>
          <Link onClick={() => setShowMenu(!showMenu)} to={"/about"}>
            About
          </Link>
          <Link onClick={() => setShowMenu(!showMenu)} to={"/contact"}>
            Contact
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
