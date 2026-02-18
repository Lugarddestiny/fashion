import React, { useState } from "react";
import { ChevronRight, Sparkles, Tag, TrendingUp, Clock } from "lucide-react";
import Header from "./ui/Header";
import CTAButton from "./ui/CtaButton";
import { useNavigate } from "react-router-dom"; // If using React Router
// If not using React Router, you'll use window.location.href directly

const categories = [
  {
    id: 1,
    name: "Evening Wear",
    count: "24 items",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&auto=format&fit=crop&q=80",
    description: "For special moments",
    color: "from-purple-600/20 to-pink-600/20",
    icon: <Sparkles size={20} />,
    url: "/collections/evening-wear",
  },
  {
    id: 2,
    name: "Summer Collection",
    count: "18 items",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80",
    description: "Light & breathable",
    color: "from-blue-600/20 to-cyan-600/20",
    icon: <Tag size={20} />,
    url: "/collections/summer-collection",
  },
  {
    id: 3,
    name: "Work Essentials",
    count: "32 items",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
    description: "Professional & polished",
    color: "from-gray-800/20 to-gray-600/20",
    icon: <TrendingUp size={20} />,
    url: "/collections/work-essentials",
  },
  {
    id: 4,
    name: "Weekend Casual",
    count: "28 items",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80",
    description: "Comfort meets style",
    color: "from-green-600/20 to-emerald-600/20",
    icon: <Clock size={20} />,
    url: "/collections/weekend-casual",
  },
];

const FeaturedCategories = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const navigate = useNavigate(); // If using React Router

  const handleCategoryClick = (url) => {
    // If using React Router:
    navigate(url);

    // If NOT using React Router, use:
    // window.location.href = url;
  };

  const handleViewAllClick = () => {
    // Navigate to main collections page
    navigate("/collections");
    // Or: window.location.href = "/collections";
  };

  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <Header
          title="Shop by Category"
          subtitle="Discover curated collections for every occasion."
          align="center"
          accent={true}
        />

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() => handleCategoryClick(category.url)}
            >
              {/* Background Image */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                {/* Animated Background Shape */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                {/* Top - Icon and Count */}
                <div className="flex items-center justify-between">
                  <div className="text-white opacity-80 group-hover:opacity-100 transition-opacity">
                    {category.icon}
                  </div>
                  <div className="text-sm text-white/80 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
                    {category.count}
                  </div>
                </div>

                {/* Bottom - Text Content */}
                <div>
                  {/* Description - appears on hover */}
                  <p className="text-white/90 text-sm mb-2 opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-2 transition-all duration-300">
                    {category.description}
                  </p>

                  {/* Category Name */}
                  <h3 className="text-white text-xl font-medium mb-2">
                    {category.name}
                  </h3>

                  {/* View Button */}
                  <div
                    className="flex items-center gap-2 text-white text-sm opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-4 transition-all duration-300 hover:gap-3"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent double navigation
                      handleCategoryClick(category.url);
                    }}
                  >
                    <span>Shop Collection</span>
                    <ChevronRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </div>

              {/* Border Animation */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-xl transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center flex justify-center mt-12">
          <CTAButton
            text="View All Collections"
            variant="ghost"
            onClick={handleViewAllClick}
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
