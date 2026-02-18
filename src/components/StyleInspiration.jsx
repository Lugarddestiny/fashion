import React from "react";
import { ChevronRight } from "lucide-react";

const looks = [
  {
    id: 1,
    title: "Weekend Casual",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&auto=format&fit=crop&q=80",
    items: ["Linen Shirt", "Tailored Trousers", "Leather Loafers"],
    borderColor: "rgba(239,68,68,0.35)", // red
    url: "/collections/weekend-casual",
  },
  {
    id: 2,
    title: "Evening Elegance",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&auto=format&fit=crop&q=80",
    items: ["Silk Gown", "Statement Earrings", "Clutch Bag"],
    borderColor: "rgba(59,130,246,0.35)", // blue
    url: "/collections/evening-elegance",
  },
  {
    id: 3,
    title: "Office Ready",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80",
    items: ["Wool Blazer", "Silk Blouse", "Tailored Trousers"],
    borderColor: "rgba(34,197,94,0.35)", // green
    url: "/collections/office-ready",
  },
  {
    id: 4,
    title: "Travel Essentials",
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=800&auto=format&fit=crop&q=80",
    items: ["Cashmere Sweater", "Comfortable Trousers", "Crossbody Bag"],
    borderColor: "rgba(168,85,247,0.35)", // purple
    url: "/collections/travel-essentials",
  },
];

const StyleInspiration = () => {
  return (
    <section className="bg-black py-16 md:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl font-light text-white mb-3">
            Style Inspiration
          </h2>
          <p className="text-gray-400">Curated looks for every occasion</p>
        </div>

        {/* Joined Cards */}
        <div className="flex flex-col md:flex-row overflow-hidden">
          {looks.map((look, index) => (
            <div key={look.id} className="relative flex-1">
              {/* Content */}
              <div className="relative h-full p-6">
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden mb-6">
                  <img
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                </div>

                {/* Text */}
                <h3 className="text-white text-xl font-medium mb-4">
                  {look.title}
                </h3>

                <div className="space-y-2 mb-6">
                  {look.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-gray-300 text-sm"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>

                <button
                  className="flex items-center gap-2 text-white text-sm hover:text-red-400 transition group"
                  onClick={() => (window.location.href = look.url)}
                >
                  Shop the look
                  <ChevronRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>

              {/* Diagonal Right Border */}
              {index !== looks.length - 1 && (
                <div
                  className="absolute top-0 right-0 h-full w-10 pointer-events-none"
                  style={{
                    clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                  }}
                >
                  <div
                    className="h-full w-[2px] ml-auto"
                    style={{
                      backgroundColor: look.borderColor,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Line */}
        <div className="mt-20 border-t border-gray-800 pt-8 text-center px-4">
          <p className="text-gray-400">
            Need help styling your pieces?{" "}
            <button className="text-white hover:text-red-400 transition">
              Book a personal consultation
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};

export default StyleInspiration;
