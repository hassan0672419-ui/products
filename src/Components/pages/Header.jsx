import React, { useState } from "react";

const Header = ({ setSearch }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200 shadow-sm transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 bg-clip-text text-transparent animate-pulse">
         HW-Bites
        </h1>

        {/* Search Bar */}
        <div className="hidden md:flex items-center w-1/3 relative group">
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition-all duration-300 group-hover:shadow-md"
          />
          <svg
            className="w-5 h-5 absolute left-4 text-gray-400 group-hover:text-purple-500 transition"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M16 10a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
          {["Home", "Shop", "About", "Contact"].map((item, i) => (
            <a
              key={i}
              href="#"
              className="relative group hover:text-purple-600 transition"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center space-x-4">

          <button className="hidden md:block bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-full hover:scale-105 transition duration-300 shadow-md">
            Login
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg animate-fadeIn">
          <div className="flex flex-col p-4 space-y-3">
            {["Home", "Shop", "About", "Contact"].map((item, i) => (
              <a key={i} href="#" className="hover:text-purple-600 transition">
                {item}
              </a>
            ))}

            <input
              type="text"
              placeholder="Search..."
              onChange={(e) => setSearch(e.target.value)}
              className="mt-2 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2 rounded-full">
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;