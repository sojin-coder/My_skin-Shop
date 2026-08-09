import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link, useNavigate } from "react-router-dom";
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
  ShoppingCart, 
  Eye,
  Star 
} from 'lucide-react';
import bg from '../assets/image/bg7.jpg';

const Home = () => {
  const navigate = useNavigate();
  
  const features = [
    {
      icon: <Truck className="w-15 h-15 text-black mb-2" />,
      title: "Swift Shipping Guaranteed",
      description: "Free and fast delivery right to your doorstep, every time.",
    },
    {
      icon: <ShieldCheck className="w-15 h-15 text-black mb-2" />,
      title: "Premium Product Quality",
      description: "Top-notch materials used for long lasting performance.",
    },
    {
      icon: <Headphones className="w-15 h-15 text-black mb-2" />,
      title: "Support Always Available",
      description: "Get 24/7 customer support whenever you need any help.",
    },
    {
      icon: <RotateCcw className="w-15 h-15 text-black mb-2" />,
      title: "Hassle-Free Returns",
      description: "Quick and easy returns with zero complications.",
    },
  ];

  // Hero Slides Data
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
      bgImage: "https://www.theseraphimstore.com/cdn/shop/files/IMG_1594_d223dd78-67b6-484c-8edb-c4012e173226.jpg?v=1744827742&width=2828",
    },
    {
      title: "Unlock Radiant Beauty",
      subtitle: "NATURE MEETS SCIENCE",
      description: "Experience the power of natural ingredients backed by scientific research.",
      bgImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1920",
    },
  ];

  const categories = [
    {
      name: "Skincare",
      image: "https://www.skincenterofsouthmiami.com/wp-content/uploads/2018/06/Skin-Center-of-South-Miami-Facials-and-Skin-Care.jpg",
      path: "/product/skincare",
    },
    {
      name: "Make up",
      image: "https://www.theseraphimstore.com/cdn/shop/files/IMG_1594_d223dd78-67b6-484c-8edb-c4012e173226.jpg?v=1744827742&width=2828",
      path: "/product/make_up",
    },
    {
      name: "Fragrance",
      image: "https://media.istockphoto.com/id/2148769570/photo/female-hands-holding-a-bottle-of-perfume-in-natural-morning-light.jpg?s=612x612&w=0&k=20&c=pneG75JUpT6ni_k_9GVBgE6B1JyFFixCuDqca8tNUSY=",
      path: "/product/fragrance",
    },
    {
      name: "Haircare",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg8sfvPKnvwEvc-Ug1mUV68ZH0TDZrbgFvgsRXAcgA4I7I8YnJMuG_8f_D&s=10",
      path: "/product/haircare",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Byoma Serum",
      title: "Byoma Serum",
      price: 45.50,
      rating: 5,
      reviews: 90,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=60",
      isNew: true,
    },
    {
      id: 2,
      name: "Daily Saviour Cream",
      title: "Daily Saviour Cream",
      price: 45.50,
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/f3/ad/52/f3ad52db7775be4382797e12aca5934e.jpg",
      isNew: true,
    },
    {
      id: 3,
      name: "Good Barrier Moisturizer",
      title: "Good Barrier Moisturizer",
      price: 39.00,
      rating: 5,
      reviews: 90,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&auto=format&fit=crop&q=60",
      isNew: true,
    },
    {
      id: 4,
      name: "Tinted Pink Lipgloss",
      title: "Tinted Pink Lipgloss",
      price: 15.00,
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/1200x/98/d1/92/98d192969dfbe982f4dbf1377eb2a0ea.jpg",
      isNew: true,
    },
    {
      id: 5,
      name: "Vitamin C Serum",
      title: "Vitamin C Serum",
      price: 55.00,
      rating: 4,
      reviews: 75,
      image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=500&auto=format&fit=crop&q=60",
      isNew: true,
    },
    {
      id: 6,
      name: "Retinol Night Cream",
      title: "Retinol Night Cream",
      price: 48.00,
      rating: 5,
      reviews: 112,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&auto=format&fit=crop&q=60",
      isNew: false,
    },
    {
      id: 7,
      name: "Hyaluronic Acid",
      title: "Hyaluronic Acid",
      price: 35.00,
      rating: 4,
      reviews: 88,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=60",
      isNew: true,
    },
    {
      id: 8,
      name: "L'Oreal Paris Extraordinary Oil Hair Serum",
      title: "L'Oreal Paris Extraordinary Oil Hair Serum",
      price: 42.00,
      rating: 5,
      reviews: 95,
      image: "https://i.pinimg.com/736x/89/5c/36/895c36c0a9ec992ab1772754a7c980b1.jpg",
      isNew: false,
    },
    {
      id: 9,
      name: "Vaseline Petroleum Jelly",
      title: "Dermatologists Share the Products Your Skin Needs",
      price: 42.00,
      rating: 5,
      reviews: 95,
      image: "https://i.pinimg.com/236x/85/f0/ec/85f0ec6133d1074260949b654191b24c.jpg",
      isNew: false,
    },
    {
      id: 10,
      name: "Neva lipstick",
      title: "Neva lipstick",
      price: 42.00,
      rating: 5,
      reviews: 95,
      image: "https://i.pinimg.com/736x/9d/e7/d6/9de7d6f37597e63c550807a4af705d87.jpg",
      isNew: false,
    },
    {
      id: 11,
      name: "PHA Gentle Pads",
      title: "PHA Gentle Pads",
      price: 44.00,
      rating: 5,
      reviews: 95,
      image: "https://static.wixstatic.com/media/92ef81_a5f9f351dc7b4f86a0de819817249211~mv2.jpg/v1/fill/w_228,h_303,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/92ef81_a5f9f351dc7b4f86a0de819817249211~mv2.jpg",
      isNew: false,
    },
    {
      id: 12,
      name: "Hybrid Beauty Sunscreen Spf40",
      title: "Hybrid Beauty Sunscreen Spf40",
      price: 45.00,
      rating: 5,
      reviews: 95,
      image: "https://static.wixstatic.com/media/92ef81_e798da2ce4f44ada8af56f457b476af4~mv2.jpg/v1/fill/w_590,h_590,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/92ef81_e798da2ce4f44ada8af56f457b476af4~mv2.jpg",
      isNew: false,
    },
    {
      id: 13,
      name: "Good Barrier Moisturizer",
      title: "Good Barrier Moisturizer",
      price: 39.00,
      rating: 5,
      reviews: 95,
      image: "https://static.wixstatic.com/media/92ef81_e4027cb7f01c40429e4301aa49ec3dde~mv2.jpg/v1/fill/w_590,h_590,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/92ef81_e4027cb7f01c40429e4301aa49ec3dde~mv2.jpg",
      isNew: false,
    },
    {
      id: 14,
      name: "Medicube Capsule Cream",
      title: "Medicube Capsule Cream",
      price: 42.00,
      rating: 5,
      reviews: 95,
      image: "https://i.pinimg.com/1200x/9f/72/b8/9f72b80ef205b6c761dfe1355f8c2048.jpg",
      isNew: false,
    },
    {
      id: 15,
      name: "L'Oreal Paris Extraordinary Oil Hair Serum",
      title: "L'Oreal Paris Extraordinary Oil Hair Serum",
      price: 42.00,
      rating: 5,
      reviews: 95,
      image: "https://i.pinimg.com/736x/9b/77/a7/9b77a714a366aa298f73f9d6c06ca453.jpg",
      isNew: false,
    },
  ];

  const discountedProducts = [
    {
      id: 1,
      name: "Byoma Serum",
      discount: "-20%",
      originalPrice: "$45.50",
      price: "$36.40",
      rating: 5,
      reviews: 90,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      name: "Daily Saviour Cream",
      discount: "-50%",
      originalPrice: "$45.50",
      price: "$22.75",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/0c/66/be/0c66bef468f761e012442accd7cfaec0.jpg",
    },
    {
      id: 3,
      name: "Good Barrier Moisturizer",
      discount: "-10%",
      originalPrice: "$45.50",
      price: "$40.95",
      rating: 5,
      reviews: 90,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      name: "CHANEL COCO",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 5,
      name: "goop beauty Clean Nourishing Lip Balm Trio",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$58.00",
      rating: 5,
      reviews: 90,
      image: "https://www.dermstore.com/images?url=https://static.thcdn.com/productimg/original/17756369-1945321252095653.jpg&format=webp&auto=avif&width=640&height=640&fit=crop",
    },
    {
      id: 6,
      name: "M.A.C's Petal Power Collection Is Why the Color Pink Was Invented: EXCLUSIVE",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/86/84/6c/86846c8a6cc8f6504fed5d544126c70e.jpg",
    },
    {
      id: 7,
      name: "Ninetynine Dreams 140PCs Moon Light Style Nail Art Decoration Set",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/1200x/2a/68/2f/2a682fe1c857bb438e276e70dcfe1bf7.jpg",
    },
    {
      id: 8,
      name: "The #1 Mascara in the World",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/37/d9/0b/37d90b6980728fc87efc9b49c5dee621.jpg",
    },
    {
      id: 9,
      name: "HUDA BEAUTY Basic B Sponge",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/1200x/51/dd/9c/51dd9c46204fb033ed90a15153c582b3.jpg",
    },
    {
      id: 10,
      name: "Coco makeup sponge",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/1200x/6f/10/3e/6f103e776458a6e97ab81516c8eefe57.jpg",
    },
    {
      id: 11,
      name: "White Eye Pencil",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/05/0c/46/050c463e9dd57120f8c6637144b44a6a.jpg",
    },
    {
      id: 12,
      name: "Eyelashes Curler",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/e1/4b/07/e14b0751d8340e31cec731b908f7f7cf.jpg",
    },
    {
      id: 13,
      name: "blush",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/21/ae/ee/21aeee3d3ef0cc4a4178411f02a073f3.jpg",
    },
    {
      id: 14,
      name: "lipstick",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/b7/da/f9/b7daf910dff7e72a2e735bc3a8c62aff.jpg",
    },
    {
      id: 15,
      name: "nars blush",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/0c/0d/05/0c0d0511bac804d422e13228494621b5.jpg",
    },
    {
      id: 16,
      name: "NARS • Laguna Bronzer",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/61/51/63/6151638a553769a022643b7c2a06512f.jpg",
    },
    {
      id: 17,
      name: "Kiko Milano Creamy Colour Comfort Lip Liner",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/18/35/01/1835016ab1f636475ff06aeac3773160.jpg",
    },
    {
      id: 18,
      name: "Kiko Milano Lipgloss",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/27/4d/f5/274df5ec6e119c3b9899f85b63650602.jpg",
    },
    {
      id: 19,
      name: "KIKO Milano 3D Hydra Lipgloss",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/12/b5/a2/12b5a25201b751e8a8626c182c749a85.jpg",
    },
    {
      id: 20,
      name: "C E Ferulic dermatologist review wrinkles",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/9e/31/d6/9e31d6487db2f601d7ed34e77aae7c81.jpg",
    },
    {
      id: 21,
      name: "Face Sunscreen SPF 50+",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/e5/19/09/e51909dbc74fdf7247bce213f79bfae6.jpg",
    },
    {
      id: 22,
      name: "Eye Cream",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/20/f1/65/20f1655393dcd624a1d45728b2fae05a.jpg",
    },
    {
      id: 23,
      name: "Moisturizer",
      discount: "-40%",
      originalPrice: "$115.00",
      price: "$69.00",
      rating: 5,
      reviews: 90,
      image: "https://i.pinimg.com/736x/37/dc/5a/37dc5aceda3c8329bd345ddd13a5309a.jpg",
    },
  ];

  const openProductDetail = (product) => {
      navigate(`/product-detail/${product.id}`, {
    state: { product },
  });
  };

  const handleBuyNow = (item) => {
    console.log("Buy now:", item);
  };

  const addToCart = (item) => {
    console.log("Add to cart:", item);
  };

  return (
    <div className="w-full font-sans antialiased mt-[-12%]">
      {/* Hero Section with Swiper */}
      <section className="bg-[#6B4BB1] min-h-[480px] text-white flex items-center overflow-hidden py-12 md:py-0 mt-[5%]">
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          className="w-full h-[700px]"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div 
                className="relative mx-auto w-full h-[700px] px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 items-center bg-cover bg-center rounded-2xl overflow-hidden"
                style={{ backgroundImage: `url(${slide.bgImage})` }}
              >
                <div className="absolute inset-0 bg-black/30 -z-0"></div>
                
                <div className="relative z-10 max-w-md space-y-4 py-8 ml-[20%]">
                  <span className="text-xs uppercase tracking-widest font-semibold text-purple-200">
                    {slide.subtitle}
                  </span>
                  
                  <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
                    {slide.title}
                  </h1>

                  <p className="text-purple-100 text-sm leading-relaxed pt-2">
                    {slide.description}
                  </p>

                  <div className="pt-4">
                    <button className="bg-[#782372] hover:bg-[#621d5d] text-white text-sm font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center space-x-2">
                      <span>Shop Now</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Feature Cards Section */}
      <section className="bg-[#782372] py-12 px-6">
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ml-[10%] mr-[10%]">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 text-center flex flex-col items-center justify-center shadow-md transition-transform hover:-translate-y-1"
            >
              {feature.icon}
              <h3 className="text-black font-bold text-xl mb-1">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-lg leading-relaxed max-w-[200px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop By Category Section with Swiper */}
      <section className="bg-[#FBEBF3] py-16 px-6">
        <div className="w-[90%] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-black inline-block relative pb-2 border-b-2 border-[#782372]">
              Shop by Category
            </h2>
          </div>

          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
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
                  
                  <h4 className="text-black font-semibold text-sm capitalize">
                    {category.name}
                  </h4>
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

      {/* Best Seller Section with Swiper */}
      <section className="bg-[#fce7ed] px-6 py-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-tight inline-block relative">
            Best Seller
            <span className="block h-1 bg-[#833b81] w-3/4 mx-auto mt-1 rounded-full"></span>
          </h2>
        </div>

        <div className="w-[85%] mx-auto">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {products.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="relative h-[450px] overflow-hidden rounded-3xl group cursor-pointer shadow-xl bg-white">
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={item.title} 
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-center text-white p-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <h3 className="text-3xl font-bold mb-3 text-center">{item.title}</h3>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center text-yellow-400">
                        <Star size={20} fill="currentColor" />
                        <span className="ml-1 text-white font-semibold">{item.rating}</span>
                      </div>
                      <span className="text-2xl font-bold text-[#7d3278]">${item.price.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex gap-3">
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          addToCart(item); 
                        }} 
                        className="px-8 py-3 bg-[#7d3278] text-white rounded-2xl font-bold hover:bg-[#b43dac] transition-all"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>

                  {/* Quick View Button */}
                  <button
                    onClick={() => openProductDetail(item)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-gray-800 px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium transition-all duration-300 whitespace-nowrap z-20"
                  >
                    <Eye className="w-4 h-4" />
                    Quick View
                  </button>

                  {/* Bottom Label (Visible when not hovering) */}
                  <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent py-6 text-center group-hover:opacity-0 transition-opacity duration-500 pointer-events-none">
                    <span className="text-white text-xl font-semibold">{item.title}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Banner Promo Section with Swiper */}
      <section className="bg-[#833b81] text-white px-8 py-12 md:py-16">
        <div className="w-[85%] mx-auto">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            className="pb-12"
          >
            {[
              {
                title: "Spring Beauty Sale",
                subtitle: "Up to 30% Off",
                image: "https://png.pngtree.com/thumb_back/fw800/background/20260104/pngtree-premium-skincare-collection-sale-banner-with-30-off-image_20969235.webp",
              },
              {
                title: "Summer Glow Collection",
                subtitle: "New Arrivals",
                image: "https://studio.pinotspalette.com/federal-way/images/summer-skin-care-routine.jpg",
              },
              {
                title: "Luxury Skincare",
                subtitle: "Premium Selection",
                image: "https://img.magnific.com/free-photo/woman-home-applying-cream-mask_1303-24618.jpg?semt=ais_test_b&w=740&q=80",
              },
            ].map((banner, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="space-y-6 text-center md:text-left flex-1 ml-[10%]">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                      {banner.title} <br />
                      {banner.subtitle}
                    </h2>
                    <button className="bg-[#71286f] hover:bg-[#5a1f59] border border-[#a24f9f] text-white font-bold py-3 px-8 rounded-xl text-lg shadow-md transition-all duration-200 active:scale-95">
                      Shop New
                    </button>
                  </div>

                  <div className="w-full md:w-1/2 flex justify-center">
                    <div className="overflow-hidden rounded-lg shadow-xl max-w-md w-full">
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Monthly Best Selling Section with Swiper */}
      <section className="bg-[#fce7ed] px-6 py-12 mb-5">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-tight inline-block relative">
            Monthly Best Selling
            <span className="block h-0.5 bg-[#7d3278] w-2/3 mx-auto mt-1 rounded-full"></span>
          </h2>
        </div>

        <div className="w-[85%] mx-auto">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: { 
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
              1024: { 
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="pb-12"
          >
            {discountedProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between relative group h-[450px]">
                  {product.discount && (
                    <span className="absolute top-3 right-3 bg-red-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-sm z-10">
                      {product.discount}
                    </span>
                  )}

                  <div className="h-[300px] w-full mb-3 flex items-center justify-center overflow-hidden rounded-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain p-2 group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-bold text-xl text-gray-900 truncate">
                        {product.name}
                      </h3>

                      <div className="flex items-center gap-1 my-1">
                        <div className="flex text-amber-400">
                          {[...Array(product.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-current" />
                          ))}
                        </div>
                        <span className="text-lg text-gray-700 font-medium">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between mt-2">
                      <div className="flex flex-col">
                        <span className="text-[20px] text-gray-400 line-through -mb-1">
                          {product.originalPrice}
                        </span>
                        <span className="font-bold text-2xl text-gray-900">
                          {product.price}
                        </span>
                      </div>

                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-[#7d3278] hover:bg-[#652761] text-white p-2.5 rounded-full transition-colors flex items-center justify-center shadow-sm active:scale-95"
                      >
                        <ShoppingCart className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
};

export default Home;