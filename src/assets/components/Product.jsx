import React, { useState } from "react";
import { Star, ShoppingBag, Heart, Eye, X, ShoppingCart } from "lucide-react"; 
import { SlBasket } from "react-icons/sl";
import { useCart } from "./Context";

const categories = [
  { id: 1, name: "SKIN AQUA", image: "/image/skin_aqua.jpg" },
  { id: 2, name: "SUN ESSENCE", image: "/image/sun_essence.jpg" },
  { id: 3, name: "CENTELLA", image: "/image/centella.jpg" },
  { id: 4, name: "ANUA", image: "/image/anua_glow.jpg" },
  { id: 5, name: "BESOMA", image: "/image/besoma.jpg" },
];

const trendingProducts = [
  { id: 1, name: "GARNIER CLEANSING WATER", price: "$10.00", image: "/image/cleansing.jpg", tag: "Hot", brand: "Garnier" },
  { id: 2, name: "3CE Lipstick", price: "$10.00", image: "/image/3ce.jpg", tag: "New", brand: "3CE" },
  { id: 3, name: "CENTELLA Serum", price: "$15.00", image: "/image/centella-1.jpg", tag: "Popular", brand: "Skin1004" },
  { id: 4, name: "ANUA CLEANSER", price: "$8.00", image: "/image/Anua.jpg", tag: "Top Pick", brand: "Anua" },
];

const bestSellers = [
  { id: 1, name: "Carolina Herrera", category: "Perfume", price: "$60.00", image: "/image/perfurm.jpg", rating: 5, reviews: 128 },
  { id: 2, name: "Anua Peach Serum", category: "Skincare", price: "$8.00", image: "/image/anua_serurm.jpg", rating: 5, reviews: 94 },
  { id: 3, name: "Sun Aqua Essence", category: "Sunscreen", price: "$10.00", image: "/image/sun_aqua.jpg", rating: 4, reviews: 86 },
  { id: 4, name: "Garnier Vitamin C", category: "Cleansing", price: "$12.00", image: "/image/garnier-1.jpg", rating: 4, reviews: 210 },
  { id: 5, name: "Cetaphil Lotion", category: "Moisturizer", price: "$18.00", image: "/image/cetaphil.jpg", rating: 5, reviews: 156 },
  { id: 6, name: "3CE Blush", category: "Makeup", price: "$10.00", image: "/image/blush.jpg", rating: 5, reviews: 67 },
  { id: 7, name: "Torriden-Serum", category: "Makeup", price: "$12.00", image: "/image/torriden-serum.jpg", rating: 5, reviews: 67 },
  { id: 8, name: "Isntree-Suncream", category: "Makeup", price: "$8.00", image: "/image/sungel.jpg", rating: 5, reviews: 67 },
  { id: 9, name: "Isntree-Suncream", category: "Makeup", price: "$8.00", image: "/image/sungel-1.jpg", rating: 5, reviews: 67 },
  { id: 10, name: "345 Cream", category: "Makeup", price: "$10.00", image: "/image/345-cream.jpg", rating: 5, reviews: 67 },
  { id: 11, name: "Body Lotion", category: "Makeup", price: "$12.00", image: "/image/body-lotion.jpg", rating: 5, reviews: 67 },
  { id: 12, name: "Korea Furm", category: "Makeup", price: "$8.00", image: "/image/korea-furm.jpg", rating: 5, reviews: 67 },
  { id: 9, name: "Reihaku Hatomugi Moisturizing", category: "Makeup", price: "$8.00", image: "/image/hatomogi.jpg", rating: 5, reviews: 67 },
  { id: 10, name: "Sakura Cleanser", category: "Makeup", price: "$10.00", image: "/image/sakura-cleanser.jpg", rating: 5, reviews: 67 },
  { id: 11, name: "GSC Suncream", category: "Makeup", price: "$12.00", image: "/image/gsc-sun-cream.jpg", rating: 5, reviews: 67 },
  { id: 12, name: "Anessa Perfect UV", category: "Makeup", price: "$8.00", image: "/image/anessa-perfect-uv.jpg", rating: 5, reviews: 67 },
];

