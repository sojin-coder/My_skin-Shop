import React, { useState, useRef, useEffect } from "react";
import { Star, Heart, X, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { SlBasket } from "react-icons/sl";
import { useCart } from "./Context";

const categories = [
  {
    id: 1,
    name: "Long-Wear Liquid Foundation Set",
    category: "FOUNDATION",
    price: "$12.00",
    image: "/image/image-product12.jpg",
    rating: 4.8,
    reviews: 54,
    tags: ["Full Coverage"],
  },
  {
    id: 2,
    name: "SKINTIFIC Daily Filter Perfect Skin Tint",
    category: "SKIN TINT",
    price: "$14.00",
    image: "/image/image-product13.jpg",
    rating: 4.9,
    reviews: 38,
    tags: ["Natural Finish"],
  },
  {
    id: 3,
    name: "KIKO MILANO Pro Set+Blur Loose Powder",
    category: "POWDER",
    price: "$16.00",
    image: "/image/image-product14.jpg",
    rating: 5.0,
    reviews: 120,
    tags: ["Oil Control", "Weightless"],
  },
  {
    id: 4,
    name: "CHANEL Pressed Powder Compact with Brush",
    category: "POWDER",
    price: "$18.00",
    image: "/image/image-product15.jpg",
    rating: 4.8,
    reviews: 89,
    tags: ["Luxury"],
  },
  {
    id: 5,
    name: "3CE Blush Duo Compact",
    category: "BLUSH",
    price: "$15.00",
    image: "/image/blush.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Soft Pink"],
  },
  {
    id: 6,
    name: "CHANEL Le Volume Mascara",
    category: "MASCARA",
    price: "$15.00",
    image: "/image/image-product16.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Volume"],
  },
  {
    id: 7,
    name: "CHANEL Ultra-Black Mascara",
    category: "MASCARA",
    price: "$15.00",
    image: "/image/image-product17.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Intense Black"],
  },
  {
    id: 8,
    name: "MAKE OVER Ultimate Lash Mascara",
    category: "MASCARA",
    price: "$15.00",
    image: "/image/image-product18.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Lengthening"],
  },
  {
    id: 9,
    name: "MAKE OVER Hyperblack Liquid Eyeliner",
    category: "EYELINER",
    price: "$15.00",
    image: "/image/image-product19.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Waterproof"],
  },
  {
    id: 10,
    name: "RENEE Liquid Eyeliner Pen",
    category: "EYELINER",
    price: "$15.00",
    image: "/image/image-product20.jpg",
    rating: 4.7,
    reviews: 42,
    tags: ["Precise Tip"],
  },
];

const customerFavorites = [
  {
    id: 1,
    name: "IOPE Air Cushion Foundation",
    category: "CUSHION",
    price: "$60.00",
    image: "/image/image-product24.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Dewy Finish"],
  },
  {
    id: 2,
    name: "FIXX Cushion Compact",
    category: "CUSHION",
    price: "$8.00",
    image: "/image/image-product25.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Glow Skin"],
  },
  {
    id: 3,
    name: "ZEESEA Lasting Loose Powder",
    category: "POWDER",
    price: "$10.00",
    image: "/image/image-product23.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Long-Lasting"],
  },
  {
    id: 4,
    name: "PIXY Cushion Foundation",
    category: "CUSHION",
    price: "$12.00",
    image: "/image/image-product22.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Brightening"],
  },
];

const hydrationBarrierCare = [
  {
    id: 1,
    name: "True Beauty Inside Cushion",
    category: "CUSHION",
    price: "$60.00",
    image: "/image/image-product26.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Fresh Glow"],
  },
  {
    id: 2,
    name: "Moist Mochi Blush",
    category: "BLUSH",
    price: "$8.00",
    image: "/image/image-product27.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["Soft Flush"],
  },
  {
    id: 3,
    name: "NARS Eyeshadow Palette",
    category: "EYESHADOW",
    price: "$10.00",
    image: "/image/image-product28.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["12 Shades"],
  },
  {
    id: 4,
    name: "Floral Relief Blush Compact",
    category: "BLUSH",
    price: "$12.00",
    image: "/image/image-product29.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Mirror Included"],
  },
];

