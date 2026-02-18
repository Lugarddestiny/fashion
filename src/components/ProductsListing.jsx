import React from "react";
import ProductCard from "./ui/ProductCard";
import Header from "./ui/Header";
import CTAButton from "./ui/CtaButton";

const bestSellers = [
  {
    id: 1,
    name: "Silk Camisole",
    category: "Tops",
    price: 129.99,
    rating: 4.9,
    reviewCount: 42,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80",
    description: "Signature silk blend",
    colors: ["#c1121f", "#000000", "#2c2c2c"],
    isNew: false,
    bestSeller: true,
  },
  {
    id: 2,
    name: "Wool Trousers",
    category: "Bottoms",
    price: 189.99,
    rating: 4.8,
    reviewCount: 31,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&auto=format&fit=crop&q=80",
    description: "Tailored Italian wool",
    colors: ["#1a1a1a", "#2c2c2c", "#555555"],
    isNew: true,
    bestSeller: false,
  },
  {
    id: 3,
    name: "Cashmere Cardigan",
    category: "Knitwear",
    price: 229.99,
    rating: 4.9,
    reviewCount: 28,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=80",
    description: "Premium grade cashmere",
    colors: ["#1a1a1a", "#f0f0f0", "#8b4513"],
    isNew: false,
    bestSeller: true,
  },
  {
    id: 4,
    name: "Leather Skirt",
    category: "Bottoms",
    price: 259.99,
    rating: 4.7,
    reviewCount: 19,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80",
    description: "Genuine leather",
    colors: ["#1a1a1a"],
    isNew: false,
    bestSeller: true,
  },
  {
    id: 5,
    name: "Evening Gown",
    category: "Dresses",
    price: 349.99,
    rating: 4.9,
    reviewCount: 56,
    image:
      "https://images.unsplash.com/photo-1595428297414-d9dac7b7a6ae?w=500&auto=format&fit=crop&q=80",
    description: "Floor-length silk",
    colors: ["#c1121f", "#000000"],
    isNew: false,
    bestSeller: true,
  },
  {
    id: 6,
    name: "Oversized Blazer",
    category: "Outerwear",
    price: 289.99,
    rating: 4.8,
    reviewCount: 24,
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=500&auto=format&fit=crop&q=80",
    description: "Wool blend, relaxed fit",
    colors: ["#1a1a1a", "#8b4513"],
    isNew: true,
    bestSeller: false,
  },
];

const BestSellers = () => {
  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-4">
        {/* Header with subtle divider */}
        <Header
          title="Best Sellers"
          subtitle="Discover our curated selection of top-selling products."
          align="center"
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-16 pt-8 ">
          <CTAButton
            text="View All Best Sellers"
            variant="ghost"
            pill={false}
          />
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
