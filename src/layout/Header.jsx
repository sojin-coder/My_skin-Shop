import React, { useState } from "react";
import { Search, ChevronDown, X, Trash2, ShoppingBag, Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useCart } from "../assets/components/Context"; // កែសម្រួល path តាម context របស់អ្នក

const menus = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "New Arrivals", path: "/new-arrivals" },
  { id: 3, name: "Best Sellers", path: "/best-sellers" },
  { id: 4, name: "Product", path: "/product" },
  { id: 5, name: "Promotion", path: "/promotion" }, 
];

const Header = () => {
  const { cartItems, cartCount, removeFromCart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // State សម្រាប់ Mobile Menu

  // គណនាតម្លៃសរុប (Total Price)
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const priceNum = parseFloat(item.price.replace("$", "")) || 0;
      return total + priceNum;
    }, 0).toFixed(2);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="mx-auto bg-white/90 backdrop-blur-md shadow-md px-4 sm:px-6 md:px-12 py-3 flex items-center justify-between min-h-[70px] md:min-h-[90px]">
        
        {/* Left Side: Mobile Menu Button & Logo */}
        <div className="flex items-center gap-3">
          {/* Mobile Hamburger Button (បង្ហាញតែលើ Mobile/Tablet) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-pink-600 transition-colors"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Logo */}
          <NavLink to="/" className="flex items-center">
            <img 
              src="/image/logo1.jpg" 
              alt="Logo" 
              className="h-12 sm:h-16 md:h-20 w-auto object-contain transition-all duration-300" 
            />
          </NavLink>
        </div>

        {/* Desktop Navigation Menus */}
        <ul className="hidden lg:flex items-center gap-8 xl:gap-14 text-[18px] xl:text-[20px] font-semibold">
          {menus.map((menu) => (
            <li key={menu.id}>
              <NavLink
                to={menu.path}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 pb-1 transition-all duration-300
                  after:absolute after:left-0 after:bottom-0 after:h-[3px]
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
                {menu.dropdown && <ChevronDown size={18} />}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Search Input Box & Cart Icon */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Search Bar - បង្ហាញលើ Desktop / Tablet (md up) */}
          <div className="relative hidden md:flex items-center">
            <input
              type="text"
              placeholder="Search..."
              className="w-40 lg:w-60 pl-10 pr-4 py-2 text-sm bg-gray-100/80 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all duration-300"
            />
            <Search className="absolute left-3 text-gray-400" size={18} />
          </div>

          {/* Cart Icon -> ចុចដើម្បីបើក Drawer */}
          <div 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full hover:bg-pink-50 cursor-pointer transition-colors"
          >
            <AiOutlineShoppingCart className="text-gray-700 hover:text-pink-600 transition-colors" size={26} />
            
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* ================= MOBILE & TABLET MENU DRAWER ================= */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-6 pt-3 pb-6 shadow-xl transition-all">
          {/* Mobile Search Bar */}
          <div className="relative flex items-center mb-4 md:hidden">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-100 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <Search className="absolute left-3 text-gray-400" size={18} />
          </div>

          {/* Mobile Navigation Links */}
          <ul className="flex flex-col gap-4 font-semibold text-base">
            {menus.map((menu) => (
              <li key={menu.id}>
                <NavLink
                  to={menu.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-1 transition-colors ${
                      isActive ? "text-pink-600 font-bold" : "text-gray-700 hover:text-pink-600"
                    }`
                  }
                >
                  {menu.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ================= CART DRAWER FORM ================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Background Overlay */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
              
              {/* Header របស់ Cart Drawer */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-pink-600" size={22} />
                  <h2 className="text-lg font-bold text-gray-900">Your Shopping Cart</h2>
                  <span className="bg-pink-100 text-pink-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* បញ្ជី Item ក្នុង Cart */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
                    <AiOutlineShoppingCart size={60} className="mb-2 text-gray-300" />
                    <p className="text-sm font-medium">Your cart is empty</p>
                  </div>
                ) : (
                  cartItems.map((item, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:border-pink-200 transition-all"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 object-contain rounded-xl bg-white p-2 border border-gray-100" 
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-gray-900 truncate">{item.name}</h4>
                        <p className="text-sm font-black text-pink-600 mt-1">{item.price}</p>
                      </div>

                      {/* ប៊ូតុង Remove */}
                      <button 
                        onClick={() => removeFromCart(index)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer របស់ Cart */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
                  <div className="flex items-center justify-between text-base font-bold text-gray-900">
                    <span>Total Amount:</span>
                    <span className="text-xl font-black text-pink-600">${calculateTotal()}</span>
                  </div>

                  <button className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3.5 rounded-2xl shadow-lg hover:shadow-pink-200 transition-all cursor-pointer">
                    Checkout Now
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;





