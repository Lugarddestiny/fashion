import React, { useState, useRef } from "react";
import { Heart, Star, ShoppingCart, Eye, Check } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "M");
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();

      // Create flying element
      const flyingElement = document.createElement("div");
      flyingElement.className =
        "fixed z-50 w-10 h-10 rounded-full bg-black flex items-center justify-center";
      flyingElement.style.left = `${buttonRect.left + buttonRect.width / 2 - 20}px`;
      flyingElement.style.top = `${buttonRect.top - 10}px`;
      flyingElement.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
      `;

      flyingElement.style.boxShadow = "0 0 20px rgba(0, 0, 0, 0.3)";
      document.body.appendChild(flyingElement);

      setIsAnimating(true);

      const targetX = window.innerWidth - 50;
      const targetY = 50;
      const deltaX = targetX - buttonRect.left - 20;
      const deltaY = targetY - buttonRect.top;

      const animation = flyingElement.animate(
        [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          {
            transform: `translate(${deltaX * 0.3}px, ${deltaY * 0.3}px) scale(0.9)`,
            opacity: 0.6,
          },
          {
            transform: `translate(${deltaX * 0.6}px, ${deltaY * 0.6}px) scale(0.7)`,
            opacity: 0.3,
          },
          {
            transform: `translate(${deltaX}px, ${deltaY}px) scale(0.3)`,
            opacity: 0,
          },
        ],
        { duration: 1500, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
      );

      animation.onfinish = () => {
        document.body.removeChild(flyingElement);
        setIsAnimating(false);

        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          color: product.colors?.[0] || "Default",
          size: selectedSize,
        });
      };
    } else {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color: product.colors?.[0] || "Default",
        size: selectedSize,
      });
    }
  };

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50">
        <div className="aspect-[4/5] relative">
          {/* Main Image */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          />

          {/* Hover Image (if available) */}
          {product.hoverImage && (
            <img
              src={product.hoverImage}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            />
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <div className="bg-white text-black text-xs font-medium px-3 py-1.5 rounded-full shadow-md">
                New
              </div>
            )}
            {discount > 0 && (
              <div className="bg-red-600 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-md">
                -{discount}%
              </div>
            )}
            {product.bestSeller && !product.isNew && discount === 0 && (
              <div className="bg-black text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-md">
                Best seller
              </div>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white"
          >
            <Heart
              size={18}
              className={
                isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
              }
            />
          </button>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Quick view functionality
            }}
            className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
          >
            <Eye size={18} className="text-gray-600" />
          </button>

          {/* Quick Add Sizes */}
          <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Select size</span>
              <button className="text-xs text-gray-700 hover:text-black">
                Size guide
              </button>
            </div>
            <div className="flex gap-2 mt-2">
              {product.sizes?.slice(0, 4).map((size) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`w-8 h-8 text-xs font-medium rounded-full transition-colors ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {size}
                </button>
              ))}
              {product.sizes?.length > 4 && (
                <span className="text-xs text-gray-400 ml-1">
                  +{product.sizes.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Category and Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400 uppercase tracking-wider">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-gray-600">{product.rating}</span>
            <span className="text-xs text-gray-400">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-base font-medium text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-1">
              {product.colors.slice(0, 4).map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: color }}
                  title={`Color ${index + 1}`}
                />
              ))}
            </div>
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-400">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-medium text-gray-900">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <button
            ref={buttonRef}
            onClick={handleAddToCart}
            disabled={isAnimating}
            className="relative w-10 h-10 bg-black rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gray-800 disabled:bg-gray-300 group"
          >
            <ShoppingCart
              size={16}
              className="text-white transition-transform duration-300 group-hover:scale-110"
            />
            {isAnimating && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-ping" />
            )}
          </button>
        </div>
      </div>

      {/* Animation overlay */}
      {isAnimating && (
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
      )}
    </div>
  );
};

export default ProductCard;
