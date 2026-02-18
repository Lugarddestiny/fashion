import React, { useState } from "react";
import { ArrowRight, Sparkles, Clock, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const CollectionPage = () => {
  const navigate = useNavigate();

  const collections = [
    {
      id: "summer-2024",
      name: "Summer Collection 2024",
      description:
        "Lightweight linen, breathable cottons, easy shapes for warm days.",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&auto=format&fit=crop&q=80",
      releaseDate: "Spring 2024",
      itemCount: 24,
      colors: ["Sand", "Ocean Blue", "Coral"],
      mood: "Light, airy, effortless",
    },
    {
      id: "evening-wear",
      name: "Evening Wear",
      description:
        "For nights you want to remember. Simple shapes, beautiful fabrics.",
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&auto=format&fit=crop&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80",
      releaseDate: "Fall 2024",
      itemCount: 18,
      colors: ["Black", "Red", "Navy"],
      mood: "Elegant, timeless, refined",
    },
    {
      id: "work-essentials",
      name: "Work Essentials",
      description:
        "Clothes that work as hard as you do. Clean lines, good fabrics, proper fit.",
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&auto=format&fit=crop&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&auto=format&fit=crop&q=80",
      releaseDate: "Spring 2024",
      itemCount: 22,
      colors: ["Black", "Navy", "Gray"],
      mood: "Polished, professional, versatile",
    },
    {
      id: "casual",
      name: "Casual Wear",
      description:
        "Everyday things done right. Comfortable, simple, built to last.",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&auto=format&fit=crop&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&auto=format&fit=crop&q=80",
      releaseDate: "Year round",
      itemCount: 28,
      colors: ["Blue", "Gray", "Black"],
      mood: "Relaxed, comfortable, easy",
    },
    {
      id: "limited-edition",
      name: "Limited Edition",
      description:
        "Small batch pieces, made in limited quantities. Once they're gone, they're gone.",
      image:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80",
      releaseDate: "Winter 2024",
      itemCount: 12,
      colors: ["Brown", "Green", "Cream"],
      mood: "Rare, special, collectible",
      limited: true,
    },
    {
      id: "accessories",
      name: "Accessories",
      description:
        "The finishing touches. Bags, belts, small leather goods made well.",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
      releaseDate: "Year round",
      itemCount: 15,
      colors: ["Brown", "Black", "Tan"],
      mood: "Thoughtful, detailed, functional",
    },
  ];

  const [hoveredCollection, setHoveredCollection] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Banner with Image */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&auto=format&fit=crop&q=80"
            alt="Collections"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Banner Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl font-light mb-4">
              Our Collections
            </h1>
            <p className="text-xl text-white/90 max-w-xl leading-relaxed">
              Thoughtfully designed pieces, grouped by how you live. Each
              collection tells its own story.
            </p>
            <div className="mt-8 flex gap-3">
              <div className="w-12 h-px bg-white/40" />
              <span className="text-sm text-white/60 tracking-wider">
                {collections.length} collections
              </span>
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

      {/* Collections grid */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 transition-all duration-500 hover:shadow-xl"
              onMouseEnter={() => setHoveredCollection(collection.id)}
              onMouseLeave={() => setHoveredCollection(null)}
            >
              {/* Image container */}
              <div className="relative h-80 overflow-hidden">
                {/* Main image */}
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Secondary image on hover */}
                <img
                  src={collection.secondaryImage}
                  alt={collection.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Limited badge */}
                {collection.limited && (
                  <div className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1.5 rounded-full">
                    Limited edition
                  </div>
                )}

                {/* Item count */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 text-xs px-3 py-1.5 rounded-full">
                  {collection.itemCount} pieces
                </div>

                {/* Mood tag - appears on hover */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 text-xs px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {collection.mood}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-1">
                      {collection.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {collection.description}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(`/collections/${collection.id}`)}
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-black group/btn"
                  >
                    <ArrowRight
                      size={18}
                      className="text-gray-600 group-hover/btn:text-white transition-all group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>

                {/* Color indicators */}
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex -space-x-1">
                    {collection.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: color.toLowerCase() }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock size={12} />
                    <span>{collection.releaseDate}</span>
                  </div>
                </div>

                {/* View collection link */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => navigate(`/collections/${collection.id}`)}
                    className="text-sm text-gray-600 hover:text-black flex items-center gap-1 transition-colors group"
                  >
                    View collection
                    <ChevronRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-black/5 rounded-2xl pointer-events-none transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* Featured collection banner */}
        <div className="mt-16 bg-gray-900 rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                <Sparkles size={16} />
                <span>Coming soon</span>
              </div>
              <h2 className="text-3xl text-white mb-4">Summer Collection</h2>
              <p className="text-white/70 mb-6 max-w-md">
                Our new summer collection drops next week. Lightweight linen,
                breathable cottons, easy shapes for the warm months ahead.
              </p>
              <div>
                <button className="bg-white text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                  Notify me
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="h-80 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80"
                alt="Summer preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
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

export default CollectionPage;
