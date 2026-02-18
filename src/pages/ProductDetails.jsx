import React, { useState } from "react";
import {
  Heart,
  Star,
  ShoppingBag,
  ChevronLeft,
  Check,
  Package,
  Truck,
  RefreshCw,
  Ruler,
  Share2,
  Minus,
  Plus,
  ChevronRight,
  Sparkles,
  Clock,
  Shield,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const ProductPage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(2);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const product = {
    id: 1,
    name: "Silk Camisole",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.9,
    reviews: 42,
    description:
      "Signature silk blend camisole with delicate straps. Designed for effortless layering. The kind of piece you reach for when you want to feel put together without trying too hard.",
    longDescription:
      "Made from the finest silk charmeuse, this camisole drapes beautifully and feels incredible against the skin. The adjustable straps let you customize the fit, while the hand-finished edges show attention to detail you can feel. Wear it under a blazer for work, with jeans for dinner, or alone on a warm evening. However you style it, it's the kind of piece that makes everything else feel more special.",
    details: [
      "100% Silk Charmeuse",
      "Hand-finished edges",
      "Made in Italy",
      "Machine wash cold",
      "Delicate cycle recommended",
      "Adjustable straps",
      "Satin finish",
    ],
    colors: [
      {
        name: "Scarlet",
        value: "#c1121f",
        image:
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop&q=80",
      },
      {
        name: "Onyx",
        value: "#000000",
        image:
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&auto=format&fit=crop&q=80",
      },
      {
        name: "Midnight",
        value: "#1a1a1a",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&q=80",
      },
    ],
    sizes: [
      { label: "XS", description: "Petite", available: true },
      { label: "S", description: "Small", available: true },
      { label: "M", description: "Medium", available: true },
      { label: "L", description: "Large", available: true },
      { label: "XL", description: "Extra Large", available: false },
    ],
    stock: 12,
    sku: "SC-2024-001",
    category: "Tops",
  };

  const features = [
    {
      icon: <Truck size={16} />,
      title: "Free Shipping",
      subtitle: "Over $100",
    },
    {
      icon: <RefreshCw size={16} />,
      title: "30-Day Returns",
      subtitle: "Easy process",
    },
    {
      icon: <Package size={16} />,
      title: "Gift Wrap",
      subtitle: "Free option",
    },
    {
      icon: <Shield size={16} />,
      title: "2 Year Warranty",
      subtitle: "On all items",
    },
  ];

  const styleWith = [
    {
      id: 1,
      name: "Silk Trousers",
      price: 149.99,
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&auto=format&fit=crop&q=80",
      category: "Pants",
    },
    {
      id: 2,
      name: "Leather Skirt",
      price: 189.99,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop&q=80",
      category: "Skirts",
    },
    {
      id: 3,
      name: "Cashmere Wrap",
      price: 119.99,
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format&fit=crop&q=80",
      category: "Accessories",
    },
  ];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.colors[selectedColor].image,
      color: product.colors[selectedColor].name,
      size: product.sizes[selectedSize].label,
      quantity: quantity,
    });

    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 3000);
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&auto=format&fit=crop&q=80"
            alt="Product"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
              <Sparkles size={16} />
              <span>Premium Quality • Made in Italy</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-3">
              {product.name}
            </h1>
            <p className="text-lg text-white/90 max-w-xl leading-relaxed">
              {product.description}
            </p>
            <div className="mt-6 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-white/40" />
                <span className="text-sm text-white/60">
                  {product.category}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-white/40" />
                <span className="text-sm text-white/60">
                  SKU: {product.sku}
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

      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <button
              onClick={() => navigate("/")}
              className="hover:text-gray-900"
            >
              Home
            </button>
            <ChevronRight size={14} />
            <button
              onClick={() => navigate("/shop")}
              className="hover:text-gray-900"
            >
              Shop
            </button>
            <ChevronRight size={14} />
            <button
              onClick={() =>
                navigate(`/categories/${product.category.toLowerCase()}`)
              }
              className="hover:text-gray-900"
            >
              {product.category}
            </button>
            <ChevronRight size={14} />
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Product Area */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Visual Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-gray-100 relative group">
              <img
                src={product.colors[selectedColor].image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Discount Badge */}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                  -{discount}%
                </div>
              )}

              {/* Stock Status */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                <div
                  className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-red-500"} animate-pulse`}
                />
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "Out of stock"}
              </div>
            </div>

            {/* Color Thumbnails */}
            <div className="flex items-center justify-center gap-4">
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(index)}
                  className="relative group"
                >
                  <div
                    className={`w-14 h-14 rounded-full border-2 transition-all ${
                      selectedColor === index
                        ? "border-black scale-110"
                        : "border-gray-200 group-hover:border-gray-400"
                    }`}
                    style={{ backgroundColor: color.value }}
                  />
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right - Product Details */}
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs text-red-600 font-medium tracking-widest bg-red-50 px-3 py-1 rounded-full">
                    NEW ARRIVAL
                  </span>
                  <span className="text-xs text-gray-400">
                    SKU: {product.sku}
                  </span>
                </div>
                <h1 className="text-3xl font-light text-gray-900 mb-2">
                  {product.name}
                </h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors"
                >
                  <Heart
                    size={18}
                    className={
                      isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
                    }
                  />
                </button>
                <button className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-gray-400 transition-colors">
                  <Share2 size={18} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="text-gray-600 text-sm">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-medium text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.longDescription}
            </p>

            {/* Color Selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900">
                  Color:{" "}
                  <span className="text-gray-500 font-normal">
                    {product.colors[selectedColor].name}
                  </span>
                </span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedColor === index
                        ? "border-black"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={color.image}
                      alt={color.name}
                      className="w-full h-full object-cover"
                    />
                    {selectedColor === index && (
                      <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                        <Check size={16} className="text-white drop-shadow" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900">
                  Select Size
                </span>
                <button className="text-sm text-gray-500 flex items-center gap-1 hover:text-gray-900">
                  <Ruler size={14} />
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => size.available && setSelectedSize(index)}
                    disabled={!size.available}
                    className={`py-3 text-center rounded-lg transition-all ${
                      !size.available
                        ? "bg-gray-50 text-gray-300 cursor-not-allowed"
                        : selectedSize === index
                          ? "bg-black text-white"
                          : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <div className="text-sm font-medium">{size.label}</div>
                    <div className="text-xs opacity-70">{size.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <div className="w-12 h-12 flex items-center justify-center border-x border-gray-200 text-gray-900 font-medium">
                    {quantity}
                  </div>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-black text-white py-3 rounded-lg hover:bg-red-600 transition-colors font-medium flex items-center justify-center gap-2 group relative overflow-hidden"
                >
                  <ShoppingBag size={18} />
                  Add to Cart
                  <span className="text-sm opacity-80 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>

              {/* Success Message */}
              {showAddedMessage && (
                <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2 animate-fadeIn">
                  <Check size={18} />
                  Added to cart!{" "}
                  <button
                    onClick={() => navigate("/cart")}
                    className="underline ml-2"
                  >
                    View Cart
                  </button>
                </div>
              )}

              {/* Stock & Shipping */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-green-600" />
                  <span className="text-gray-600">
                    {product.stock} pieces available
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-gray-400" />
                  <span className="text-gray-600">Ships in 1-2 days</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
              {features.map((feature, index) => (
                <div key={index} className="text-center flex gap-2">
                  <div className="text-gray-600 mb-2">{feature.icon}</div>
                  <div className="text-xs font-medium text-gray-900">
                    {feature.title}
                    <div className="text-xs text-gray-500">
                      {feature.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Style With Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-light text-gray-900">
              Complete The Look
            </h3>
            <button className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
              View all
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {styleWith.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-xl p-4 hover:shadow-lg transition-all border border-gray-100 hover:border-gray-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-20 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400 mb-1">
                      {item.category}
                    </div>
                    <div className="font-medium text-gray-900 mb-1">
                      {item.name}
                    </div>
                    <div className="text-gray-900 mb-3">
                      ${item.price.toFixed(2)}
                    </div>
                    <button className="text-sm text-black border border-gray-200 px-3 py-1.5 rounded-lg hover:border-gray-400 transition-colors">
                      Add to Set
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="border-t border-gray-100 pt-12">
          <div className="flex gap-8 border-b border-gray-100 mb-8">
            {["details", "shipping", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium transition-colors relative ${
                  activeTab === tab
                    ? "text-gray-900"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                )}
              </button>
            ))}
          </div>

          <div className="max-w-3xl">
            {activeTab === "details" && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">
                    Product Details
                  </h4>
                  <ul className="space-y-3">
                    {product.details.map((detail, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-600"
                      >
                        <Check
                          size={16}
                          className="text-gray-400 flex-shrink-0 mt-0.5"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">
                    Care Instructions
                  </h4>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <p className="text-gray-600 leading-relaxed">
                      Hand wash recommended in cold water. Lay flat to dry away
                      from direct sunlight. Do not bleach. Iron on low heat if
                      needed. Store folded to maintain shape. Dry clean
                      optional.
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500">
                        <strong>Note:</strong> Silk is a natural fiber and may
                        have slight variations in texture.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <Truck size={20} className="text-gray-700 mb-3" />
                    <h4 className="font-medium text-gray-900 mb-2">
                      Shipping Options
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex justify-between">
                        <span>Standard (3-5 business days)</span>
                        <span className="font-medium">$8</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Express (1-2 business days)</span>
                        <span className="font-medium">$15</span>
                      </li>
                      <li className="flex justify-between text-green-600">
                        <span>Free (orders over $100)</span>
                        <span className="font-medium">$0</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <RefreshCw size={20} className="text-gray-700 mb-3" />
                    <h4 className="font-medium text-gray-900 mb-2">Returns</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      We accept returns within 30 days of delivery. Items must
                      be unworn with tags attached.
                    </p>
                    <p className="text-xs text-gray-500">
                      Free return shipping on all domestic orders
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <Star size={32} className="mx-auto mb-3 text-gray-300" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  No reviews yet
                </h4>
                <p className="text-gray-500 mb-4">
                  Be the first to review this product
                </p>
                <button className="bg-black text-white px-6 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />

      {/* Animation keyframes */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ProductPage;
