import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Tag } from "lucide-react";

import product43 from "../image/product-43.jpg";
import product44 from "../image/product-44.jpg";
import product45 from "../image/product-45.jpg";
import product46 from "../image/product-46.jpg";
import product47 from "../image/product-47.jpg";
import product48 from "../image/product-48.jpg";
import product49 from "../image/product-49.jpg";
import product50 from "../image/product-50.jpg";
import product53 from "../image/product-53.jpg";
import product55 from "../image/product-55.jpg";
import product63 from "../image/product-63.jpg";
import product67 from "../image/product-67.jpg";
import product72 from "../image/product-72.jpg";

const tabs = ["All", "Skincare", "Makeup", "Fragrances", "Haircare"];

// Each section = one tab. Edit names / prices / discounts here.
const sections = [
  {
    key: "Skincare",
    label: "Glow & Hydrate",
    title: "Skincare",
    items: [
      { id: 201, name: "Byoma Serum",              price: 45.5, discount: 25, image: product46 },
      { id: 202, name: "Daily Saviour Cream",      price: 45.5, discount: 33, image: product47 },
      { id: 203, name: "Good Barrier Moisturizer", price: 39,   discount: 30, image: product48 },
      { id: 204, name: "Vitamin C Serum",          price: 55,   discount: 25, image: product50 },
    ],
  },
  {
    key: "Makeup",
    label: "Color & Glow",
    title: "Makeup",
    items: [
      { id: 301, name: "Tinted Pink Lipgloss",     price: 15, discount: 20, image: product49 },
      { id: 302, name: "Neva Lipstick",            price: 42, discount: 25, image: product55 },
      { id: 303, name: "The #1 Mascara",           price: 30, discount: 30, image: product67 },
      { id: 304, name: "Blush",                    price: 28, discount: 33, image: product72 },
    ],
  },
  {
    key: "Fragrances",
    label: "Signature Scents",
    title: "Fragrances",
    items: [
      { id: 401, name: "CHANEL COCO",              price: 115, discount: 33, image: product63 },
      { id: 402, name: "Fragrance Collection",     price: 60,  discount: 25, image: product44 },
    ],
  },
  {
    key: "Haircare",
    label: "Shine & Strength",
    title: "Haircare",
    items: [
      { id: 501, name: "L'Oreal Extraordinary Oil Serum", price: 42, discount: 25, image: product53 },
      { id: 502, name: "Natural Hair Serum",              price: 30, discount: 30, image: product45 },
    ],
  },
];

function Category_pro() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All");
  const [liked, setLiked] = useState([]);

  const toggleLike = (id) =>
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const salePrice = (item) => item.price * (1 - item.discount / 100);

  const openProductDetail = (item, category) => {
    navigate(`/product-detail/${item.id}`, {
      state: {
        product: {
          id: item.id,
          name: item.name,
          title: item.name,
          image: item.image,
          price: salePrice(item),
          category,
          rating: 5,
          reviews: 90,
          isNew: false,
        },
      },
    });
    window.scrollTo(0, 0);
  };

  const addToCart = (item) => console.log("Add to cart:", item);

  const visibleSections =
    activeTab === "All" ? sections : sections.filter((s) => s.key === activeTab);

  return (
    <section className="bg-[#fbf8fd] px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* ============ Heading ============ */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-purple-100 text-[#6b21a8] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full">
            <Tag className="w-4 h-4" />
            Limited time offers
          </span>
          <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-gray-900">
            Special{" "}
            <span className="bg-gradient-to-r from-[#6b21a8] to-pink-500 bg-clip-text text-transparent">
              Promotions
            </span>
          </h2>
          <p className="mt-3 text-gray-500">
            Save up to 33% on your favorite skincare, makeup, fragrance and haircare picks.
          </p>
        </div>

        {/* ============ Tabs ============ */}
        <div className="flex justify-center mb-14">
          <div className="flex flex-wrap items-center justify-center gap-1 bg-white border border-gray-100 shadow-md rounded-full p-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? "bg-[#6b21a8] text-white"
                    : "text-gray-700 hover:text-[#6b21a8]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ============ Sections ============ */}
        {visibleSections.map((section) => (
          <div key={section.key} className="mb-16">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-1 rounded-full bg-gradient-to-r from-[#6b21a8] to-pink-500" />
              <span className="text-xs font-bold tracking-widest uppercase text-[#6b21a8]">
                {section.label}
              </span>
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900 pb-4 border-b border-gray-100">
              {section.title}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className="group relative bg-white rounded-3xl p-3 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-200 flex flex-col"
                >
                  <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    -{item.discount}%
                  </span>

                  <button
                    onClick={() => toggleLike(item.id)}
                    aria-label="Add to wishlist"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition z-10"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        liked.includes(item.id) ? "text-rose-500 fill-rose-500" : "text-gray-500"
                      }`}
                    />
                  </button>

                  <div className="h-[230px] w-full mb-3 overflow-hidden rounded-2xl bg-[#faf7fb]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <span className="text-xs font-bold uppercase text-[#6b21a8]">
                    {section.title}
                  </span>
                  <h4 className="font-bold text-lg text-gray-900 truncate">{item.name}</h4>

                  <div className="flex items-end justify-between mt-3 pt-3 border-t border-gray-100">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-400 line-through">
                        ${item.price.toFixed(2)}
                      </span>
                      <span className="font-bold text-xl text-gray-900">
                        ${salePrice(item).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openProductDetail(item, section.title)}
                        className="px-3 py-1.5 text-xs font-bold text-[#7d3278] border border-[#7d3278] rounded-full hover:bg-[#7d3278] hover:text-white transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => addToCart(item)}
                        aria-label="Add to cart"
                        className="bg-white text-[#7d3278] border border-[#7d3278] hover:bg-[#7d3278] hover:text-white p-2.5 rounded-full transition-colors flex items-center justify-center active:scale-95"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Category_pro;



