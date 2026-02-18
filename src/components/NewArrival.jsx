import React from "react";
import ProductCard from "./ui/ProductCard";
import Header from "./ui/Header";
import CTAButton from "./ui/CtaButton";

const newlyArrival = [
  {
    id: 5,
    name: "Linen Blazer",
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
  {
    id: 6,
    name: "Silk Scarf",
    category: "Accessories",
    price: 89.99,
    rating: 4.7,
    reviewCount: 15,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=80",
    description: "Premium silk, hand-loomed",
    colors: ["#c1121f", "#f0f0f0", "#2c2c2c"],
    isNew: true,
    bestSeller: false,
  },
  {
    id: 7,
    name: "Denim Jacket",
    category: "Outerwear",
    price: 129.99,
    rating: 4.6,
    reviewCount: 32,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=80",
    description: "Classic denim, tailored fit",
    colors: ["#1a1a1a", "#f0f0f0"],
    isNew: true,
    bestSeller: false,
  },
  {
    id: 8,
    name: "Wool Fedora",
    category: "Accessories",
    price: 79.99,
    rating: 4.5,
    reviewCount: 18,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=80",
    description: "Premium wool, classic style",
    colors: ["#1a1a1a", "#f0f0f0"],
    isNew: true,
    bestSeller: false,
  },
];

const NewlyArrival = () => {
  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-4">
        {/* Header with subtle divider */}
        <Header
          title="New Arrival"
          subtitle="Discover our curated selection of newly arrived products."
          align="center"
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {newlyArrival.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-16 pt-8 ">
          <CTAButton
            text="View All New Arrivals"
            variant="ghost"
            pill={false}
          />
        </div>
      </div>
    </section>
  );
};

export default NewlyArrival;
