import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-black to-gray-950 text-gray-300 py-12 px-6 overflow-hidden">

      {/* Glowing Animated Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-600 opacity-20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>

      {/* Flex Container */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">

        {/* Brand */}
        <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-700 pb-6 md:pb-0 pr-0 md:pr-6 transition-all hover:scale-105 duration-300">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse mb-2">
            HASSU STORES
          </h2>
          <p className="text-gray-400 text-sm">
            Serving tasty fast food with a modern twist. Burgers, tacos, shakes & more!
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-700 pb-6 md:pb-0 pr-0 md:pr-6 transition-all hover:scale-105 duration-300">
          <h3 className="text-lg font-semibold text-white mb-2 border-b border-pink-500 inline-block pb-1">
            Quick Links
          </h3>
          <div className="flex flex-col space-y-2 text-gray-400">
            {["Home", "Menu", "Specials", "About", "Contact"].map((item, i) => (
              <a
                key={i}
                href="#"
                className="relative group hover:text-white transition duration-300"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="flex-1 transition-all hover:scale-105 duration-300">
          <h3 className="text-lg font-semibold text-white mb-2 border-b border-purple-500 inline-block pb-1">
            Newsletter
          </h3>
          <p className="text-gray-400 mb-4">
            Subscribe for latest updates, offers, and special menus.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email"
              className="flex-1 px-3 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-300"
            />
            <button className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:scale-110 hover:shadow-lg transition duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400 hover:text-white transition duration-300">
        © {new Date().getFullYear()} HASSU STORES — Taste & Quality, Always.
      </div>
    </footer>
  );
};

export default Footer;