function Product() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useCart(); 

  return (
    <div className="w-full min-h-screen bg-white sm:px-8 md:px-12 lg:px-16">
      {/* Banner Section */}
      <div className="w-full rounded-3xl overflow-hidden shadow-sm bg-gray-50 flex justify-center -mt-10 mb-50">
        <img
          src="/image/banner1.jpg"
          alt="Skin care product banner"
          className="w-full h-auto object-contain block transition-transform duration-500 rounded-2xl"
        />
      </div>

      {/* Shop By Categories Section */}
      <div className="text-center mb-50">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-pink-500 block mb-2">
          Explore Collections
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-10 tracking-tight">
          Shop By Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 lg:gap-10 items-center justify-center">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full bg-pink-50/50 border border-pink-100 shadow-sm group-hover:shadow-lg group-hover:border-pink-300 transition-all duration-300 flex items-center justify-center p-6 relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <span className="mt-4 text-sm sm:text-base font-bold text-gray-800 tracking-wide group-hover:text-pink-600 transition-colors">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Promo Banners Section */}
      <div className="my-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 mb-50">
        <div className="rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer bg-gray-50 flex justify-center">
          <img
            src="/image/banner-2.jpg"
            alt="Promo Banner 1"
            className="w-full h-auto object-cover rounded-3xl hover:scale-[1.01] transition-transform duration-500"
          />
        </div>

        <div className="rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer bg-gray-50 flex justify-center">
          <img
            src="/image/banner-3.jpg"
            alt="Promo Banner 2"
            className="w-full h-auto object-cover rounded-3xl hover:scale-[1.01] transition-transform duration-500"
          />
        </div>
      </div>

      {/* Trending Product Section */}
      <div className="mt-20 text-center mb-50">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-pink-500 block mb-2">
          Top Picks
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-10 tracking-tight">
          Trending Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {trendingProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-3xl border border-gray-100 p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="relative w-full aspect-square bg-gray-50/80 rounded-2xl p-6 flex items-center justify-center overflow-hidden mb-4">
                {product.tag && (
                  <span className="absolute top-3 left-3 bg-pink-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                    {product.tag}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col items-center flex-grow justify-between">
                <h3 className="text-sm sm:text-base font-bold text-gray-800 tracking-wide uppercase text-center group-hover:text-pink-600 transition-colors line-clamp-1 mb-2">
                  {product.name}
                </h3>

                <div className="w-full flex items-center justify-between pt-3 border-t border-gray-50 mt-2">
                  <span className="text-base font-black text-gray-900">
                    {product.price}
                  </span>
                  
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="flex items-center gap-1.5 bg-gray-100 hover:bg-pink-600 hover:text-white text-gray-800 text-xs font-bold px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* Best Seller Section */}
      <div className="mt-20 mb-50">
        <div className="text-center mb-10">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-pink-500 block mb-2">
            Most Popular
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Best Sellers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-17">
          {bestSellers.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="relative w-full h-64 bg-gray-50/60 p-6 flex items-center justify-center overflow-hidden">
                {item.badge && (
                  <span className="absolute top-4 left-4 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm z-10">
                    {item.badge}
                  </span>
                )}

                <button className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-pink-500 shadow-sm transition-all duration-200 z-10">
                  <Heart size={18} />
                </button>

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {item.category}
                  </span>

                  <h3 className="text-lg font-bold text-gray-900 mt-1 mb-2 group-hover:text-pink-600 transition-colors line-clamp-1">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={16}
                        className={`${
                          index < item.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-gray-200 text-gray-200"
                        }`}
                      />
                    ))}
                    <span className="text-xs font-medium text-gray-500 ml-1.5">
                      ({item.reviews})
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-2">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400">Price</span>
                    <span className="text-2xl font-black text-gray-900">
                      {item.price}
                    </span>
                  </div>

                  {/* ភ្ជាប់ onClick addToCart នៅលើ Best Seller Cards ដែរ */}
                  <button 
                    onClick={() => addToCart(item)}
                    className="flex items-center gap-2 bg-gray-900 hover:bg-pink-600 text-white font-medium px-4 py-2.5 rounded-2xl transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 cursor-pointer"
                  >
                   <SlBasket size={20}/>
                    <span className="text-sm font-semibold">Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= QUICK VIEW MODAL ================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl flex flex-col md:flex-row gap-6 overflow-hidden">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-pink-100 text-gray-600 hover:text-pink-600 transition-colors z-10 cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Product Image */}
            <div className="w-full md:w-1/2 aspect-square bg-gray-50 rounded-2xl p-6 flex items-center justify-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>

            {/* Product Details */}
            <div className="w-full md:w-1/2 flex flex-col justify-between text-left">
              <div>
                <span className="text-xs font-extrabold uppercase text-pink-500 tracking-wider">
                  {selectedProduct.brand || selectedProduct.tag || "Skincare"}
                </span>

                <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-1 mb-2">
                  {selectedProduct.name}
                </h3>

                <div className="flex items-center gap-1 mb-3 text-amber-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <span className="text-xs font-semibold text-gray-500 ml-1">(5.0)</span>
                </div>

                <div className="text-2xl font-black text-gray-900 mb-4">
                  {selectedProduct.price}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {selectedProduct.description || 
                    "This skincare product is formulated with high-quality ingredients to nourish, hydrate, and maintain healthy, glowing skin."}
                </p>
              </div>

              {/* ភ្ជាប់ onClick addToCart និងបិទ Modal បន្ទាប់ពីចុច Add */}
              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold py-3 rounded-2xl transition-all shadow-md hover:shadow-pink-200 cursor-pointer active:scale-95"
                >
                  <ShoppingCart size={18} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Product;




