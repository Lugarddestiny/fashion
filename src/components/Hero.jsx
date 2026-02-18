import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      title: "New Arrivals",
      subtitle: "Fresh styles for the new season",
      description:
        "Discover our latest collection of premium pieces designed to elevate your everyday style.",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&auto=format&fit=crop&q=80",
      overlay: "bg-gradient-to-r from-black/60 via-black/40 to-transparent",
      buttonText: "Shop New Arrivals",
      url: "/collections/new-arrivals",
      type: "new-arrivals",
      badge: "Just Dropped",
      icon: <Sparkles size={16} className="inline mr-1" />,
    },
    {
      id: 2,
      title: "Summer Collection",
      subtitle: "Embrace the warmth",
      description:
        "Lightweight fabrics, vibrant colors, and breezy silhouettes designed for sunny days.",
      image:
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&auto=format&fit=crop&q=80",
      overlay: "bg-gradient-to-r from-black/60 via-black/40 to-transparent",
      buttonText: "Shop Summer",
      url: "/collections/summer-2024",
      type: "collection",
    },
    {
      id: 3,
      title: "Evening Wear",
      subtitle: "Make every night special",
      description:
        "Statement pieces for your special moments. Designed to dazzle and impress.",
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1920&auto=format&fit=crop&q=80",
      overlay: "bg-gradient-to-r from-black/60 via-black/40 to-transparent",
      buttonText: "View Collection",
      url: "/collections/evening-wear",
      type: "collection",
    },
    {
      id: 4,
      title: "Work Essentials",
      subtitle: "Professional & polished",
      description:
        "Tailored pieces for the modern workplace. Where comfort meets sophistication.",
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1920&auto=format&fit=crop&q=80",
      overlay: "bg-gradient-to-r from-black/60 via-black/40 to-transparent",
      buttonText: "Shop Work",
      url: "/collections/work-essentials",
      type: "collection",
    },
    {
      id: 5,
      title: "Casual Wear",
      subtitle: "Comfort meets style",
      description:
        "Everyday essentials designed for living. Relaxed fits, premium fabrics.",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&auto=format&fit=crop&q=80",
      overlay: "bg-gradient-to-r from-black/60 via-black/40 to-transparent",
      buttonText: "Explore Casual",
      url: "/collections/casual",
      type: "collection",
    },
  ];

  useEffect(() => {
    setLoaded(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleButtonClick = (url) => {
    navigate(url);
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* SLIDES */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out
            ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out
                ${index === currentSlide && loaded ? "scale-100" : "scale-110"}`}
            />
            {/* Overlay */}
            <div className={`absolute inset-0 ${slide.overlay}`}></div>
          </div>

          {/* Content */}
          <div className="relative container-xlarge min-h-screen flex items-center">
            <div
              className={`max-w-xl pt-24 md:pt-0 transition-all duration-1000 delay-300 ease-out
                ${index === currentSlide && loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              {/* Badge for New Arrivals */}
              {slide.badge && (
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
                  <Sparkles size={16} />
                  <span className="text-sm font-medium tracking-wider">
                    {slide.badge}
                  </span>
                </div>
              )}

              <h1 className="text-[3.75rem] md:text-[4.5rem] leading-[1.05] text-white mb-4">
                {slide.title}
              </h1>

              <p className="text-2xl font-light text-white/90 mb-4">
                {slide.subtitle}
              </p>

              {/* Accent Line */}
              <div className="w-16 h-px bg-red-500 mb-6"></div>

              <p className="text-medium text-gray-200 max-w-md mb-10">
                {slide.description}
              </p>

              <button
                className="inline-flex items-center border border-white text-white px-10 py-4 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 group"
                onClick={() => handleButtonClick(slide.url)}
              >
                {slide.buttonText}
                <ArrowRight
                  size={18}
                  className="ml-2 group-hover:translate-x-2 transition-transform"
                />
              </button>

              {/* Collection Type Indicator */}
              {slide.type === "new-arrivals" && (
                <div className="mt-8 flex items-center gap-4 text-white/80 text-sm">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    24 New Styles
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    Just Landed
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* NAVIGATION BUTTONS */}
      <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 flex justify-between z-20">
        <button
          onClick={prevSlide}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110 group"
          aria-label="Previous slide"
        >
          <ChevronLeft
            size={24}
            className="text-white group-hover:-translate-x-1 transition-transform"
          />
        </button>

        <button
          onClick={nextSlide}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110 group"
          aria-label="Next slide"
        >
          <ChevronRight
            size={24}
            className="text-white group-hover:translate-x-1 transition-transform"
          />
        </button>
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125
              ${index === currentSlide ? "bg-white w-8" : "bg-white/40"}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* SLIDE COUNTER */}
      <div className="absolute bottom-8 left-8 text-white/60 text-sm z-20">
        <span className="font-medium">
          {String(currentSlide + 1).padStart(2, "0")}
        </span>
        <span className="mx-2">/</span>
        <span>{String(slides.length).padStart(2, "0")}</span>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20">
        <div className="w-px h-12 bg-white/40 relative overflow-hidden">
          <span className="absolute top-0 left-0 w-px h-6 bg-white animate-[scroll_1.8s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* animation keyframes */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateY(-100%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(100%); opacity: 0; }
          }
        `}
      </style>
    </section>
  );
};

export default HeroSlider;
