import React, { useState } from 'react';
import { 
  ArrowRight, 
  ShoppingCart, 
  Star, 
  CheckCircle,
  Users,
  Award,
  FlaskConical,
  Sparkles
} from 'lucide-react';

const NewArrivals = () => {
  const [activeCategory, setActiveCategory] = useState('All Product');

  const categories = [
    "All Product",
    "Oily Skin",
    "Dry Skin",
    "Acne Prone",
    "Make up"
  ];

  const products = [
    {
      id: 1,
      name: "Serum",
      title: "Hydra-Glow Niacinamide Serum",
      price: "28.00",
      rating: 4.8,
      reviews: 42,
      image: "https://i.pinimg.com/1200x/f8/07/40/f80740a8771d68dc252afca591d11c58.jpg"
    },
    {
      id: 2,
      name: "Softener",
      title: "Ongredients Skin Barrier Calming Softener 250ml",
      price: "22.00",
      rating: 4.8,
      reviews: 42,
      image: "https://sokoskins.shop/cdn/shop/files/Ongredients_Skin_Barrier_Calming_Softener_250ml_D5_540x.jpg?v=1785500248"
    },
    {
      id: 3,
      name: "Stretch Mark Cream",
      title: "Derma:B Stretch Mark Safe Cream 180ml",
      price: "20.00",
      rating: 4.8,
      reviews: 42,
      image: "https://sokoskins.shop/cdn/shop/files/rbv8hll32dj2evqf5qr420st4ggvx6x4_1024x1024@2x.webp?v=1785498455"
    },
    {
      id: 4,
      name: "Cleanser",
      title: "Ongredients Skin Barrier Moisture Deep Cleanser 120ml",
      price: "18.00",
      rating: 4.8,
      reviews: 42,
      image: "https://sokoskins.shop/cdn/shop/files/61ityqCScnL._SL1500_1024x1024@2x.jpg?v=1785499540"
    },
    {
      id: 5,
      name: "Mask",
      title: "Centellian24 Madeca TECA Retinolsome 0.2 Firming Serum Mask 7EA",
      price: "15.00",
      rating: 4.8,
      reviews: 42,
      image: "https://sokoskins.shop/cdn/shop/files/XXL_p0225064395_540x.webp?v=1785497775"
    },
    {
      id: 6,
      name: "Mask",
      title: "SKIN1004 Madagascar Centella Poremizing Glow Wrapping Mask 100ml",
      price: "24.00",
      rating: 4.8,
      reviews: 42,
      image: "https://sokoskins.shop/cdn/shop/files/746B1E1CBA0C4FB4BD762D7F692C9715_500x500177690685872326356c7084c9_300x300.png?v=1784735285"
    },
    {
      id: 7,
      name: "Perfume",
      title: "Black Musk Eau de Toilette 30ML",
      price: "119.00",
      rating: 4.8,
      reviews: 42,
      image: "https://thebodyshop.com.kh/media/catalog/product/cache/1/small_image/408x408/9df78eab33525d08d6e5fb8d27136e95/b/l/black-musk-eau-de-toilette-1040770-30ml-2-640x640_1_.jpg"
    },
    {
      id: 8,
      name: "Perfume",
      title: "Nautica Voyage Eau De Toilette, Cologne and Fragrance For Men, Fresh,",
      price: "200.00",
      rating: 4.8,
      reviews: 42,
      image: "https://m.media-amazon.com/images/I/51S3W4tnDbL._SY355_.jpg"
    },
    {
      id: 9,
      name: "Perfume",
      title: "Gucci Bloom EDP for Women 100 ml",
      price: "168.00",
      rating: 4.8,
      reviews: 42,
      image: "https://www.romanson-cambodia.com/wp-content/uploads/8005610481005-300x300.jpg"
    },
    {
      id: 10,
      name: "Foundation",
      title: "Lancome Teint Miracle Foundation Serum 30ml",
      price: "68.90",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/z/zp/zpdfo6kq3moe.jpg"
    },
    {
      id: 11,
      name: "Lip gloss",
      title: "Dior Addict Lip Maximizer",
      price: "32.45",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/f/fd/fdpt8yovj6iv.jpg"
    },
    {
      id: 12,
      name: "Lip gloss",
      title: "Babor Ultra Shine Lip Gloss",
      price: "11.45",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/3/3m/3mexq7jes2sd.jpg"
    },
    {
      id: 13,
      name: "lip balm",
      title: "J&IN Colors lasting Lip balm",
      price: "3.50",
      rating: 4.8,
      reviews: 42,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbkFLw46uAV5sSr47ACKjc6Jy6a2JE9CPnUVvFXSmJ9sUc03nGNCHIyhV5&s=10"
    },
    {
      id: 14,
      name: "lip balm",
      title: "phka Romyal",
      price: "10.00",
      rating: 4.8,
      reviews: 42,
      image: "https://pichpisey.shop/_next/image?url=https%3A%2F%2Fpichpiseyshop.sgp1.digitaloceanspaces.com%2F1781089259897-1775797227140-Romyol.png&w=384&q=75"
    },
    {
      id: 15,
      name: "lip balm",
      title: "phka Malis",
      price: "10.00",
      rating: 4.8,
      reviews: 42,
      image: "https://pichpisey.shop/_next/image?url=https%3A%2F%2Fpichpiseyshop.sgp1.digitaloceanspaces.com%2F1781089254472-1775797231493-Malis.png&w=384&q=75"
    },
    {
      id: 16,
      name: "lip balm",
      title: "phka Trabekprei",
      price: "10.00",
      rating: 4.8,
      reviews: 42,
      image: "https://pichpisey.shop/_next/image?url=https%3A%2F%2Fpichpiseyshop.sgp1.digitaloceanspaces.com%2F1781089265561-1775811348538-Trabekprei.png&w=384&q=75"
    },
    {
      id: 17,
      name: "night cream",
      title: "Night cream Miss Sun flower",
      price: "8.00",
      rating: 4.8,
      reviews: 42,
      image: "https://s9.kh1.co/__image/w=600,h=600,fit=cover/d5/d52fc3f518bc6146aedb3e0fdcc34953880f07ac.png"
    },
    {
      id: 18,
      name: "sunscreen",
      title: "Primer Sunscreen 2in1",
      price: "8.00",
      rating: 4.8,
      reviews: 42,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwP5-nqbX8q4cWAch1KFdRhvzaJ8JLy8BPq3VozfpmrqUpsv8dk2_cLD_m&s=10"
    },
    {
      id: 19,
      name: "sunscreen",
      title: "BB Filter Sunscreen ",
      price: "8.00",
      rating: 4.8,
      reviews: 42,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdp2pkjqzUmr2ZuPzycl4-5C8xX70sJai-LJhFLCK9zQ&s=10"
    },
    {
      id: 20,
      name: "Deborah Lip Liner",
      title: "Deborah Lip Liner (New Colour Range)",
      price: "7.00",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/q/qi/qicv2lt9vaas.jpg"
    },
    {
      id: 21,
      name: "Revers",
      title: "Revers Lumi Strobing Professional Highlighter Palette",
      price: "18.82",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/q/q2/q2i3s17k6ew7.jpg"
    },
    {
      id: 22,
      name: "Deborah",
      title: "Deborah Precious Color Eyeshadow",
      price: "15.45",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/i/iv/ivbeoholyage.jpg"
    },
    {
      id: 23,
      name: "Dior Diorshow",
      title: "Dior Diorshow 5 Couleurs Eyeshadow Palette",
      price: "57.18",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/t/tk/tkygyd4pd58g.jpg"
    },
    {
      id: 24,
      name: "Guerlain",
      title: "Guerlain Les Voilettes Translucent Compact Powder Mattifying Veil",
      price: "51.54",
      rating: 4.8,
      reviews: 42,
      image: "https://us-i.makeupstore.com/d/d6/d6pilpqcxzqo.jpg"
    },
  ];

  const testResults = [
    {
      percentage: "99%",
      description: "Peel the skin is maintained and smooth intensely after use.",
      icon: <Sparkles className="w-6 h-6 text-[#782372]" />
    },
    {
      percentage: "92%",
      description: "Observed a beautiful neckline in real models and acne.",
      icon: <Users className="w-6 h-6 text-[#782372]" />
    },
    {
      percentage: "85%",
      description: "Would recommend this New Arrival product to a friend.",
      icon: <CheckCircle className="w-6 h-6 text-[#782372]" />
    }
  ];

  // Trust Badges
  const trustBadges = [
    {
      icon: <Award className="w-8 h-8 text-[#782372]" />,
      title: "100% natural ingredients",
      description: "Highly safe, free from artificial colours"
    },
    {
      icon: <FlaskConical className="w-8 h-8 text-[#782372]" />,
      title: "Tested By 100%",
      description: "Proven to be clinically tested"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-[#782372]" />,
      title: "Recognized by chemistry experts",
      description: "Trophology of authentic analysis by Cosmetics"
    }
  ];

  return (
    <div className="w-full font-sans antialiased bg-white mt-[-3%]">
   
      <section className="bg-gradient-to-r from-[#6B4BB1] to-[#8B6BC1] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1 rounded-full mb-4 tracking-wider">
              NEW REGULATIONS
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Keeping up the Skincare trend with the <br />
              <span className="text-yellow-300">newly arrival products.</span>
            </h1>
            <p className="text-purple-100 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Discover a new generation of skincare products exclusively crafted for MySkin, 
              focusing on natural ingredients and scientifically-backed formulas.
            </p>
            <button className="mt-6 bg-white text-[#782372] hover:bg-purple-100 px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto">
              Shop New
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    
     

      
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-block relative pb-2 border-b-2 border-[#782372]">
              Tester Results
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm">
              We provide sample products to 500 volunteers for 14-day period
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

     
      <section className="bg-pink-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-[#782372] text-white shadow-lg' 
                    : 'bg-white text-gray-700 hover:bg-[#782372] hover:text-white shadow-sm'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white h-[500px] rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
              
                <div className="relative h-52 h-[300px] bg-gray-50 rounded-xl overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 bg-[#782372]/10 text-[#782372] text-xs font-medium px-3 py-1 rounded-full">
                    {product.name}
                  </span>
                </div>

              
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-2">
                    {product.title}
                  </h3>
                  
                 
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg font-semibold text-gray-800 ml-1">
                        {product.rating}
                      </span>
                    </div>
                    <span className="text-lg text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>

                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="text-2xl font-bold text-gray-900">
                     $ {product.price}
                    </span>
                    <button className="bg-[#782372] hover:bg-[#621d5d] text-white p-2 rounded-full transition-all duration-300 hover:scale-110">
                      <ShoppingCart className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

       
          <div className="text-center mt-12">
            <button className="bg-[#782372] hover:bg-[#621d5d] text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
       <section className="bg-pink-50 py-12 px-4 ">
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