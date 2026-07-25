import React from "react";
import { Search, User, ChevronDown } from "lucide-react";
import logo from "../assets/image/logo.png";
import { NavLink } from "react-router-dom";

const menus = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "New Arrivals", path: "/new-arrivals" },
  { id: 3, name: "Best Sellers", path: "/best-sellers" },
  { id: 4, name: "Product", path: "/product", dropdown: true },
  { id: 5, name: "Promotion", path: "/promotion" },
];

const Header = () => {
  return (
    <header className="absolute top-0 left-0  z-50 w-[100%]">
      <nav className=" mx-auto rounded-sm bg-white/80 backdrop-blur-md shadow-lg px-10 flex items-center justify-between ">
        
       
        <div className="flex items-center gap-2 ml-[10%] ">
          <img 
            src={logo} 
            alt="Logo" 
            className="w-[150px] h-auto object-contain hover:scale-105 transition-transform duration-300" 
          />
        </div>
        <ul className="hidden lg:flex items-center gap-10 text-[18px] font-medium">
            {menus.map((menu) => (
              <li key={menu.id}>
                <NavLink
                  to={menu.path}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1 pb-2 transition-all duration-300
                    after:absolute after:left-0 after:bottom-0 after:h-[2px]
                    after:rounded-full after:bg-gradient-to-r after:from-pink-500 after:to-purple-500
                    after:transition-all after:duration-300
                    ${
                      isActive
                        ? "text-pink-600 after:w-full"
                        : "text-gray-700 hover:text-pink-600 after:w-0 hover:after:w-full"
                    }`
                  }
                >
                  {menu.name}
                  {menu.dropdown && <ChevronDown size={16} />}
                </NavLink>
              </li>
            ))}
          </ul>

        {/* Icons */}
        <div className="flex items-center gap-5 mr-[10%]">
          <div className="relative">
            <Search className="cursor-pointer text-gray-700 hover:text-pink-600 transition-colors" size={20} />
          </div>
          <User className="cursor-pointer text-gray-700 hover:text-pink-600 transition-colors" size={20} />
        </div>
      </nav>
    </header>
  );
};

export default Header;