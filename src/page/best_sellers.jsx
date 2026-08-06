import React from 'react'
import { useState } from "react";
import { Heart, ShoppingCart } from 'lucide-react';

const BestSellers = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const categories = [
        "All",
        "Oily Skin",
        "Dry Skin",
        "Combination",
        "Sensitive",
        "Normal",
    ];
    

const products = [
    {
        id: 1,
        name: "Hydra-Glow Niacinamide Serum",
        image: "https://i.pinimg.com/1200x/f8/07/40/f80740a8771d68dc252afca591d11c58.jpg",
        price: 28,
        skinType: "Oily Skin",
        rating: 4.9,
        isNew: true,
    },
    {
        id: 2,
        name: "Hydra Moisture Cream",
        image: "https://i.pinimg.com/736x/7d/bb/ab/7dbbab2cd182c9e776755b3e066a29e3.jpg",
        price: 25,
        skinType: "Dry Skin",
        rating: 4.8,
        isNew: false,
    },
    {
        id: 3,
        name: "Daily Balance Serum",
        image: "https://i.pinimg.com/1200x/a9/76/41/a9764159efed893c3fa2c62b49d4bdaf.jpg",
        price: 30,
        skinType: "Combination Skin",
        rating: 4.7,
        isNew: false,
    },
    {
        id: 4,
        name: "Sensitive Skin Repair",
        image: "https://i.pinimg.com/1200x/ab/3c/2c/ab3c2c22ae12256b7efc3e0ee9320dc7.jpg",
        price: 32,
        skinType: "Sensitive Skin",
        rating: 4.9,
        isNew: true,
    },
    {
        id: 5,
        name: "Pure Radiance Vitamin C Serum",
        image: "https://i.pinimg.com/1200x/ba/13/f8/ba13f8fbf02f38d760b1631b32688512.jpg",
        price: 26,
        skinType: "Normal Skin",
        rating: 4.6,
        isNew: false,
    },
    {
        id: 6,
        name: "Deep Hydration Hyaluronic Acid",
        image: "https://i.pinimg.com/736x/70/bb/1f/70bb1fbb3575327dbd0e45e0fb86d8e2.jpg",
        price: 27,
        skinType: "Dry Skin",
        rating: 4.8,
        isNew: true,
    },
    {
        id: 7,
        name: "Oil Control Tea Tree Gel",
        image: "https://i.pinimg.com/1200x/fe/8b/ca/fe8bca9873608fa229a2afaadc98d09f.jpg",
        price: 24,
        skinType: "Oily Skin",
        rating: 4.7,
        isNew: false,
    },
    {
        id: 8,
        name: "Calm & Soothe Centella Cream",
        image: "https://i.pinimg.com/736x/fd/f1/7d/fdf17dcf4dde3f61cf5702dc42ffa789.jpg",
        price: 29,
        skinType: "Sensitive Skin",
        rating: 4.9,
        isNew: true,
    },
    {
        id: 9,
        name: "Glow Balance Moisturizer",
        image: "https://i.pinimg.com/736x/31/e8/1c/31e81cfe6f3c7b5a92b0defd5376bda6.jpg",
        price: 26,
        skinType: "Combination Skin",
        rating: 4.6,
        isNew: false,
    },
    {
        id: 10,
        name: "Daily Skin Barrier Cream",
        image: "https://i.pinimg.com/736x/29/68/34/29683410311fe51b2022878e74203fac.jpg",
        price: 31,
        skinType: "Normal Skin",
        rating: 4.8,
        isNew: true,
    },
    {
        id: 11,
        name: "Pore Refining BHA Serum",
        image: "https://i.pinimg.com/736x/1b/8f/9e/1b8f9e34742f87aa39271973b4eba3fa.jpg",
        price: 28,
        skinType: "Oily Skin",
        rating: 4.7,
        isNew: false,
    },
    {
        id: 12,
        name: "Ultra Moisture Ceramide Cream",
        image: "https://i.pinimg.com/1200x/59/47/a6/5947a6f207b059f456a9e41484905db7.jpg",
        price: 33,
        skinType: "Dry Skin",
        rating: 4.9,
        isNew: true,
    },
    {
        id: 13,
        name: "Gentle Daily Cleansing Foam",
        image: "https://i.pinimg.com/736x/ec/86/bd/ec86bdf508c11e1d3b2620783f5e232c.jpg",
        price: 22,
        skinType: "Sensitive Skin",
        rating: 4.6,
        isNew: false,
    },
    {
        id: 14,
        name: "Brightening Pearl Essence",
        image: "https://i.pinimg.com/1200x/f6/95/cf/f695cfef4085107bee5ab6897135ff44.jpg",
        price: 30,
        skinType: "Normal Skin",
        rating: 4.8,
        isNew: false,
    },
    {
        id: 15,
        name: "weYOUNG Brightening Cleansing Water",
        image: "https://gateway.lite.riverbase.org/98c8614f-e2f0-4002-a248-3781f0280fd2.webp",
        price: 18,
        skinType: "Combination Skin",
        rating: 4.7,
        isNew: true,
    },
    {
        id: 15,
        image: "https://i.pinimg.com/1200x/7f/b9/7d/7fb97dad2753f1577a34ab053a2eb227.jpg",
        name: "Skin 1004 Madagascar Centella Hyalu-Cica Sunscreen ",
        price: 18,
        skinType: "Combination Skin",
        rating: 4.7,
        isNew: true,
    },
    {
        id: 16,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk0d863mnd7svnEtnPPMZYBji6C41AWz4sg9zcxnl0iA&s=10",
        name: " sunscreen",
        price: 2.20,
        skinType: "hydrating skin",
        rating: 4.7,
        isNew: false,
    },
    {
        id: 17,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCvRsgL5HSypxg30vFKBWkM5SjXzSIS9-twS2lYxWiAIE_WC065PcbppCW&s=10",
        name: " bb cream",
        price:2.20 ,
        skinType: "hydrating skin",
        rating: 4.7,
        isNew: false,
    },
    {
        id: 18,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCvRsgL5HSypxg30vFKBWkM5SjXzSIS9-twS2lYxWiAIE_WC065PcbppCW&s=10",
        name: " bb cream code 2",
        price:2.20 ,
        skinType: "hydrating skin",
        rating: 4.7,
        isNew: false,
    },
    {
        id: 19,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0ZjUGdezkzU3y5PJxp-TeGs4HZs1duYElJo-2PmSs5aUukgtoawmHGhk&s=10",
        name: " night cream",
        price:5.00 ,
        skinType: "hydrating skin",
        rating: 4.7,
        isNew: false,
    },
];


    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(product => product.skinType === selectedCategory);

    return (
        <div className="p-8 bg-[#6B4BB1] mt-[-2%]">
            {/* Category */}
            <div className="flex items-center gap-3 mb-8 ml-[25%]">
                <span className="text-white">Categories:</span>

                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`
                            px-5 py-2 rounded-lg text-sm transition-all duration-200
                            ${selectedCategory === category
                                ? "bg-white text-purple-600 font-semibold"
                                : "border border-white text-white hover:bg-white hover:text-purple-600"
                            }
                        `}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white h-[450px]  rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow relative"
                    >
                        {/* Image Section */}
                        <div className="relative ">
                            <div className="h-[250px]  bg-gray-200 rounded-lg mb-3">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            </div>

                            {/* Just Launched Badge */}
                            {product.isNew && (
                                <span className="absolute top-0 left-0 bg-purple-700 text-white text-[10px] font-medium px-2 py-[3px] rounded-br-md">
                                    JUST LAUNCHED
                                </span>
                            )}

                            {/* Heart Button */}
                            <button
                                className="
                                    absolute top-1 right-1
                                    w-[24px] h-[24px]
                                    rounded-full
                                    border border-purple-700
                                    bg-white
                                    flex items-center justify-center
                                    hover:bg-purple-50
                                    transition
                                "
                            >
                                <Heart
                                    size={16}
                                    strokeWidth={2}
                                    className="text-purple-700"
                                />
                            </button>
                        </div>

                        {/* Product Info */}
                        <p className="text-xs text-purple-600 font-medium">
                            {product.skinType}
                        </p>
                        <h3 className="font-semibold text-lg mt-1">
                            {product.name}
                        </h3>
                        <div className="flex items-center justify-between mt-2">
                            <p className="text-lg">
                                ⭐ {product.rating}
                            </p>
                            <p className="font-semibold text-xl text-purple-700">
                                ${product.price}
                            </p>
                        </div>
                        
                        <div className="border-t border-gray-300 mt-2"></div>

                        {/* Bottom */}
                        <div className="flex items-center justify-between py-2">
                            {/* Price */}
                            <span className="text-[15px] font-bold text-black">
                                ${product.price}
                            </span>
                            <button
                                className="
                                    w-[40px] h-[40px]
                                    rounded-full
                                    border border-purple-700
                                    bg-purple-100
                                    flex items-center justify-center
                                    text-purple-700
                                    hover:bg-purple-700
                                    hover:text-white
                                    transition-all duration-200
                                "
                            >
                                <ShoppingCart size={20} />
                            </button>
                        </div>
                    </div> 
                ))}
            </div>

            {/* Empty state */}
            {filteredProducts.length === 0 && (
                <div className="text-center text-white py-12">
                    <p className="text-lg">No products found for this category.</p>
                </div>
            )}
        </div>
    )
}

export default BestSellers;