const cleanseBodyCare = [
  {
    id: 1,
    name: "Black Teardrop Makeup Sponge",
    category: "TOOLS",
    price: "$60.00",
    image: "/image/image-product30.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Blending"],
  },
  {
    id: 2,
    name: "Pink Makeup Sponge Set",
    category: "TOOLS",
    price: "$8.00",
    image: "/image/image-product31.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["5 Pieces"],
  },
  {
    id: 3,
    name: "YSL Powder Brush",
    category: "BRUSH",
    price: "$10.00",
    image: "/image/image-product32.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Soft Bristles"],
  },
  {
    id: 4,
    name: "MORPHE Face & Eye Brush Set",
    category: "BRUSH",
    price: "$12.00",
    image: "/image/image-product33.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["8-Piece Set"],
  },
];

const serumsAmpoules = [
  {
    id: 1,
    name: "Crystal Flower Lip Gloss",
    category: "LIP GLOSS",
    price: "$60.00",
    image: "/image/image-product34.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["Shimmer"],
  },
  {
    id: 2,
    name: "Clear Glossy Lip Gloss",
    category: "LIP GLOSS",
    price: "$8.00",
    image: "/image/image-product35.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["High Shine"],
  },
  {
    id: 3,
    name: "Glossy Lip Tint Duo",
    category: "LIP TINT",
    price: "$10.00",
    image: "/image/image-product36.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Juicy Color"],
  },
  {
    id: 4,
    name: "Maybelline Super Stay Matte Ink",
    category: "LIPSTICK",
    price: "$12.00",
    image: "/image/image-product37.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Long-Wear", "Matte"],
  },
];

const sunCareProtection = [
  {
    id: 1,
    name: "Maybelline Super Stay Lumi-Matte Foundation",
    category: "FOUNDATION",
    price: "$60.00",
    image: "/image/image-product38.jpg",
    rating: 5.0,
    reviews: 128,
    tags: ["30H Wear"],
  },
  {
    id: 2,
    name: "Tower 28 SunnyDays Tinted Sunscreen SPF 30",
    category: "SUNSCREEN",
    price: "$8.00",
    image: "/image/image-product39.jpg",
    rating: 4.8,
    reviews: 94,
    tags: ["SPF 30", "Tinted"],
  },
  {
    id: 3,
    name: "barenbliss Lip Tint",
    category: "LIP TINT",
    price: "$10.00",
    image: "/image/product-41.jpg",
    rating: 4.9,
    reviews: 86,
    tags: ["Hydrating"],
  },
  {
    id: 4,
    name: "Sea Makeup Setting Spray",
    category: "SETTING SPRAY",
    price: "$12.00",
    image: "/image/image-product41.jpg",
    rating: 4.8,
    reviews: 210,
    tags: ["Locks Makeup"],
  },
];

// 3 slides for the promo banner
const promoSlides = [
  {
    id: 1,
    title: "Spring Beauty Sale",
    subtitle: "Up to 30% Off",
    image: "/image/banner16.jpg",
  },
  {
    id: 2,
    title: "Summer Glow Collection",
    subtitle: "New Arrivals",
    image: "/image/banner33.jpg",
  },
  {
    id: 3,
    title: "Luxury Skincare",
    subtitle: "Premium Selection",
    image: "/image/banner15.jpg",
  },
];

