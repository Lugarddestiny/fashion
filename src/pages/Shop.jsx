import React, { useState } from "react";
import { Filter, Grid, List, ChevronDown, Sparkles } from "lucide-react";
import ProductCard from "../components/ui/ProductCard";
import FilterSidebar from "../components/ui/FilterSidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    name: "Silk Camisole",
    category: "Tops",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.9,
    reviewCount: 42,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80",
    description: "Signature silk blend, soft against the skin",
    colors: ["#c1121f", "#000000", "#2c2c2c"],
    isNew: false,
    bestSeller: true,
    sizes: ["XS", "S", "M"],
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
    description: "Tailored Italian wool, perfect fit",
    colors: ["#1a1a1a", "#2c2c2c", "#555555"],
    isNew: true,
    bestSeller: false,
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 3,
    name: "Cashmere Cardigan",
    category: "Knitwear",
    price: 229.99,
    originalPrice: 279.99,
    rating: 4.9,
    reviewCount: 28,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=80",
    description: "Premium grade cashmere, incredibly soft",
    colors: ["#1a1a1a", "#f0f0f0", "#8b4513"],
    isNew: false,
    bestSeller: true,
    sizes: ["XS", "S", "M", "L"],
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
    description: "Genuine leather, ages beautifully",
    colors: ["#1a1a1a"],
    isNew: false,
    bestSeller: true,
    sizes: ["S", "M"],
  },
  {
    id: 5,
    name: "Evening Gown",
    category: "Dresses",
    price: 349.99,
    originalPrice: 429.99,
    rating: 4.9,
    reviewCount: 56,
    image:
      "https://images.unsplash.com/photo-1595428297414-d9dac7b7a6ae?w=500&auto=format&fit=crop&q=80",
    description: "Floor-length silk, elegant drape",
    colors: ["#c1121f", "#000000"],
    isNew: false,
    bestSeller: true,
    sizes: ["XS", "S", "M", "L"],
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
    sizes: ["M", "L", "XL"],
  },
  {
    id: 7,
    name: "Silk Blouse",
    category: "Tops",
    price: 149.99,
    rating: 4.6,
    reviewCount: 35,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=80",
    description: "Pure silk, delicate drape",
    colors: ["#ffffff", "#c1121f", "#000000"],
    isNew: false,
    bestSeller: false,
    sizes: ["XS", "S", "M"],
  },
  {
    id: 8,
    name: "Linen Dress",
    category: "Dresses",
    price: 179.99,
    rating: 4.7,
    reviewCount: 41,
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&auto=format&fit=crop&q=80",
    description: "Breathable linen, perfect for warm days",
    colors: ["#f5f5dc", "#2c2c2c"],
    isNew: true,
    bestSeller: false,
    sizes: ["S", "M", "L"],
  },
  {
    id: 9,
    name: "Cotton Sweater",
    category: "Knitwear",
    price: 139.99,
    rating: 4.7,
    reviewCount: 23,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=80",
    description: "Soft cotton, relaxed fit",
    colors: ["#808080", "#8b4513", "#0000ff"],
    isNew: true,
    bestSeller: false,
    sizes: ["S", "M", "L"],
  },
  {
    id: 10,
    name: "Denim Jacket",
    category: "Outerwear",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.8,
    reviewCount: 37,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80",
    description: "Classic denim, ages well",
    colors: ["#000080", "#808080"],
    isNew: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 11,
    name: "Linen Shirt",
    category: "Tops",
    price: 89.99,
    rating: 4.7,
    reviewCount: 52,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80",
    description: "Lightweight linen, breathable",
    colors: ["#ffffff", "#c2b280", "#000000"],
    isNew: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 12,
    name: "Wool Coat",
    category: "Outerwear",
    price: 399.99,
    rating: 4.9,
    reviewCount: 18,
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=500&auto=format&fit=crop&q=80",
    description: "Heavy wool, stays warm",
    colors: ["#1a1a1a", "#2c2c2c"],
    isNew: true,
    bestSeller: false,
    sizes: ["M", "L", "XL"],
  },
];

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");

  // Get unique categories for filter
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter products
  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "All" && product.category !== selectedCategory) {
      return false;
    }
    if (selectedSizes.length > 0) {
      const hasSize = selectedSizes.some((size) =>
        product.sizes.includes(size),
      );
      if (!hasSize) return false;
    }
    if (selectedPriceRange) {
      if (
        product.price < selectedPriceRange.min ||
        product.price > selectedPriceRange.max
      ) {
        return false;
      }
    }
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return a.id - b.id;
    }
  });

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedSizes([]);
    setSelectedPriceRange(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&auto=format&fit=crop&q=80"
            alt="Shop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
              <Sparkles size={16} />
              <span>New arrivals weekly</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
              Shop All
            </h1>
            <p className="text-xl text-white/90 max-w-xl leading-relaxed">
              Everything we make, in one place. From everyday basics to special
              occasion pieces, each designed to be worn and loved.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-white/40" />
                <span className="text-sm text-white/60">
                  {products.length} styles
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-white/40" />
                <span className="text-sm text-white/60">
                  {categories.length - 1} categories
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-12 bg-white/40 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-6 bg-white/80 animate-scroll" />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden flex items-center gap-2 mb-6 text-gray-700 hover:text-black transition-colors border border-gray-200 px-4 py-2 rounded-lg w-full justify-center"
        >
          <Filter size={18} />
          <span className="text-sm font-medium">Filters</span>
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <aside
            className={`${showFilters ? "block" : "hidden"} md:block md:w-72 flex-shrink-0`}
          >
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              selectedPriceRange={selectedPriceRange}
              setSelectedPriceRange={setSelectedPriceRange}
              clearFilters={clearFilters}
            />
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <div className="text-sm text-gray-500">
                Showing{" "}
                <span className="text-gray-900 font-medium">
                  {sortedProducts.length}
                </span>{" "}
                of{" "}
                <span className="text-gray-900 font-medium">
                  {products.length}
                </span>{" "}
                products
              </div>

              <div className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-gray-400"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
                  />
                </div>

                {/* View Toggle */}
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition-colors ${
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
                    className={`p-2 transition-colors ${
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

            {/* Active Filters */}
            {(selectedCategory !== "All" ||
              selectedSizes.length > 0 ||
              selectedPriceRange) && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {selectedCategory !== "All" && (
                  <span className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-xs">
                    Category: {selectedCategory}
                    <button
                      onClick={() => setSelectedCategory("All")}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedSizes.map((size) => (
                  <span
                    key={size}
                    className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-xs"
                  >
                    Size: {size}
                    <button
                      onClick={() =>
                        setSelectedSizes(
                          selectedSizes.filter((s) => s !== size),
                        )
                      }
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {selectedPriceRange && (
                  <span className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-xs">
                    ${selectedPriceRange.min} - ${selectedPriceRange.max}
                    <button
                      onClick={() => setSelectedPriceRange(null)}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="text-xs text-gray-500 hover:text-gray-700 underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Products Grid */}
            <div
              className={`grid ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
                  : "grid-cols-1 gap-4"
              }`}
            >
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* No Results */}
            {sortedProducts.length === 0 && (
              <div className="text-center py-16 bg-gray-50 rounded-xl">
                <div className="text-gray-400 mb-4">
                  No products match your filters
                </div>
                <button
                  onClick={clearFilters}
                  className="text-black border border-gray-300 px-6 py-2 rounded-lg hover:border-gray-400 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Load More */}
            {sortedProducts.length > 0 &&
              sortedProducts.length < products.length && (
                <div className="text-center mt-12">
                  <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-gray-400 transition-colors font-medium">
                    Load More
                  </button>
                </div>
              )}
          </main>
        </div>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>

      <Footer />
    </div>
  );
};

export default ShopPage;
