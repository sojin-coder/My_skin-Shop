import React from "react";
import logo from "../assets/image/logo.png";
import { Send } from "lucide-react";

const quickLinks = [
  "New Products",
  "Serums and lotions",
  "Skin type",
  "Skincare Article",
];

const customerService = [
  "Contact",
  "Transportation",
  "Exchange Policy",
  "FAQ",
];

const Footer = () => {
  return (
    <footer className="bg-[#7D2877] text-white mt-20">
      {/* Top */}
      <div className="ml-[10%] mr-[10%] mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <div className="flex items-center gap-4 mb-5">
            <img src={logo} alt="logo" className="w-40" />

            <h2 className="text-3xl font-bold uppercase">
              MY SKIN
            </h2>
          </div>

          <p className="text-gray-200 leading-7">
            MySkin is a leading skincare brand offering
            high-quality, safe, and highly effective
            products for your skin.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-5">
            Quick Links
          </h3>

          <ul className="space-y-4 text-gray-200">
            {quickLinks.map((item, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-pink-300 duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-semibold text-lg mb-5">
            Customer Service
          </h3>

          <ul className="space-y-4 text-gray-200">
            {customerService.map((item, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-pink-300 duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-5">
            Latest News
          </h3>

          <p className="text-gray-200 mb-6 leading-6">
            Sign up to be the first to receive news
            about discounts and new products.
          </p>

          <div className="flex items-center">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 h-11 rounded-full bg-transparent border border-purple-400 px-4 outline-none placeholder:text-gray-300"
            />

            <button className="ml-3 w-11 h-11 rounded-full bg-purple-500 hover:bg-purple-600 duration-300 flex items-center justify-center">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-[#650062] py-5">
        <p className="text-center text-gray-200">
          © 2026 MySkin Cambodia. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;