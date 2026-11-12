import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Star, ArrowLeft, ShoppingCart, Heart, ShieldCheck, Truck, Plus, Minus } from "lucide-react";

const Product_Detail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);

  // Get product from location state
  const product = location.state?.product;

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToCart = () => {
    console.log("Added to cart:", { ...product, quantity });
    // Add your cart logic here
  };

  // If product not found
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found!</h2>
        <button
          onClick={() => navigate(-1)}
          className="bg-[#782372] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#621d5d] transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    // mt-[-8%] pulls the whole product page UP (same trick your Home page uses).
    // Make it more negative (-10%, -11%) to go higher, or closer to 0 to go lower.
    <div className="bg-white min-h-screen pt-4 pb-10 px-4 md:px-8 mt-[-8%]">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#782372] font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Column: Product Image */}
          <div className="bg-gray-50 rounded-3xl p-8 flex items-center justify-center border border-gray-100 relative">
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-[#782372] text-white text-xs font-semibold px-3 py-1 rounded-full">
                NEW
              </span>
            )}
            <img
              src={product.image}
              alt={product.title || product.name}
              className="max-h-[450px] w-auto object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Right Column: Product Details */}
          <div className="flex flex-col justify-between">
            <div>
              {/* ✅ Category & Skin Types - Fixed */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#782372]">
                  {product.category || product.name || "Skincare"}
                </span>
                <span className="text-gray-300">•</span>
                <div className="flex gap-1">
                  {product.skinType && product.skinType.length > 0 ? (
                    product.skinType.map((type) => (
                      <span key={type} className="text-[11px] bg-purple-50 text-[#782372] px-2.5 py-0.5 rounded-full font-medium">
                        {type}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] bg-purple-50 text-[#782372] px-2.5 py-0.5 rounded-full font-medium">
                      All Skin Types
                    </span>
                  )}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                {product.title || product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-lg border border-yellow-200">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold text-gray-800 ml-1.5">{product.rating || 5}</span>
                </div>
                <span className="text-sm text-gray-500">({product.reviews || 0} customer reviews)</span>
              </div>

              {/* Price - Fixed: handle both string and number */}
              <div className="text-3xl font-extrabold text-gray-900 mb-6">
                ${((typeof product.price === 'string' ? parseFloat(product.price) : product.price) * quantity).toFixed(2)}
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base border-t border-b border-gray-100 py-4">
                {product.description || "Premium skincare product formulated with 100% natural ingredients to leave your skin healthy and hydrated all day. Clinically tested and dermatologist approved."}
              </p>

              {/* Quantity Selector & Add to Cart Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
                {/* Quantity Controls */}
                <div className="flex items-center justify-between border-2 border-gray-200 rounded-xl px-4 py-2 w-full sm:w-36 bg-gray-50">
                  <button
                    onClick={handleDecrease}
                    className="p-1 rounded-lg text-gray-600 hover:text-[#782372] hover:bg-gray-200 transition-colors disabled:opacity-40"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span className="font-bold text-gray-900 text-lg px-2">
                    {quantity}
                  </span>

                  <button
                    onClick={handleIncrease}
                    className="p-1 rounded-lg text-gray-600 hover:text-[#782372] hover:bg-gray-200 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#782372] hover:bg-[#621d5d] text-white py-3.5 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-100"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart ({quantity})
                </button>

                {/* Wishlist Button */}
                <button className="p-3.5 border border-gray-200 rounded-xl hover:border-[#782372] hover:text-[#782372] transition-colors flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-[#782372]" />
                <span className="text-xs text-gray-600 font-medium">Fast Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#782372]" />
                <span className="text-xs text-gray-600 font-medium">100% Authentic Product</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product_Detail;


