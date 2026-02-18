import React from "react";
import { ChevronRight } from "lucide-react";

const FashionBanner = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background with overlay */}
      <div className="relative h-[500px] md:h-[600px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&auto=format&fit=crop&q=80"
            alt="Fashion banner"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-md">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium tracking-widest">
                SPRING COLLECTION
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight">
              Elevate Your
              <br />
              <span className="italic">Everyday Style</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-white/90 mb-8">
              Discover timeless pieces designed for modern living
            </p>

            {/* CTA Button */}
            <button className="group flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-full font-medium hover:bg-red-600 hover:text-white transition-all duration-300">
              <span>Shop The Collection</span>
              <ChevronRight
                size={20}
                className="group-hover:translate-x-2 transition-transform"
              />
            </button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-8 left-8 text-white text-xs tracking-widest transform -rotate-90 origin-left">
          YOBAZAR
        </div>

        <div className="absolute top-8 right-8 text-white/30 text-sm">
          EST. 2024
        </div>
      </div>
    </section>
  );
};

export default FashionBanner;