const categoryInfo = {
  FOUNDATION: {
    description:
      "A smooth foundation that evens out skin tone and gives a polished, long-lasting base.",
    benefits: ["Buildable coverage", "Long-lasting wear", "Blends easily"],
  },
  "SKIN TINT": {
    description:
      "A lightweight tint that evens out your complexion for a natural, fresh finish.",
    benefits: ["Sheer, natural coverage", "Lightweight feel", "Easy to apply"],
  },
  POWDER: {
    description:
      "A fine powder that sets makeup, softens the look of pores and controls shine.",
    benefits: ["Sets makeup", "Controls oil and shine", "Smooth, soft-focus finish"],
  },
  CUSHION: {
    description:
      "A cushion compact that gives light, even coverage with a fresh, glowy finish.",
    benefits: ["Quick and easy application", "Natural glow", "Convenient for touch-ups"],
  },
  BLUSH: {
    description:
      "A soft, blendable blush that adds a healthy flush of color to your cheeks.",
    benefits: ["Buildable color", "Smooth, blendable texture", "Easy to carry"],
  },
  MASCARA: {
    description:
      "A mascara that coats every lash for dramatic length and volume.",
    benefits: ["Volume and length", "Defined, separated lashes", "Smudge-resistant"],
  },
  EYELINER: {
    description:
      "A precise liquid liner for sharp lines and bold, defined eyes.",
    benefits: ["Precise tip", "Deep black color", "Long-lasting"],
  },
  EYESHADOW: {
    description:
      "A palette of wearable shades for everyday looks and evening glam.",
    benefits: ["Mix of matte and shimmer", "Highly pigmented", "Easy to blend"],
  },
  "LIP GLOSS": {
    description:
      "A glossy lip finish that adds shine and a smooth, comfortable feel.",
    benefits: ["High-shine finish", "Comfortable on lips", "Easy to layer"],
  },
  "LIP TINT": {
    description:
      "A pigmented tint that gives lips a fresh, juicy pop of color.",
    benefits: ["Vibrant color", "Lightweight feel", "Perfect for everyday"],
  },
  LIPSTICK: {
    description:
      "A liquid lip color with rich pigment and a long-wearing matte finish.",
    benefits: ["Long-lasting color", "Matte finish", "Precise applicator"],
  },
  SUNSCREEN: {
    description:
      "Daily sun care with a light tint that helps protect your skin from UV rays.",
    benefits: ["SPF protection", "Lightweight, non-greasy feel", "Easy to layer under makeup"],
  },
  "SETTING SPRAY": {
    description:
      "A fine mist that locks your makeup in place and keeps skin looking fresh.",
    benefits: ["Locks makeup in place", "Fine, even mist", "Fresh, natural finish"],
  },
  TOOLS: {
    description:
      "Soft makeup tools that help you blend foundation and concealer for a flawless look.",
    benefits: ["Smooth, even blending", "Soft and bouncy", "Use damp or dry"],
  },
  BRUSH: {
    description:
      "Soft, dense brushes made for smooth and precise makeup application.",
    benefits: ["Soft bristles", "Even application", "Easy to clean"],
  },
};
const defaultInfo = {
  description:
    "A makeup favorite chosen for quality and everyday results.",
  benefits: ["Quality formula", "Suitable for daily use", "Customer favorite"],
};

