import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#3b2b1a]/60 via-[#2c1f10]/50 to-[#3b2b1a]/60 backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center ">
          <Link to="/">
            <img
              src="https://lundary.vercel.app/companylogo.png"
              alt="Akoya Logo"
              className="w-28 h-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Menu (visible from lg:1024px and up) */}
        <ul className="hidden lg:flex items-center gap-8 text-gray-200 font-semibold tracking-wide text-sm">
          <li>
            <Link to="/" className="hover:text-yellow-400 transition duration-300">
              HOME
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-yellow-400 transition duration-300">
              SERVICES
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-400 transition duration-300">
              ABOUT
            </Link>
          </li>
          <li>
            <Link to="/vision" className="hover:text-yellow-400 transition duration-300">
              VISION & MISSION
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-yellow-400 transition duration-300">
              CONTACT
            </Link>
          </li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center space-x-3">
          <button className="px-4 py-2 rounded-full border border-white/30 text-white hover:bg-white/10 transition duration-300">
            العربية
          </button>

          <Link to="/login">
            <button className="px-4 py-2 rounded-full border border-white/30 text-white hover:bg-white/10 transition duration-300">
              Client Login
            </button>
          </Link>

          <Link to="/booknow">
            <button className="px-5 py-2 rounded-full bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition duration-300 shadow-md">
              Book Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Icon (only below 1024px) */}
        <div
          className="lg:hidden text-white text-2xl cursor-pointer transition-transform duration-300"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </div>
      </div>

      {/* Mobile Fullscreen Menu (only visible below lg breakpoint) */}
      <div
  className={` h-[500px] mt-20 lg:hidden fixed inset-0 z-40 flex items-center justify-center bg-black-900/60 backdrop-blur-md transition-all duration-500 ease-in-out transform ${
    menuOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 "
  }`}
>

        <div className="  w-[90%] h-full flex flex-col  bg-black/80 border-t border-white/20 shadow-2xl p-8 space-y-8 text-gray-200 font-semibold tracking-wide transition-all duration-500 ease-in-out transform ">
          {/* Menu Links */}
          <ul className="flex flex-col   space-y-10 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-yellow-400 transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-yellow-400 transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-yellow-400 transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/vision"
                className="hover:text-yellow-400 transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Vision & Mission
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-yellow-400 transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Buttons */}
          <div className="flex flex-col items-center gap-4 w-full mt-6 px-4">
            <Link to="/login" onClick={() => setMenuOpen(false)} className="w-full">
              <button className="w-full py-3 rounded-xl border border-yellow-600 text-white hover:bg-yellow-500/10 transition duration-300 font-medium">
                Client Login
              </button>
            </Link>

            <Link to="/booknow" onClick={() => setMenuOpen(false)} className="w-full">
              <button className="w-full py-3 rounded-xl bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition duration-300 shadow-md">
                Book Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
