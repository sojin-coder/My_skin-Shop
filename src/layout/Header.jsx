
import React, { useEffect, useState } from "react";
import {
  Search,
  User,
  ChevronDown,
  ShoppingBag,
  Menu,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import logo from "../assets/image/logo.png";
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
        name: "Make up",
        path: "/product/make_up",
      },
      {
        name: "Fragrance",
        path: "/product/fragrance",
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
  const [userOpen, setUserOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  // លុប useEffect ដែលទាក់ទងនឹង isScrolled ចេញ

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProductOpen(false);
    setUserOpen(false);
    setProductOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".user-dropdown")) {
        setUserOpen(false);
      }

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
    // បិទ search modal បន្ទាប់ពី search
    setSearchOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm pt-5 pb-4">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center flex-shrink-0"
          >
            <img
              src={logo}
              alt="Logo"
              className="w-[140px] sm:w-[150px] object-contain"
            />
          </NavLink>

          {/* =========================
              DESKTOP MENU
          ========================= */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9 text-[17px] font-medium">
            {menus.map((menu) => (
              <li
                key={menu.id}
                className={`relative ${
                  menu.dropdown ? "product-dropdown" : ""
                }`}
              >
                {/* =========================
                    NORMAL MENU
                ========================= */}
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
                      after:from-pink-500
                      after:to-purple-500
                      after:transition-all
                      after:duration-300
                      ${
                        isActive
                          ? "text-pink-600 after:w-full"
                          : "text-gray-700 hover:text-pink-600 after:w-0 hover:after:w-full"
                      }`
                    }
                  >
                    {menu.name}
                  </NavLink>
                )}

                {/* =========================
                    PRODUCT BUTTON
                ========================= */}
                {menu.dropdown && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setProductOpen((prev) => !prev)
                      }
                      className={`relative flex items-center gap-1 pb-2 transition-all duration-300
                        after:absolute
                        after:left-0
                        after:bottom-0
                        after:h-[2px]
                        after:rounded-full
                        after:bg-gradient-to-r
                        after:from-pink-500
                        after:to-purple-500
                        after:transition-all
                        after:duration-300
                        ${
                          isProductActive || productOpen
                            ? "text-pink-600 after:w-full"
                            : "text-gray-700 hover:text-pink-600 after:w-0 hover:after:w-full"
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

                    {/* =========================
                        PRODUCT DROPDOWN
                    ========================= */}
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
                                ? "bg-pink-50 text-pink-600 font-medium pl-6"
                                : "text-gray-700 hover:bg-pink-50 hover:text-pink-600 hover:pl-6"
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
              RIGHT ICONS
          ========================= */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-full hover:bg-pink-50 text-gray-700 hover:text-pink-600 transition-all duration-300"
              aria-label="Search"
            >
              <Search size={22} />
            </button>

            {/* User */}
            <div className="relative user-dropdown">
              <button
                type="button"
                onClick={() =>
                  setUserOpen((prev) => !prev)
                }
                className="p-2.5 rounded-full hover:bg-pink-50 text-gray-700 hover:text-pink-600 transition-all duration-300"
                aria-label="User"
              >
                <User size={22} />
              </button>

              {/* User Dropdown */}
              <div
                className={`absolute right-0 top-full mt-3 w-52 rounded-2xl bg-white shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top-right
                  ${
                    userOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
              >
                <div className="px-5 py-4 border-b border-gray-100">
                  <p className="font-semibold text-gray-900">
                    My Account
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Login to manage your account
                  </p>
                </div>

                <NavLink
                  to="/login"
                  onClick={() => setUserOpen(false)}
                  className="flex items-center gap-3 px-5 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors"
                >
                  <LogIn size={18} />
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  onClick={() => setUserOpen(false)}
                  className="flex items-center gap-3 px-5 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors"
                >
                  <UserPlus size={18} />
                  Register
                </NavLink>
              </div>
            </div>

            {/* Cart */}
            <NavLink
              to="/cart"
              className="relative p-2.5 rounded-full hover:bg-pink-50 text-gray-700 hover:text-pink-600 transition-all duration-300"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={22} />

              {/* Cart Count */}
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-pink-600 text-white text-[10px] font-semibold">
                0
              </span>
            </NavLink>
          </div>

          {/* =========================
              MOBILE BUTTON
          ========================= */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Mobile Cart */}
            <NavLink
              to="/cart"
              className="relative p-2 text-gray-700"
            >
              <ShoppingBag size={24} />

              <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-pink-600 text-white text-[9px]">
                0
              </span>
            </NavLink>

            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen((prev) => !prev)
              }
              className="p-2 text-gray-700 hover:text-pink-600 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>
          </div>
        </nav>

        {/* =========================
            MOBILE MENU
        ========================= */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 border-t border-gray-100 ${
            mobileMenuOpen
              ? "max-h-[700px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white px-5 py-5 space-y-2">
            {/* Search Mobile */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 text-gray-600 hover:bg-pink-50 hover:text-pink-600 transition-colors"
            >
              <Search size={20} />
              <span>Search Products</span>
            </button>

            {/* Mobile Menus */}
            {menus.map((menu) => (
              <div key={menu.id}>
                {!menu.dropdown && (
                  <NavLink
                    to={menu.path}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-pink-50 text-pink-600 font-medium"
                          : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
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
                      onClick={() =>
                        setMobileProductOpen(
                          (prev) => !prev
                        )
                      }
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                        isProductActive
                          ? "bg-pink-50 text-pink-600"
                          : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                      }`}
                    >
                      <span>Product</span>

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileProductOpen
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                    {/* Mobile Submenu */}
                    <div
                      className={`ml-4 overflow-hidden transition-all duration-300 ${
                        mobileProductOpen
                          ? "max-h-60 mt-1"
                          : "max-h-0"
                      }`}
                    >
                      {menu.submenus.map(
                        (submenu) => (
                          <NavLink
                            key={submenu.name}
                            to={submenu.path}
                            className={({ isActive }) =>
                              `block px-4 py-2.5 text-sm rounded-lg transition-colors ${
                                isActive
                                  ? "text-pink-600 bg-pink-50"
                                  : "text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                              }`
                            }
                          >
                            {submenu.name}
                          </NavLink>
                        )
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}

            {/* Mobile Account */}
            <div className="pt-3 mt-3 border-t border-gray-100">
              <p className="px-4 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Account
              </p>

              <NavLink
                to="/login"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-600"
              >
                <LogIn size={19} />
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-pink-50 hover:text-pink-600"
              >
                <UserPlus size={19} />
                Register
              </NavLink>
            </div>
          </div>
        </div>
      </header>

    
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Search Products
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                  Find your favorite skincare products
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <X size={22} />
              </button>
            </div>

            {/* Search Form */}
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-3"
            >
              <div className="flex-1 relative">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) =>
                    setSearchValue(e.target.value)
                  }
                  placeholder="Search products..."
                  autoFocus
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium hover:shadow-lg hover:scale-[1.02] transition-all"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}


export default Header;





