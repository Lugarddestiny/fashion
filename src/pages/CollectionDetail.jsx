import React, { useState } from "react";
import { ArrowLeft, Grid, List, ChevronDown, Clock } from "lucide-react";
import ProductCard from "../components/ui/ProductCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useParams, useNavigate } from "react-router-dom";

const CollectionDetail = () => {
  const navigate = useNavigate();
  const { collectionId } = useParams();
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");

  const collection = {
    "summer-2024": {
      id: "summer-2024",
      name: "Summer Collection 2024",
      description:
        "Lightweight pieces made for warm days. Linen, cotton, and easy silhouettes.",
      longDescription:
        "Everything in this collection is designed to breathe. Natural fabrics, relaxed fits, and colors that remind you of the coast. Wear them apart or together—they work either way.",
      heroImage:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&auto=format&fit=crop&q=80",
      releaseDate: "Spring 2024",
      itemCount: 6,
    },
    "evening-wear": {
      id: "evening-wear",
      name: "Evening Wear",
      description:
        "For nights out and special occasions. Simple, elegant, well-made.",
      longDescription:
        "Clothes you want to wear when it matters. Silk, velvet, and careful construction. No fuss, just pieces that make you feel put together.",
      heroImage:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1920&auto=format&fit=crop&q=80",
      releaseDate: "Fall 2024",
      itemCount: 3,
    },
    "work-essentials": {
      id: "work-essentials",
      name: "Work Essentials",
      description:
        "Polished pieces for the office. Tailored, comfortable, practical.",
      longDescription:
        "Clothes that work as hard as you do. Good fabrics, clean lines, and details that matter. From morning meetings to after-work drinks.",
      heroImage:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1920&auto=format&fit=crop&q=80",
      releaseDate: "Spring 2024",
      itemCount: 3,
    },
    casual: {
      id: "casual",
      name: "Casual Wear",
      description:
        "Everyday things done right. Comfortable, simple, built to last.",
      longDescription:
        "The pieces you reach for without thinking. Soft cotton, well-worn denim, and relaxed shapes. Made for real life.",
      heroImage:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&auto=format&fit=crop&q=80",
      releaseDate: "Year round",
      itemCount: 3,
    },
  };

  const currentCollection =
    collection[collectionId] || collection["summer-2024"];

  const products = [
    // Summer Collection
    {
      id: 1,
      name: "Linen Shirt",
      category: "Shirts",
      price: 89,
      rating: 4.8,
      reviewCount: 124,
      description:
        "Lightweight and breathable. The kind of shirt you wear all summer.",
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80",
      colors: ["#c2b280", "#ffffff", "#808000"],
      sizes: ["S", "M", "L", "XL"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 2,
      name: "Wide Leg Pants",
      category: "Pants",
      price: 119,
      rating: 4.7,
      reviewCount: 89,
      description:
        "Room to move, but still looks polished. Works with everything.",
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80",
      colors: ["#c2b280", "#808000", "#ffffff"],
      sizes: ["XS", "S", "M", "L"],
      bestSeller: true,
      isNew: true,
    },
    {
      id: 3,
      name: "Cotton Shirt",
      category: "Shirts",
      price: 79,
      rating: 4.6,
      reviewCount: 203,
      description: "Simple, well-made, fits right. A wardrobe staple.",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
      colors: ["#ffffff", "#4f7c9c", "#c2b280"],
      sizes: ["S", "M", "L", "XL"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 4,
      name: "High Waisted Shorts",
      category: "Shorts",
      price: 59,
      rating: 4.5,
      reviewCount: 98,
      description: "Just the right length. Comfortable, flattering, easy.",
      image:
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&auto=format&fit=crop&q=80",
      colors: ["#ffffff", "#c2b280", "#ff7f50"],
      sizes: ["XS", "S", "M", "L"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 5,
      name: "Knit Polo",
      category: "T-Shirts",
      price: 69,
      rating: 4.7,
      reviewCount: 112,
      description:
        "More interesting than a t-shirt, less formal than a button-down.",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80",
      colors: ["#4f7c9c", "#ffffff", "#ff7f50"],
      sizes: ["S", "M", "L", "XL"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 6,
      name: "Linen Dress",
      category: "Dresses",
      price: 149,
      rating: 4.9,
      reviewCount: 67,
      description: "Throw it on and go. Easy, breezy, beautiful.",
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80",
      colors: ["#c2b280", "#4f7c9c", "#ff7f50"],
      sizes: ["XS", "S", "M", "L"],
      bestSeller: false,
      isNew: true,
    },
    // Evening Wear
    {
      id: 7,
      name: "Silk Gown",
      category: "Dresses",
      price: 349,
      rating: 4.9,
      reviewCount: 56,
      description: "Floor-length silk. Simple, elegant, unforgettable.",
      image:
        "https://images.unsplash.com/photo-1595428297414-d9dac7b7a6ae?w=600&auto=format&fit=crop&q=80",
      colors: ["#000000", "#c1121f"],
      sizes: ["XS", "S", "M", "L"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 8,
      name: "Sequined Blazer",
      category: "Outerwear",
      price: 289,
      rating: 4.8,
      reviewCount: 24,
      description:
        "Structured but not stiff. A little sparkle goes a long way.",
      image:
        "https://images.unsplash.com/photo-1544441893-675973e31985?w=600&auto=format&fit=crop&q=80",
      colors: ["#000000", "#c0c0c0"],
      sizes: ["S", "M", "L"],
      bestSeller: false,
      isNew: true,
    },
    {
      id: 9,
      name: "Velvet Dress",
      category: "Dresses",
      price: 259,
      rating: 4.8,
      reviewCount: 42,
      description: "Rich velvet, classic shape. Feels as good as it looks.",
      image:
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80",
      colors: ["#800020", "#000080"],
      sizes: ["XS", "S", "M"],
      bestSeller: true,
      isNew: false,
    },
    // Work Essentials
    {
      id: 10,
      name: "Tailored Trousers",
      category: "Bottoms",
      price: 189,
      rating: 4.8,
      reviewCount: 31,
      description:
        "Perfect drape, never loses shape. The foundation of a good wardrobe.",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80",
      colors: ["#1a1a1a", "#2c2c2c", "#555555"],
      sizes: ["S", "M", "L", "XL"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 11,
      name: "Structured Blazer",
      category: "Outerwear",
      price: 289,
      rating: 4.8,
      reviewCount: 24,
      description: "Italian wool, single-breasted. Commands respect.",
      image:
        "https://images.unsplash.com/photo-1544441893-675973e31985?w=600&auto=format&fit=crop&q=80",
      colors: ["#1a1a1a", "#2c2c2c"],
      sizes: ["S", "M", "L", "XL"],
      bestSeller: false,
      isNew: true,
    },
    {
      id: 12,
      name: "Silk Blouse",
      category: "Tops",
      price: 149,
      rating: 4.6,
      reviewCount: 35,
      description: "Pure silk. Under a blazer or alone—always right.",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
      colors: ["#ffffff", "#000000", "#808080"],
      sizes: ["XS", "S", "M", "L"],
      bestSeller: false,
      isNew: false,
    },
    // Casual
    {
      id: 13,
      name: "Cotton Tee",
      category: "Tops",
      price: 34,
      rating: 4.7,
      reviewCount: 156,
      description:
        "Soft organic cotton. The one you'll never want to take off.",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80",
      colors: ["#ffffff", "#000000", "#808080", "#0000ff"],
      sizes: ["XS", "S", "M", "L", "XL"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 14,
      name: "Relaxed Jeans",
      category: "Bottoms",
      price: 129,
      rating: 4.8,
      reviewCount: 89,
      description: "Japanese denim. Gets better with age.",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80",
      colors: ["#000080", "#808080"],
      sizes: ["S", "M", "L", "XL"],
      bestSeller: true,
      isNew: false,
    },
    {
      id: 15,
      name: "Cashmere Sweater",
      category: "Knitwear",
      price: 229,
      rating: 4.9,
      reviewCount: 28,
      description: "Premium cashmere. Made to be worn, not saved.",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80",
      colors: ["#808080", "#8b4513", "#000000"],
      sizes: ["XS", "S", "M", "L"],
      bestSeller: true,
      isNew: false,
    },
  ];

  // Filter products by collection
  const collectionProducts = products.filter((product) => {
    if (collectionId === "summer-2024") return product.id <= 6;
    if (collectionId === "evening-wear")
      return product.id >= 7 && product.id <= 9;
    if (collectionId === "work-essentials")
      return product.id >= 10 && product.id <= 12;
    if (collectionId === "casual") return product.id >= 13;
    return product.id <= 6; // default to summer
  });

  const sortedProducts = [...collectionProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return a.id - b.id;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Collection Header */}
      <div className="relative h-[50vh] min-h-[400px] bg-black overflow-hidden">
        <img
          src={currentCollection.heroImage}
          alt={currentCollection.name}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <button
              onClick={() => navigate("/shop")}
              className="text-white/70 hover:text-white text-sm flex items-center gap-1 mb-4"
            >
              <ArrowLeft size={14} />
              Back to Shop
            </button>
            <h1 className="text-4xl md:text-5xl text-white mb-3">
              {currentCollection.name}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mb-4">
              {currentCollection.longDescription}
            </p>
            <div className="flex items-center gap-4 text-white/60 text-sm">
              <span>{currentCollection.itemCount} pieces</span>
              <span>•</span>
              <span>{currentCollection.releaseDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="text-gray-500 text-sm">
            {collectionProducts.length} styles in this collection
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:border-gray-400"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2.5 transition-colors ${
                  viewMode === "grid"
                    ? "bg-gray-100"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <Grid
                  size={18}
                  className={
                    viewMode === "grid" ? "text-gray-800" : "text-gray-400"
                  }
                />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2.5 transition-colors ${
                  viewMode === "list"
                    ? "bg-gray-100"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <List
                  size={18}
                  className={
                    viewMode === "list" ? "text-gray-800" : "text-gray-400"
                  }
                />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid - Using the same ProductCard component */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          // List View
          <div className="space-y-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl">
            <p className="text-gray-500">
              No products available in this collection yet.
            </p>
          </div>
        )}

        {/* Load More */}
        {sortedProducts.length > 0 && (
          <div className="text-center mt-12">
            <button className="border border-gray-300 px-8 py-3 text-sm hover:border-gray-400 transition-colors bg-white rounded-lg">
              Load More
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CollectionDetail;
