import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom";
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { 
  Truck, 
  ShieldCheck, 
  Headphones, 
  RotateCcw, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingCart, 
  Heart,
  Star 
} from 'lucide-react';

// Import the ProductModal component (adjust path if needed)
import ProductModal from './ProductModal';

import bg from '../assets/image/banner41.jpg';
import banner38 from '../assets/image/banner38.jpg';
import banner43 from '../assets/image/banner43.jpg';
import banner35 from '../assets/image/banner35.jpg';
import product42 from '../assets/image/product-42.jpg';
import product43 from '../assets/image/product-43.jpg';
import product44 from '../assets/image/product-44.jpg';
import product45 from '../assets/image/product-45.jpg';
import product46 from '../assets/image/product-46.jpg';
import product47 from '../assets/image/product-47.jpg';
import product48 from '../assets/image/product-48.jpg';
import product49 from '../assets/image/product-49.jpg';
import product50 from '../assets/image/product-50.jpg';
import product51 from '../assets/image/product-51.jpg';
import product52 from '../assets/image/product-52.jpg';
import product53 from '../assets/image/product-53.jpg';
import product54 from '../assets/image/product-54.jpg';
import product55 from '../assets/image/product-55.jpg';
import product56 from '../assets/image/product-56.jpg';
import product57 from '../assets/image/product-57.jpg';
import product58 from '../assets/image/product-58.jpg';
import product59 from '../assets/image/product-59.jpg';
import product60 from '../assets/image/product-60.jpg';
import product61 from '../assets/image/product-61.jpg';
import product62 from '../assets/image/product-62.jpg';
import product63 from '../assets/image/product-63.jpg';
import product64 from '../assets/image/product-64.jpg';
import product65 from '../assets/image/product-65.jpg';
import product66 from '../assets/image/product-66.jpg';
import product67 from '../assets/image/product-67.jpg';
import product68 from '../assets/image/product-68.jpg';
import product69 from '../assets/image/product-69.jpg';
import product70 from '../assets/image/product-70.jpg';
import product71 from '../assets/image/product-71.jpg';
import product72 from '../assets/image/product-72.jpg';
import product73 from '../assets/image/product-73.jpg';