function Product() {
  const { addToCart } = useCart();

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [addedKey, setAddedKey] = useState(null);
  const handleAdd = (item, key) => {
    addToCart(item);
    setAddedKey(key);
    setTimeout(() => setAddedKey((k) => (k === key ? null : k)), 1500);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [promoIndex, setPromoIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((i) => (i + 1) % promoSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [promoIndex]);

  const categoryRef = useRef(null);
  const bestSellerRef = useRef(null);
  const bestSeller1Ref = useRef(null);
  const bestSeller2Ref = useRef(null);
  const bestSeller3Ref = useRef(null);
  const bestSeller4Ref = useRef(null);

  const sliderState = useRef(new WeakMap());

  useEffect(() => {
    const sliders = [
      [categoryRef, categories.length],
      [bestSellerRef, customerFavorites.length],
      [bestSeller1Ref, hydrationBarrierCare.length],
      [bestSeller2Ref, cleanseBodyCare.length],
      [bestSeller3Ref, serumsAmpoules.length],
      [bestSeller4Ref, sunCareProtection.length],
    ];

    sliders.forEach(([ref, count]) => {
      const el = ref.current;
      if (!el || !count) return;
      const cards = el.children;
      if (cards.length < count * 3) return;
      el.scrollTo({
        left: cards[count].offsetLeft - cards[0].offsetLeft,
        behavior: "instant",
      });
      sliderState.current.set(el, {
        index: count,
        count,
        busy: false,
        timer: null,
      });
    });
    return () => {
      sliders.forEach(([ref]) => {
        const el = ref.current;
        const state = el && sliderState.current.get(el);
        if (state?.timer) clearTimeout(state.timer);
      });
    };
  }, []);

  const scroll = (ref, direction) => {
    const el = ref.current;
    const state = el && sliderState.current.get(el);
    if (!state || state.busy) return;

    const cards = el.children;
    const nextIndex = state.index + (direction === "right" ? 1 : -1);
    state.busy = true;
    state.index = nextIndex;
    el.scrollTo({
      left: cards[nextIndex].offsetLeft - cards[0].offsetLeft,
      behavior: "smooth",
    });

    state.timer = setTimeout(() => {
      if (state.index >= state.count * 2) state.index -= state.count;
      else if (state.index < state.count) state.index += state.count;

      el.scrollTo({
        left: cards[state.index].offsetLeft - cards[0].offsetLeft,
        behavior: "instant",
      });
      state.busy = false;
    }, 800);
  };

  const renderProductCarousel = (
    title,
    subtitle,
    data,
    ref,
    isBest = false,
  ) => (
    <div className="mt-20 mb-20 relative max-w-[1320px] mx-auto px-4">
      <div className="mb-8 text-left">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-purple-500 block mb-1">
          {subtitle}
        </span>
        <h2 className="text-2xl sm:text-2xl md:text-xl font-black text-gray-900 tracking-tight">
          {title}
        </h2>
      </div>

      <div className="relative group/carousel">
        {!isBest && (
          <>
            <button
              onClick={() => scroll(ref, "left")}
              className="absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-gray-900 shadow-md border border-gray-100/80 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={20} strokeWidth={3} />
            </button>

            <button
              onClick={() => scroll(ref, "right")}
              className="absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-gray-900 shadow-md border border-gray-100/80 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight size={20} strokeWidth={3} />
            </button>
          </>
        )}

        <div
          ref={ref}
          className={`grid grid-flow-col auto-cols-[100%] sm:auto-cols-[calc(50%-12px)] lg:auto-cols-[calc(25%-18px)] gap-6 ${isBest ? "overflow-x-auto" : "overflow-x-hidden"} scrollbar-hide pb-6`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {(isBest ? data : [...data, ...data, ...data]).map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden p-3 w-full"
            >
              <div
                className={`relative w-full ${isBest ? "h-72 sm:h-80 p-2" : "h-56 sm:h-64 p-4"} bg-[#fbf9fb] rounded-xl flex items-center justify-center overflow-hidden mb-3`}
              >
                <span className="absolute top-2.5 left-2.5 bg-[#6b21a8] text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider z-10">
                  NEW
                </span>
                <button className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white hover:bg-gray-50 text-gray-400 hover:text-[#6b21a8] shadow-sm transition-all duration-200 z-10 cursor-pointer">
                  <Heart size={14} />
                </button>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col flex-grow justify-between px-1">
                <div>
                  <span className="text-[10px] font-bold text-[#6b21a8] uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>
                  <h3
                    className={`text-xs sm:text-sm font-bold text-gray-900 mb-1.5 group-hover:text-[#6b21a8] transition-colors line-clamp-2 leading-snug`}
                  >
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-bold text-gray-800">
                      {item.rating}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400">
                      ({item.reviews})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-[#f3f4f6] text-gray-500 text-[9px] font-medium px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-gray-100 mt-1">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-medium text-gray-400">
                      Price
                    </span>
                    <span className="text-base font-black text-gray-900">
                      {item.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedProduct(item)}
                      className="px-4 h-8 rounded-full border border-[#6b21a8] text-[#6b21a8] hover:bg-[#6b21a8] hover:text-white text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      onClick={() =>
                        handleAdd(item, `${title}-${item.id}-${index}`)
                      }
                      className={`w-8 h-8 rounded-full border border-[#6b21a8] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer ${
                        addedKey === `${title}-${item.id}-${index}`
                          ? "bg-[#6b21a8] text-white"
                          : "bg-white text-[#6b21a8] hover:bg-[#6b21a8] hover:text-white"
                      }`}
                    >
                      <SlBasket size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className=" min-h-screen bg-[#fdfbfd] px-6 sm:px-12 md:px-16 lg:px-25">
      {/* Top Banner Section */}
      <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-hidden shadow-sm bg-gray-50 -mt-24 mb-30">
        <div className="relative h-[280px] md:h-[320px] lg:h-[510px]">
          <img
            src="/image/banner11.jpg"
            alt="Skin care product banner"
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {renderProductCarousel(
        "Makeup Essentials",
        "Explore Collections",
        categories,
        categoryRef,
      )}

      {/* Promo Banners (3 slides, auto slide, full screen width) - កែប្រែត្រង់នេះឱ្យរូបភាពចេញពេញ វែងស្អាត និងមានចលនា */}
      <div className="w-screen relative left-1/2 -translate-x-1/2 my-16 mb-20 overflow-hidden">
        <div className="relative h-[850px] md:h-[250px] lg:h-[420px] bg-white text-white">
          {/* Slides */}
          <div
            className="flex h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${promoIndex * 100}%)` }}
          >
            {promoSlides.map((slide) => (
              <div
                key={slide.id}
                className="w-full h-full shrink-0 flex items-center justify-center"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover block"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {promoSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setPromoIndex(i)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 cursor-pointer ${
                  promoIndex === i ? "bg-[#0a6cff]" : "bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {renderProductCarousel(
        "Customer Favorites",
        "Most Popular",
        customerFavorites,
        bestSellerRef,
        true,
      )}
      {renderProductCarousel(
        "Cushions & Blush",
        "Trending Now",
        hydrationBarrierCare,
        bestSeller1Ref,
        true,
      )}
      {renderProductCarousel(
        "Tools & Brushes",
        "Featured Picks",
        cleanseBodyCare,
        bestSeller2Ref,
        true,
      )}
      {renderProductCarousel(
        "Lips",
        "Special Selection",
        serumsAmpoules,
        bestSeller3Ref,
        true,
      )}
      {renderProductCarousel(
        "Foundation & Finishing",
        "Exclusive Deals",
        sunCareProtection,
        bestSeller4Ref,
        true,
      )}

      {/* Product details popup */}
      {selectedProduct && (() => {
        const info = categoryInfo[selectedProduct.category] || defaultInfo;
        const description = selectedProduct.description || info.description;
        const benefits = selectedProduct.benefits || info.benefits;
        return (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-[28px] shadow-2xl grid grid-cols-1 md:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 shadow-md border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#6b21a8] hover:rotate-90 transition-all duration-300 cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Image side */}
              <div className="relative bg-gradient-to-br from-[#f3e8ff] via-[#faf5ff] to-[#fdf2f8] p-5 flex items-center justify-center min-h-[220px] md:min-h-[380px]">
                <span className="absolute top-5 left-5 bg-white/80 backdrop-blur text-[#6b21a8] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {selectedProduct.category}
                </span>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-52 md:h-[290px] object-contain mix-blend-multiply drop-shadow-xl"
                />
              </div>

              {/* Details side */}
              <div className="p-5 md:p-6 flex flex-col">
                <span className="text-[11px] font-bold text-pink-500 uppercase tracking-widest mb-2">
                  New Arrival
                </span>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug pr-8 mb-2">
                  {selectedProduct.name}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold">{selectedProduct.rating}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-400">
                    {selectedProduct.reviews} reviews
                  </span>
                </div>

                <div className="mb-3">
                  <span className="text-2xl font-extrabold text-[#6b21a8]">
                    {selectedProduct.price}
                  </span>
                </div>

                <div className="h-px bg-gray-100 mb-3" />

                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">
                  About this product
                </h4>
                <p className="text-xs md:text-[13px] text-gray-600 leading-relaxed mb-3">
                  {description}
                </p>

                <ul className="space-y-1.5 mb-3">
                  {benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs md:text-[13px] text-gray-700">
                      <span className="w-5 h-5 rounded-full bg-[#f3e8ff] text-[#6b21a8] flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProduct.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-[#f3f4f6] text-gray-600 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="mt-auto flex items-center justify-center gap-2 h-11 rounded-full bg-gradient-to-r from-[#6b21a8] to-[#843d85] hover:from-[#581c87] hover:to-[#70246f] text-white text-sm font-bold shadow-lg shadow-purple-300/50 transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <SlBasket size={16} />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export default Product;



