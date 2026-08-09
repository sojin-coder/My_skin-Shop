
import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ShoppingCart,
  Star,
  CheckCircle,
  Users,
  Award,
  FlaskConical,
  Sparkles,
  Search,
  Heart,
  Eye,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const NewArrivals = () => {
  const navigate = useNavigate();

  // =========================
  // STATE
  // =========================
  const [activeCategory, setActiveCategory] = useState("All Product");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  // =========================
  // CATEGORIES
  // =========================
  const categories = [
    "All Product",
    "Oily Skin",
    "Dry Skin",
    "Acne Prone",
    "Make up",
  ];

  // =========================
  // PRODUCTS
  // =========================
  const products = [
    {
      id: 1,
      name: "Serum",
      title: "Hydra-Glow Niacinamide Serum",
      price: "28.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://i.pinimg.com/1200x/f8/07/40/f80740a8771d68dc252afca591d11c58.jpg",
      skinType: ["Oily Skin", "Acne Prone"],
      isNew: true,
      isBestSeller: true,
    },
    {
      id: 2,
      name: "Softener",
      title: "Ongredients Skin Barrier Calming Softener 250ml",
      price: "22.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://sokoskins.shop/cdn/shop/files/Ongredients_Skin_Barrier_Calming_Softener_250ml_D5_540x.jpg?v=1785500248",
      skinType: ["Dry Skin", "Sensitive Skin"],
      isNew: true,
    },
    {
      id: 3,
      name: "Stretch Mark Cream",
      title: "Derma:B Stretch Mark Safe Cream 180ml",
      price: "20.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://sokoskins.shop/cdn/shop/files/rbv8hll32dj2evqf5qr420st4ggvx6x4_1024x1024@2x.webp?v=1785498455",
      skinType: ["Dry Skin"],
      isNew: true,
    },
    {
      id: 4,
      name: "Cleanser",
      title: "Ongredients Skin Barrier Moisture Deep Cleanser 120ml",
      price: "18.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://sokoskins.shop/cdn/shop/files/61ityqCScnL._SL1500_1024x1024@2x.jpg?v=1785499540",
      skinType: ["Dry Skin", "Oily Skin"],
      isNew: true,
    },
    {
      id: 5,
      name: "Mask",
      title:
        "Centellian24 Madeca TECA Retinolsome 0.2 Firming Serum Mask 7EA",
      price: "15.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://sokoskins.shop/cdn/shop/files/XXL_p0225064395_540x.webp?v=1785497775",
      skinType: ["Dry Skin"],
      isNew: true,
    },
    {
      id: 6,
      name: "Mask",
      title:
        "SKIN1004 Madagascar Centella Poremizing Glow Wrapping Mask 100ml",
      price: "24.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://sokoskins.shop/cdn/shop/files/746B1E1CBA0C4FB4BD762D7F692C9715_500x500177690685872326356c7084c9_300x300.png?v=1784735285",
      skinType: ["Oily Skin", "Acne Prone"],
      isNew: true,
    },
    {
      id: 7,
      name: "Perfume",
      title: "Black Musk Eau de Toilette 30ML",
      price: "119.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://thebodyshop.com.kh/media/catalog/product/cache/1/small_image/408x408/9df78eab33525d08d6e5fb8d27136e95/b/l/black-musk-eau-de-toilette-1040770-30ml-2-640x640_1_.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 8,
      name: "Perfume",
      title:
        "Nautica Voyage Eau De Toilette, Cologne and Fragrance For Men, Fresh",
      price: "200.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://m.media-amazon.com/images/I/51S3W4tnDbL._SY355_.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 9,
      name: "Perfume",
      title: "Gucci Bloom EDP for Women 100 ml",
      price: "168.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://www.romanson-cambodia.com/wp-content/uploads/8005610481005-300x300.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 10,
      name: "Foundation",
      title: "Lancome Teint Miracle Foundation Serum 30ml",
      price: "68.90",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/z/zp/zpdfo6kq3moe.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 11,
      name: "Lip gloss",
      title: "Dior Addict Lip Maximizer",
      price: "32.45",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/f/fd/fdpt8yovj6iv.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 12,
      name: "Lip gloss",
      title: "Babor Ultra Shine Lip Gloss",
      price: "11.45",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/3/3m/3mexq7jes2sd.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 13,
      name: "Lip Balm",
      title: "J&IN Colors lasting Lip balm",
      price: "3.50",
      rating: 4.8,
      reviews: 42,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbkFLw46uAV5sSr47ACKjc6Jy6a2JE9CPnUVvFXSmJ9sUc03nGNCHIyhV5&s=10",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 14,
      name: "Lip Balm",
      title: "Phka Romyal",
      price: "10.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://pichpisey.shop/_next/image?url=https%3A%2F%2Fpichpiseyshop.sgp1.digitaloceanspaces.com%2F1781089259897-1775797227140-Romyol.png&w=384&q=75",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 15,
      name: "Lip Balm",
      title: "Phka Malis",
      price: "10.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://pichpisey.shop/_next/image?url=https%3A%2F%2Fpichpiseyshop.sgp1.digitaloceanspaces.com%2F1781089254472-1775797231493-Malis.png&w=384&q=75",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 16,
      name: "Lip Balm",
      title: "Phka Trabekprei",
      price: "10.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://pichpisey.shop/_next/image?url=https%3A%2F%2Fpichpiseyshop.sgp1.digitaloceanspaces.com%2F1781089265561-1775811348538-Trabekprei.png&w=384&q=75",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 17,
      name: "Night Cream",
      title: "Night Cream Miss Sun Flower",
      price: "8.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://s9.kh1.co/__image/w=600,h=600,fit=cover/d5/d52fc3f518bc6146aedb3e0fdcc34953880f07ac.png",
      skinType: ["Dry Skin"],
      isNew: true,
    },
    {
      id: 18,
      name: "Sunscreen",
      title: "Primer Sunscreen 2in1",
      price: "8.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwP5-nqbX8q4cWAch1KFdRhvzaJ8JLy8BPq3VozfpmrqUpsv8dk2_cLD_m&s=10",
      skinType: ["Oily Skin"],
      isNew: true,
    },
    {
      id: 19,
      name: "Sunscreen",
      title: "BB Filter Sunscreen",
      price: "8.00",
      rating: 4.8,
      reviews: 42,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaOgiLGYnOKaDPWyMwfox9ofv8ZtENz40aAYFotXNelgu5k-oxk3oWEEuA&s=10",
      skinType: ["Oily Skin", "Acne Prone"],
      isNew: true,
    },
    {
      id: 20,
      name: "Lip Liner",
      title: "Deborah Lip Liner (New Colour Range)",
      price: "7.00",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/q/qi/qicv2lt9vaas.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 21,
      name: "Highlighter",
      title: "Revers Lumi Strobing Professional Highlighter Palette",
      price: "18.82",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/q/q2/q2i3s17k6ew7.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 22,
      name: "Eyeshadow",
      title: "Deborah Precious Color Eyeshadow",
      price: "15.45",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/i/iv/ivbeoholyage.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 23,
      name: "Eyeshadow",
      title: "Dior Diorshow 5 Couleurs Eyeshadow Palette",
      price: "57.18",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/t/tk/tkygyd4pd58g.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
    {
      id: 24,
      name: "Powder",
      title:
        "Guerlain Les Voilettes Translucent Compact Powder Mattifying Veil",
      price: "51.54",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/d/d6/d6pilpqcxzqo.jpg",
      skinType: ["Make up"],
      isNew: true,
    },
  ];

  // =========================
  // TEST RESULTS
  // =========================
  const testResults = [
    {
      percentage: "99%",
      description:
        "Peel the skin is maintained and smooth intensely after use.",
      icon: <Sparkles className="w-6 h-6 text-[#782372]" />,
    },
    {
      percentage: "92%",
      description:
        "Observed a beautiful neckline in real models and acne.",
      icon: <Users className="w-6 h-6 text-[#782372]" />,
    },
    {
      percentage: "85%",
      description:
        "Would recommend this New Arrival product to a friend.",
      icon: <CheckCircle className="w-6 h-6 text-[#782372]" />,
    },
  ];

  // =========================
  // TRUST BADGES
  // =========================
  const trustBadges = [
    {
      icon: <Award className="w-8 h-8 text-[#782372]" />,
      title: "100% natural ingredients",
      description: "Highly safe, free from artificial colours",
    },
    {
      icon: <FlaskConical className="w-8 h-8 text-[#782372]" />,
      title: "Tested By 100%",
      description: "Proven to be clinically tested",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-[#782372]" />,
      title: "Recognized by chemistry experts",
      description:
        "Trophology of authentic analysis by Cosmetics",
    },
  ];

  // =========================
  // FILTER + SEARCH
  // =========================
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Product" ||
        product.skinType.includes(activeCategory);

      const search = searchQuery.toLowerCase().trim();

      const matchesSearch =
        !search ||
        product.title.toLowerCase().includes(search) ||
        product.name.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // =========================
  // WISHLIST
  // =========================
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // =========================
  // ADD TO CART
  // =========================
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // =========================
  // PRODUCT DETAIL
  // =========================
  const openProductDetail = (product) => {
    navigate(`/product/${product.id}`, {
      state: { product },
    });
  };

  // =========================
  // CART COUNT
  // =========================
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="w-full font-sans antialiased bg-white mt-[-7%]">

      {/* =========================
          HERO
      ========================= */}
      <section className="bg-gradient-to-r from-[#6B4BB1] to-[#8B6BC1] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1 rounded-full mb-4 tracking-wider">
              NEW ARRIVALS
            </div>

            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Discover our latest
              <br />
              <span className="text-yellow-300">
                skincare collection.
              </span>
            </h1>

            <p className="text-purple-100 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Discover a new generation of skincare products
              exclusively crafted for MySkin, focusing on natural
              ingredients and scientifically-backed formulas.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-6 bg-white text-[#782372] hover:bg-purple-100 px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              Shop New
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================
          TEST RESULTS
      ========================= */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-block relative pb-2 border-b-2 border-[#782372]">
              Tester Results
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm">
              We provide sample products to 500 volunteers for
              14-day period.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testResults.map((result, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex justify-center mb-2">
                  {result.icon}
                </div>

                <div className="text-4xl md:text-5xl font-bold text-[#782372] mb-2">
                  {result.percentage}
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">
                  {result.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          PRODUCTS
      ========================= */}
      <section
        id="products"
        className="bg-pink-50 py-16 px-4"
      >
        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">

            <div>
              <p className="text-[#782372] text-sm font-semibold uppercase tracking-wider">
                Explore Collection
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                New Arrivals
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Find the perfect products for your skin.
              </p>
            </div>

            {/* SEARCH */}
            <div className="w-full lg:w-80">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  placeholder="Search products..."
                  className="w-full bg-white border border-gray-200 rounded-full pl-12 pr-10 py-3 text-sm outline-none focus:border-[#782372] focus:ring-2 focus:ring-[#782372]/10 transition-all"
                />

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#782372] text-white shadow-lg shadow-purple-200"
                    : "bg-white text-gray-700 hover:bg-[#782372] hover:text-white shadow-sm"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* RESULT INFO */}
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

            {(searchQuery || activeCategory !== "All Product") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Product");
                }}
                className="text-sm text-[#782372] font-medium hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* PRODUCTS GRID */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

              {filteredProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                const cartItem = cart.find(
                  (item) => item.id === product.id
                );

                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* IMAGE */}
                    <div className="relative h-72 bg-gray-50 overflow-hidden">

                      {/* BADGES */}
                      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                        {product.isNew && (
                          <span className="bg-[#782372] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                            NEW
                          </span>
                        )}

                        {product.isBestSeller && (
                          <span className="bg-yellow-400 text-gray-900 text-[11px] font-semibold px-3 py-1 rounded-full">
                            BEST SELLER
                          </span>
                        )}
                      </div>

                      {/* WISHLIST */}
                      <button
                        onClick={() =>
                          toggleWishlist(product.id)
                        }
                        className={`absolute top-3 right-3 z-20 w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-all ${
                          isWishlisted
                            ? "bg-[#782372] text-white"
                            : "bg-white text-gray-500 hover:text-[#782372]"
                        }`}
                        aria-label="Add to wishlist"
                      >
                        <Heart
                          className="w-5 h-5"
                          fill={
                            isWishlisted
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      {/* IMAGE */}
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* QUICK VIEW */}
                      <button
                        onClick={() =>
                          openProductDetail(product)
                        }
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-gray-800 px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium transition-all duration-300 whitespace-nowrap"
                      >
                        <Eye className="w-4 h-4" />
                        Quick View
                      </button>
                      
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">

                      {/* CATEGORY */}
                      <p className="text-xs text-[#782372] font-semibold uppercase tracking-wide">
                        {product.name}
                      </p>

                      {/* TITLE */}
                      <button
                        onClick={() =>
                          openProductDetail(product)
                        }
                        className="text-left w-full"
                      >
                        <h3 className="font-semibold text-gray-900 text-base mt-2 line-clamp-2 min-h-[48px] hover:text-[#782372] transition-colors">
                          {product.title}
                        </h3>
                      </button>

                      {/* RATING */}
                      <div className="flex items-center gap-2 mt-3">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />

                          <span className="text-sm font-semibold text-gray-800 ml-1">
                            {product.rating}
                          </span>
                        </div>

                        <span className="text-sm text-gray-400">
                          ({product.reviews})
                        </span>
                      </div>

                      {/* SKIN TYPES */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {product.skinType
                          .slice(0, 2)
                          .map((type) => (
                            <span
                              key={type}
                              className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-full"
                            >
                              {type}
                            </span>
                          ))}
                      </div>

                      {/* PRICE + CART */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">

                        <div>
                          <p className="text-xs text-gray-400">
                            Price
                          </p>

                          <span className="text-xl font-bold text-gray-900">
                            ${product.price}
                          </span>
                        </div>

                        <button
                          onClick={() => addToCart(product)}
                          className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                            cartItem
                              ? "bg-green-600 text-white"
                              : "bg-[#782372] text-white hover:bg-[#621d5d]"
                          }`}
                          aria-label="Add to cart"
                        >
                          {cartItem ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <ShoppingCart className="w-5 h-5" />
                          )}

                          {cartItem && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center">
                              {cartItem.quantity}
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* NO RESULTS */
            <div className="bg-white rounded-2xl py-20 text-center">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />

              <h3 className="text-xl font-semibold text-gray-800">
                No products found
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Try another search or category.
              </p>

              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Product");
                }}
                className="mt-5 bg-[#782372] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#621d5d] transition-colors"
              >
                Show All Products
              </button>
            </div>
          )}

          {/* CART SUMMARY */}
          {cartCount > 0 && (
            <div className="mt-10 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#782372]/10 text-[#782372] rounded-full flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5" />
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    {cartCount} item
                    {cartCount > 1 ? "s" : ""} in your cart
                  </p>

                  <p className="text-sm text-gray-500">
                    Ready to checkout?
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate("/cart")}
                className="bg-[#782372] hover:bg-[#621d5d] text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-all"
              >
                View Cart
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================
          TRUST BADGES
      ========================= */}
      <section className="bg-pink-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="bg-pink-50 p-3 rounded-full">
                    {badge.icon}
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 text-sm mb-1">
                  {badge.title}
                </h3>

                <p className="text-gray-500 text-xs">
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewArrivals;
