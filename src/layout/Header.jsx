import React, { useEffect, useState } from "react";
import {
  Search,
  ChevronDown,
  ShoppingCart,
  Menu,
  X,
  LogIn,
  UserPlus,
  PhoneCall,
  Heart,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const menus = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "New Arrivals",
    path: "/new-arrivals",
  },
  {
    id: 3,
    name: "Best Sellers",
    path: "/best-sellers",
  },
  {
    id: 4,
    name: "Product",
    dropdown: true,
    submenus: [
      {
        name: "Skincare",
        path: "/product",
      },
      {
        name: "Makeup",
        path: "/product/make_up",
      },
      {
        name: "Fragrances",
        path: "/product/fragrances",
      },
      {
        name: "Haircare",
        path: "/product/haircare",
      },
    ],
  },
  {
    id: 5,
    name: "Promotion",
    path: "/promotion",
  },
];

const Header = () => {
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProductOpen(false);
    setProductOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".product-dropdown")) {
        setProductOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isProductActive = menus
    .find((menu) => menu.name === "Product")
    ?.submenus?.some((submenu) =>
      location.pathname.startsWith(submenu.path)
    );

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchValue.trim()) return;

    console.log("Search:", searchValue);
  };

  // Shared style for plain icon buttons (no circle)
  const plainIcon =
    "relative flex items-center justify-center p-1 text-gray-700 hover:text-purple-700 hover:scale-110 transition-all duration-300";

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm pt-5 pb-4">
        <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 xl:gap-10 h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center flex-shrink-0">
            <img
              src="/image/logo.jpg"
              alt="Logo"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </NavLink>

          {/* =========================
              DESKTOP MENU
          ========================= */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-12 text-[17px] font-medium">
            {menus.map((menu) => (
              <li
                key={menu.id}
                className={`relative ${
                  menu.dropdown ? "product-dropdown" : ""
                }`}
              >
                {/* NORMAL MENU */}
                {!menu.dropdown && (
                  <NavLink
                    to={menu.path}
                    className={({ isActive }) =>
                      `relative flex items-center pb-2 transition-all duration-300
                      after:absolute
                      after:left-0
                      after:bottom-0
                      after:h-[2px]
                      after:rounded-full
                      after:bg-gradient-to-r
                      after:from-purple-300
                      after:to-purple-500
                      after:transition-all
                      after:duration-300
                      ${
                        isActive
                          ? "text-purple-500 after:w-full"
                          : "text-gray-700 hover:text-purple-500 after:w-0 hover:after:w-full"
                      }`
                    }
                  >
                    {menu.name}
                  </NavLink>
                )}

                {/* PRODUCT BUTTON */}
                {menu.dropdown && (
                  <>
                    <button
                      type="button"
                      onClick={() => setProductOpen((prev) => !prev)}
                      className={`relative flex items-center gap-1 pb-2 transition-all duration-300
                        after:absolute
                        after:left-0
                        after:bottom-0
                        after:h-[2px]
                        after:rounded-full
                        after:bg-gradient-to-r
                        after:from-purple-300
                        after:to-purple-500
                        after:transition-all
                        after:duration-300
                        ${
                          isProductActive || productOpen
                            ? "text-purple-500 after:w-full"
                            : "text-gray-700 hover:text-purple-500 after:w-0 hover:after:w-full"
                        }`}
                    >
                      {menu.name}

                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          productOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* PRODUCT DROPDOWN */}
                    <div
                      className={`absolute left-0 top-full mt-3 w-56 rounded-2xl bg-white shadow-xl border border-gray-100 py-2 overflow-hidden transition-all duration-300 origin-top
                        ${
                          productOpen
                            ? "opacity-100 visible translate-y-0"
                            : "opacity-0 invisible -translate-y-2"
                        }`}
                    >
                      <div className="px-5 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">
                          Shop By Country
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          Choose your favorite products
                        </p>
                      </div>

                      {menu.submenus.map((submenu) => (
                        <NavLink
                          key={submenu.name}
                          to={submenu.path}
                          onClick={() => setProductOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center px-5 py-3 text-[15px] transition-all duration-200
                            ${
                              isActive
                                ? "bg-purple-50 text-purple-500 font-medium pl-6"
                                : "text-gray-700 hover:bg-purple-50 hover:text-purple-500 hover:pl-6"
                            }`
                          }
                        >
                          {submenu.name}
                        </NavLink>
                      ))}
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          {/* =========================
              RIGHT ICONS (DESKTOP)
          ========================= */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {/* Search box */}
            <form onSubmit={handleSearch} className="relative w-40 xl:w-72">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search products..."
                className="w-full h-11 pl-11 pr-4 rounded-lg border border-gray-300 bg-white text-gray-700 text-[15px] outline-none focus:border-purple-700 transition-all duration-300"
              />
            </form>

            {/* Contact */}
            <NavLink to="/contact" className={plainIcon} aria-label="Contact">
              <PhoneCall size={24} strokeWidth={1.8} />
            </NavLink>

            {/* Favorite */}
            <NavLink
              to="/favorites"
              className={plainIcon}
              aria-label="Favorites"
            >
              <Heart size={24} strokeWidth={1.8} />

              <span className="absolute -top-1 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-pink-600 text-white text-[10px] font-semibold">
                0
              </span>
            </NavLink>

            {/* Cart */}
            <NavLink to="/cart" className={plainIcon} aria-label="Shopping cart">
              <ShoppingCart size={24} strokeWidth={1.8} />

              <span className="absolute -top-1 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-pink-600 text-white text-[10px] font-semibold">
                0
              </span>
            </NavLink>
          </div>

          {/* =========================
              MOBILE BUTTONS
          ========================= */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Mobile Favorite */}
            <NavLink
              to="/favorites"
              className="relative p-2 text-purple-700"
              aria-label="Favorites"
            >
              <Heart size={24} />

              <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-pink-600 text-white text-[9px]">
                0
              </span>
            </NavLink>

            {/* Mobile Cart */}
            <NavLink
              to="/cart"
              className="relative p-2 text-purple-700"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} />

              <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-pink-600 text-white text-[9px]">
                0
              </span>
            </NavLink>

            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 text-gray-700 hover:text-purple-500 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* =========================
            MOBILE MENU
        ========================= */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 border-t border-gray-100 ${
            mobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white px-5 py-5 space-y-2">
            {/* Search Mobile */}
            <form onSubmit={handleSearch} className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search products..."
                className="w-full h-11 pl-11 pr-4 rounded-xl border border-gray-300 bg-white text-gray-700 outline-none focus:border-purple-700 transition-all"
              />
            </form>

            {/* Mobile Menus */}
            {menus.map((menu) => (
              <div key={menu.id}>
                {!menu.dropdown && (
                  <NavLink
                    to={menu.path}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-purple-50 text-purple-500 font-medium"
                          : "text-gray-700 hover:bg-purple-50 hover:text-purple-500"
                      }`
                    }
                  >
                    {menu.name}
                  </NavLink>
                )}

                {/* Mobile Product */}
                {menu.dropdown && (
                  <>
                    <button
                      type="button"
                      onClick={() => setMobileProductOpen((prev) => !prev)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                        isProductActive
                          ? "bg-purple-50 text-purple-500"
                          : "text-gray-700 hover:bg-purple-50 hover:text-purple-500"
                      }`}
                    >
                      <span>Product</span>

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileProductOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Mobile Submenu */}
                    <div
                      className={`ml-4 overflow-hidden transition-all duration-300 ${
                        mobileProductOpen ? "max-h-60 mt-1" : "max-h-0"
                      }`}
                    >
                      {menu.submenus.map((submenu) => (
                        <NavLink
                          key={submenu.name}
                          to={submenu.path}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm rounded-lg transition-colors ${
                              isActive
                                ? "text-purple-500 bg-purple-50"
                                : "text-gray-600 hover:text-purple-500 hover:bg-purple-50"
                            }`
                          }
                        >
                          {submenu.name}
                        </NavLink>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            {/* Mobile Contact + Account */}
            <div className="pt-3 mt-3 border-t border-gray-100">
              <NavLink
                to="/contact"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
              >
                <PhoneCall size={19} />
                Contact
              </NavLink>

              <NavLink
                to="/login"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
              >
                <LogIn size={19} />
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-500"
              >
                <UserPlus size={19} />
                Register
              </NavLink>
            </div>
          </div>
        </div>
      </header>

    </>
  );
};

export default Header;


