import React, { useState, useEffect } from "react";
import Category_pro from "./Category_pro";

const heroBanners = [
  { id: 1, image: "/image/banner30.jpg" },
  { id: 2, image: "/image/banner31.jpg" },
  { id: 3, image: "/image/banner32.jpg" },
];

function Promotion() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full min-h-screen bg-white">
      {/* ================= HERO BANNER ================= */}
      <div className="w-full relative overflow-hidden bg-gray-900 -mt-6 sm:-mt-12 md:-mt-24 h-[220px] sm:h-[300px] md:h-[520px]">
        {heroBanners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={banner.image}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover brightness-95"
            />
          </div>
        ))}
        

        {/* Interactive Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {heroBanners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer w-3.5 h-3.5 shadow-md ${
                currentSlide === index
                  ? "bg-purple-500 scale-110"
                  : "bg-purple-900/60 hover:bg-purple-800"
              }`}
            />
          ))}
        </div>
      </div>

    
      <Category_pro />
    </div>
  );
}

export default Promotion;