const Home = () => {
  const [liked, setLiked] = useState([]);
  
  // State for Modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleLike = (id) =>
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  // Open modal when clicking "View"
  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = (item) => {
    console.log("Add to cart:", item);
  };

  const features = [
    {
      icon: <Truck className="w-8 h-8 text-black mb-2" />,
      title: "Swift Shipping Guaranteed",
      description: "Free and fast delivery right to your doorstep, every time.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-black mb-2" />,
      title: "Premium Product Quality",
      description: "Top-notch materials used for long lasting performance.",
    },
    {
      icon: <Headphones className="w-8 h-8 text-black mb-2" />,
      title: "Support Always Available",
      description: "Get 24/7 customer support whenever you need any help.",
    },
    {
      icon: <RotateCcw className="w-8 h-8 text-black mb-2" />,
      title: "Hassle-Free Returns",
      description: "Quick and easy returns with zero complications.",
    },
  ];

  const heroSlides = [
    {
      title: "Glow Up With Premium Beauty Product",
      subtitle: "RADIANT SKIN, REAL CONFIDENCE",
      description: "Scientifically proven skincare that nourishes, renews, and reveals your natural glow.",
      bgImage: bg,
    },
    {
      title: "Discover Your Perfect Skincare",
      subtitle: "EXPERTLY CRAFTED FOR YOU",
      description: "Find the perfect products tailored to your skin's unique needs.",
      bgImage: "https://i.pinimg.com/1200x/49/a3/d4/49a3d42a171d9d6b376f231dce194fd7.jpg",
    },
    {
      title: "Unlock Radiant Beauty",
      subtitle: "NATURE MEETS SCIENCE",
      description: "Experience the power of natural ingredients backed by scientific research.",
      bgImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1920",
    },
  ];

  const categories = [
    { name: "Skincare", image: product42, path: "/product/skincare" },
    { name: "Make up", image: product43, path: "/product/make_up" },
    { name: "Fragrance", image: product44, path: "/product/fragrance" },
    { name: "Haircare", image: product45, path: "/product/haircare" },
  ];

  const products = [
    { id: 1, category: "Serum", tag: "Brightening", name: "Byoma Serum", title: "Byoma Serum", price: 45.50, rating: 5, reviews: 90, image: product46, isNew: true },
    { id: 2, category: "Moisturizer", tag: "Hydrating", name: "Daily Saviour Cream", title: "Daily Saviour Cream", price: 45.50, rating: 5, reviews: 90, image: product47, isNew: true },
    { id: 3, category: "Moisturizer", tag: "Barrier Care", name: "Good Barrier Moisturizer", title: "Good Barrier Moisturizer", price: 39.00, rating: 5, reviews: 90, image: product48, isNew: true },
    { id: 4, category: "Lip", tag: "Glossy Finish", name: "Tinted Pink Lipgloss", title: "Tinted Pink Lipgloss", price: 15.00, rating: 5, reviews: 90, image: product49, isNew: true },
    { id: 5, category: "Serum", tag: "Brightening", name: "Vitamin C Serum", title: "Vitamin C Serum", price: 55.00, rating: 4, reviews: 75, image: product50, isNew: true },
    { id: 6, category: "Night Cream", tag: "Anti-Aging", name: "Retinol Night Cream", title: "Retinol Night Cream", price: 48.00, rating: 5, reviews: 112, image: product51, isNew: false },
    { id: 7, category: "Serum", tag: "Hydrating", name: "Hyaluronic Acid", title: "Hyaluronic Acid", price: 35.00, rating: 4, reviews: 88, image: product52, isNew: true },
    { id: 8, category: "Hair Care", tag: "Shine", name: "L'Oreal Paris Extraordinary Oil Hair Serum", title: "L'Oreal Paris Extraordinary Oil Hair Serum", price: 42.00, rating: 5, reviews: 95, image: product53, isNew: false },
    { id: 9, category: "Body Care", tag: "Moisture", name: "Vaseline Petroleum Jelly", title: "Dermatologists Share the Products Your Skin Needs", price: 42.00, rating: 5, reviews: 95, image: product54, isNew: false },
    { id: 10, category: "Lipstick", tag: "Matte", name: "Neva lipstick", title: "Neva lipstick", price: 42.00, rating: 5, reviews: 95, image: product55, isNew: false },
    { id: 11, category: "Skincare", tag: "Gentle", name: "PHA Gentle Pads", title: "PHA Gentle Pads", price: 44.00, rating: 5, reviews: 95, image: product56, isNew: false },
    { id: 12, category: "Sunscreen", tag: "UV Protection", name: "Hybrid Beauty Sunscreen Spf40", title: "Hybrid Beauty Sunscreen Spf40", price: 45.00, rating: 5, reviews: 95, image: product57, isNew: false },
    { id: 13, category: "Moisturizer", tag: "Barrier Care", name: "Good Barrier Moisturizer", title: "Good Barrier Moisturizer", price: 39.00, rating: 5, reviews: 95, image: product58, isNew: false },
    { id: 14, category: "Cream", tag: "Hydrating", name: "Medicube Capsule Cream", title: "Medicube Capsule Cream", price: 42.00, rating: 5, reviews: 95, image: product59, isNew: false },
  ];

  const discountedProducts = [
    { id: 1, name: "Anua Serum in Peach Water", tag: "Brightening", discount: "-20%", originalPrice: "$45.50", price: "$36.40", rating: 5, reviews: 90, image: product60 },
    { id: 2, name: "Q.SUPERME Face Cream", tag: "Hydrating", discount: "-50%", originalPrice: "$45.50", price: "$22.75", rating: 5, reviews: 90, image: product61 },
    { id: 3, name: "Product Name", tag: "Gentle Cleansing", discount: "-10%", originalPrice: "$45.50", price: "$40.95", rating: 5, reviews: 90, image: product62 },
    { id: 4, name: "CHANEL COCO", tag: "Eau de Parfum", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product63 },
    { id: 5, name: "Lip Oil", tag: "Nourishing", discount: "-40%", originalPrice: "$115.00", price: "$58.00", rating: 5, reviews: 90, image: product64 },
    { id: 6, name: "M.A.C's Petal Power Collection Is Why the Color Pink Was Invented: EXCLUSIVE", tag: "Limited Edition", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product65 },
    { id: 7, name: "Ninetynine Dreams 140PCs Moon Light Style Nail Art Decoration Set", tag: "Nail Art", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product66 },
    { id: 8, name: "The #1 Mascara in the World", tag: "Volumizing", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product67 },
    { id: 9, name: "HUDA BEAUTY Basic B Sponge", tag: "Blending", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product68 },
    { id: 10, name: "Coco makeup sponge", tag: "Soft Blend", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product69 },
    { id: 11, name: "White Eye Pencil", tag: "Eye Makeup", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product70 },
    { id: 12, name: "Eyelashes Curler", tag: "Lash Curl", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product71 },
    { id: 13, name: "blush", tag: "Natural Glow", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product72 },
    { id: 14, name: "lipstick", tag: "Long Lasting", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: product73 },
    { id: 15, name: "nars blush", tag: "Radiant Finish", discount: "-40%", originalPrice: "$115.00", price: "$69.00", rating: 5, reviews: 90, image: "https://i.pinimg.com/736x/0c/0d/05/0c0d0511bac804d422e13228494621b5.jpg" },
  ];

  return (
    <div className="w-full font-sans antialiased mt-[-11%]">
      {/* Hero Section */}
      <section className="bg-[#6B4BB1] text-white flex items-center overflow-hidden mt-[5%]">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="w-full h-[510px]"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div 
                className="relative mx-auto w-full h-[510px] px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 items-center bg-cover bg-center overflow-hidden"
                style={{ backgroundImage: `url(${slide.bgImage})` }}
              >
                <div className="absolute inset-0 bg-black/30 -z-0"></div>
                <div className="relative z-10 max-w-sm space-y-3 py-4 ml-[10%]">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-purple-200">
                    {slide.subtitle}
                  </span>
                  <h1 className="text-2xl md:text-3xl font-bold leading-tight text-white">
                    {slide.title}
                  </h1>
                  <p className="text-purple-100 text-xs leading-relaxed">
                    {slide.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Feature Cards Section */}
      <section className="bg-[#9f0e95] py-6 px-6">
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ml-[10%] mr-[10%]">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-4 text-center flex flex-col items-center justify-center shadow-md transition-transform hover:-translate-y-1"
            >
              {feature.icon}
              <h3 className="text-black font-bold text-sm mb-1">{feature.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[180px]">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop By Category Section */}
      <section className="bg-white py-16 px-6 mt-[40px]">
        <div className="w-[90%] mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-black">Shop by Category</h2>
          </div>

          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {categories.map((category, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="w-full h-[350px] rounded-2xl overflow-hidden mb-3 bg-white shadow-lg">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-black font-semibold text-sm capitalize">{category.name}</h4>
                  <Link
                    to={category.path}
                    className="text-gray-600 text-lg mt-1 flex items-center hover:text-black transition-colors"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Best Seller Section */}
      <section className="bg-white px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-tight inline-block relative">
            Best Seller
          </h2>
        </div>

        <div className="w-[97%] mx-auto relative mb-23">
          <button
            type="button"
            aria-label="Previous"
            className="bs-prev absolute left-[-15px] md:left-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={3} />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="bs-next absolute right-[-15px] md:right-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={3} />
          </button>

          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            slidesPerGroup={1}
            loop={true}
            navigation={{ prevEl: '.bs-prev', nextEl: '.bs-next' }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 18 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="pb-6"
          >
            {products.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col justify-between relative group h-[520px]">
                  {item.isNew && (
                    <span className="absolute top-3 left-3 bg-[#6b21a8] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-sm z-10">
                      NEW
                    </span>
                  )}

                  <button
                    onClick={() => toggleLike(item.id)}
                    aria-label="Add to wishlist"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition z-10"
                  >
                    <Heart className={`w-4 h-4 ${liked.includes(item.id) ? "text-rose-500 fill-rose-500" : "text-gray-500"}`} />
                  </button>

                  {/* Smaller image box, whole photo visible (no cropping) */}
                  <div className="h-[320px] w-full mb-3 flex items-center justify-center overflow-hidden rounded-lg bg-[#faf7fb] p-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-xs font-bold uppercase text-[#6b21a8]">{item.category}</span>
                      <h3 className="font-semibold text-sm md:text-base text-gray-900 truncate">{item.title}</h3>

                      <div className="flex items-center gap-1 my-1">
                        <div className="flex text-amber-400">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <span className="text-sm text-gray-700 font-medium">({item.reviews})</span>
                      </div>

                      <div className="mt-1">
                        <span className="inline-block text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">{item.tag}</span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between mt-2 pt-2 border-t border-gray-100">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-400">Price</span>
                        <span className="font-bold text-xl text-gray-900">${item.price.toFixed(2)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Open Pop-Up Modal on Click */}
                        <button
                          onClick={() => handleOpenModal(item)}
                          className="px-3 py-1.5 text-xs font-bold text-[#7d3278] border border-[#7d3278] rounded-full hover:bg-[#7d3278] hover:text-white transition-colors"
                        >
                          View
                        </button>
                        <button 
                          onClick={() => handleAddToCart(item)}
                          aria-label="Add to cart"
                          className="bg-white text-[#7d3278] border border-[#7d3278] hover:bg-[#7d3278] hover:text-white p-2.5 rounded-full transition-colors flex items-center justify-center active:scale-95"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Banner Promo Section */}
      <section className="bg-[#833b81] w-full mb-23">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="w-full h-[400px] md:h-[500px]"
        >
          {[
            { title: "Spring Beauty Sale", image: banner38 },
            { title: "Summer Glow Collection", image: banner43 },
            { title: "Luxury Skincare", image: banner35 },
          ].map((banner, index) => (
            <SwiperSlide key={index}>
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Monthly Best Selling Section */}
      <section className="bg-white px-6 py-12 mb-5">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-tight inline-block relative">
            Monthly Best Selling
          </h2>
        </div>

        <div className="w-[97%] mx-auto relative">
          <button
            type="button"
            aria-label="Previous"
            className="ms-prev absolute left-[-15px] md:left-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={3} />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="ms-next absolute right-[-15px] md:right-[-22px] top-[32%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-105 transition"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={3} />
          </button>

          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={1}
            slidesPerGroup={1}
            loop={true}
            navigation={{ prevEl: '.ms-prev', nextEl: '.ms-next' }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 18 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="pb-6"
          >
            {discountedProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col justify-between relative group h-[520px]">
                  {product.discount && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-sm z-10">
                      {product.discount}
                    </span>
                  )}

                  <button
                    onClick={() => toggleLike(`m${product.id}`)}
                    aria-label="Add to wishlist"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-105 transition z-10"
                  >
                    <Heart className={`w-4 h-4 ${liked.includes(`m${product.id}`) ? "text-rose-500 fill-rose-500" : "text-gray-500"}`} />
                  </button>

                  {/* Smaller image box, whole photo visible (no cropping) */}
                  <div className="h-[320px] w-full mb-3 flex items-center justify-center overflow-hidden rounded-lg bg-[#faf7fb] p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-semibold text-sm md:text-base text-gray-900 truncate">{product.name}</h3>

                      <div className="flex items-center gap-1 my-1">
                        <div className="flex text-amber-400">
                          {[...Array(product.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <span className="text-sm text-gray-700 font-medium">({product.reviews})</span>
                      </div>

                      <div className="mt-1">
                        <span className="inline-block text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">{product.tag}</span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between mt-2 pt-2 border-t border-gray-100">
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                        <span className="font-bold text-xl text-gray-900">{product.price}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Open Pop-Up Modal on Click */}
                        <button
                          onClick={() => handleOpenModal({
                            ...product,
                            title: product.name,
                            price: Number(String(product.price).replace(/[^0-9.]/g, "")),
                          })}
                          className="px-3 py-1.5 text-xs font-bold text-[#7d3278] border border-[#7d3278] rounded-full hover:bg-[#7d3278] hover:text-white transition-colors"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleAddToCart(product)}
                          aria-label="Add to cart"
                          className="bg-white text-[#7d3278] border border-[#7d3278] hover:bg-[#7d3278] hover:text-white p-2.5 rounded-full transition-colors flex items-center justify-center active:scale-95"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Render Product Pop-Up Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default Home;


