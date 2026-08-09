import React, { useState } from "react";
import { Star, ShoppingBag, Heart, Eye, X, ShoppingCart } from "lucide-react"; 
import { SlBasket } from "react-icons/sl";
import { useCart } from "./Context";

const trendingProducts = [
  { id: 1, name: "ANUA Serum", price: "$10.00", originalPrice: "$12.00", image: "/image/anua_serurm.jpg", tag: "Hot", brand: "Garnier" },
  { id: 2, name: "Centella Serum", price: "$10.00", originalPrice: "$15.00", image: "/image/centella-serurm.jpg", tag: "New", brand: "3CE" },
  { id: 3, name: "Dynasty Cream", price: "$15.00", originalPrice: "$20.00", image: "/image/dynasty_cream.jpg", tag: "Popular", brand: "Skin1004" },
  { id: 4, name: "Cherry Blossom Glow Jam Cleanser", price: "$8.00", originalPrice: "$12.00", image: "/image/cherry-cleanser.jpg", tag: "Top Pick", brand: "Anua" },
];

const bestSellers = [
  { id: 1, name: "Centella Serum", category: "Serum", price: "$8.00", originalPrice: "$10.00", image: "/image/centella-pink.jpg", rating: 5, reviews: 128 },
  { id: 2, name: "Essential Moisturizer", category: "Night Cream", price: "$10.00", originalPrice: "$15.00", image: "/image/pic34.jpg", rating: 5, reviews: 94 },
  { id: 3, name: "Caudalie Night Cream", category: "Night Cream", price: "$10.00", originalPrice: "$15.00", image: "/image/pic35.jpg", rating: 4, reviews: 86 },
  { id: 4, name: "Anua Serum", category: "Serum", price: "$8.00", originalPrice: "$12.00", image: "/image/pic36.jpg", rating: 4, reviews: 210 },
  { id: 5, name: "Garnier Serum", category: "Serum", price: "$12.00", originalPrice: "$15.00", image: "/image/pic37.jpg", rating: 5, reviews: 156 },
  { id: 6, name: "Garnier Cleansing Water", category: "Cleansing", price: "$10.00", originalPrice: "$15.00", image: "/image/pic39.jpg", rating: 5, reviews: 67 },
  { id: 7, name: "Low PH Cleanser", category: "Cleansing", price: "$12.00", originalPrice: "$18.00", image: "/image/pic38.jpg", rating: 5, reviews: 67 },
  { id: 8, name: "Centella", category: "Suncream", price: "$8.00", originalPrice: "$14.00", image: "/image/pic40.jpg", rating: 5, reviews: 67 },
  { id: 9, name: "The Ordinary Serum", category: "Serum", price: "$8.00", originalPrice: "$14.00", image: "/image/pic41.jpg", rating: 5, reviews: 67 },
  { id: 10, name: "Skin Aqua", category: "Suncream", price: "$8.00", originalPrice: "$10.00", image: "/image/skin_aqua.jpg", rating: 5, reviews: 67 },
  { id: 11, name: "Cushion", category: "Makeup", price: "$10.00", originalPrice: "$15.00", image: "/image/pic44.jpg", rating: 5, reviews: 67 },
  { id: 12, name: "Mighty Bamboo Cream", category: "Makeup", price: "$8.00", originalPrice: "$12.00", image: "/image/mighty.jpg", rating: 5, reviews: 67 },
  { id: 13, name: "Isntree-Suncream", category: "Makeup", price: "$8.00", originalPrice: "$10.00", image: "/image/sungel-1.jpg", rating: 5, reviews: 67 },
  { id: 14, name: "345 Cream", category: "Makeup", price: "$10.00", originalPrice: "$16.00", image: "/image/345-cream.jpg", rating: 5, reviews: 67 },
  { id: 15, name: "Body Lotion", category: "Makeup", price: "$12.00", originalPrice: "$15.00", image: "/image/body-lotion.jpg", rating: 5, reviews: 67 },
  { id: 16, name: "Korea Furm", category: "Makeup", price: "$8.00", originalPrice: "$12.00", image: "/image/korea-furm.jpg", rating: 5, reviews: 67 },

];

function Product() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useCart(); 

  return (
    <div className="w-full min-h-screen bg-white sm:px-8 md:px-12 lg:px-16">
      {/* Banner Section */}
      <div className="w-full rounded-3xl overflow-hidden shadow-sm bg-gray-50 flex justify-center -mt-10 mb-20">
        <img
          src="/image/pic22.jpg"
          alt="Skin care product banner"
          className="w-full h-auto object-contain block transition-transform duration-500 rounded-2xl"
        />
      </div>

      {/* Trending Product Section */}
      <div className="mt-10 text-center mb-20">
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
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-gray-900">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs font-semibold text-gray-400 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  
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
      <div className="mt-20 mb-20">
        <div className="text-center mb-10">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-pink-500 block mb-2">
            Best Sellers
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Under $20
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
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-gray-900">
                        {item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm font-semibold text-gray-400 line-through">
                          {item.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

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
          
      {/* Promo Banner Grid Section */}
      <div className="mt-16 mb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group bg-pink-50">
          <img
            src="/image/korea.jpg" 
            alt="Skincare Collection Promo"
            className="w-full h-full object-fill group-hover:scale-105 transition-transform duration-500 block"
          />
        </div>

        <div className="md:col-span-1 relative rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group bg-gray-50">
          <img
            src="/image/pic33.jpg" 
            alt="Serum Featured Promo"
            className="w-full h-full object-fill group-hover:scale-105 transition-transform duration-500 block"
          />
        </div>
      </div>

      {/* ================= QUICK VIEW MODAL ================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl flex flex-col md:flex-row gap-6 overflow-hidden">
            
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-pink-100 text-gray-600 hover:text-pink-600 transition-colors z-10 cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="w-full md:w-1/2 aspect-square bg-gray-50 rounded-2xl p-6 flex items-center justify-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>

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

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-black text-gray-900">
                    {selectedProduct.price}
                  </span>
                  {selectedProduct.originalPrice && (
                    <span className="text-base font-semibold text-gray-400 line-through">
                      {selectedProduct.originalPrice}
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {selectedProduct.description || 
                    "This skincare product is formulated with high-quality ingredients to nourish, hydrate, and maintain healthy, glowing skin."}
                </p>
              </div>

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



