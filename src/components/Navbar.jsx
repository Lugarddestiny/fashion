import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  // State declarations
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const cartRef = useRef(null);
  const dropdownRef = useRef(null);
  const dropdownTimerRef = useRef(null);

  // Handle scroll to show/hide navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close cart when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setShowCart(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Handle mouse enter for dropdown
  const handleMouseEnter = (label) => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }
    setActiveDropdown(label);
  };

  // Handle mouse leave with delay
  const handleMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  // Navigation links
  const navLinks = [
    {
      label: "Shop",
      path: "/shop",
      dropdown: [
        { name: "All Products", path: "/shop" },
        { name: "Men", path: "/shop/men" },
        { name: "Women", path: "/shop/women" },
        { name: "Unisex", path: "/shop/unisex" },
        { name: "New Arrivals", path: "/collections/new-arrivals" },
        { name: "Bags", path: "/categories/bags" },
        { name: "Accessories", path: "/categories/accessories" },
      ],
    },
    {
      label: "Collections",
      path: "/collections",
      dropdown: [
        { name: "Spring Edit", path: "/collections/spring-edit" },
        { name: "Summer Capsule", path: "/collections/summer-2024" },
        { name: "Winter Essentials", path: "/collections/winter-essentials" },
        { name: "Evening Wear", path: "/collections/evening-wear" },
        { name: "Work Essentials", path: "/collections/work-essentials" },
        { name: "Casual Wear", path: "/collections/casual" },
      ],
    },
    {
      label: "Contact",
      path: "#",
      isModal: true,
    },
  ];

  // Handle navigation clicks
  const handleNavClick = (link) => {
    if (link.isModal) {
      setShowContact(true);
      setActiveDropdown(null);
      return;
    }

    if (link.path) {
      navigate(link.path);
    }

    setActiveDropdown(null);
    setMobileMenu(false);
  };

  // Handle dropdown item click
  const handleDropdownItemClick = (item) => {
    navigate(item.path);
    setActiveDropdown(null);
    setMobileMenu(false);
  };

  // Handle navigation
  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenu(false);
    setShowCart(false);
  };

  return (
    <>
      {/* Main Navigation */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 transform ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${lastScrollY > 100 ? "bg-white shadow-lg" : "bg-gradient-to-b from-black/40 to-transparent backdrop-blur-sm"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-between h-20 relative">
            {/* Left Navigation */}
            <div className="flex items-center gap-10" ref={dropdownRef}>
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() =>
                    link.dropdown && handleMouseEnter(link.label)
                  }
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onClick={() => handleNavClick(link)}
                    className={`flex items-center gap-2 font-sans font-base uppercase tracking-widest transition-all duration-300 ${
                      lastScrollY > 100
                        ? "text-gray-800 hover:text-red-600"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {link.dropdown && (
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ${
                          activeDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {link.dropdown && activeDropdown === link.label && (
                    <div
                      className="absolute top-full left-0 mt-2 min-w-56 bg-white shadow-2xl border border-gray-100 rounded-lg py-3 z-50"
                      onMouseEnter={() => handleMouseEnter(link.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {link.dropdown.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => handleDropdownItemClick(item)}
                          className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors group"
                        >
                          <span className="group-hover:pl-2 transition-all duration-300">
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Center Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <button
                onClick={() => handleNavigation("/")}
                className={`font-serif text-3xl tracking-tight transition-all duration-500 ${
                  lastScrollY > 100 ? "text-gray-900" : "text-white"
                }`}
              >
                NARA
              </button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-8">
              <button
                onClick={() => setShowSearch(true)}
                className={`transition-colors hover:scale-110 ${
                  lastScrollY > 100
                    ? "text-gray-800 hover:text-red-600"
                    : "text-white hover:text-red-400"
                }`}
              >
                <Search size={20} />
              </button>

              <button
                onClick={() => handleNavigation("/wishlist")}
                className={`transition-colors hover:scale-110 ${
                  lastScrollY > 100
                    ? "text-gray-800 hover:text-red-600"
                    : "text-white hover:text-red-400"
                }`}
              >
                <Heart size={20} />
              </button>

              {/* Cart */}
              <div className="relative" ref={cartRef}>
                <button
                  onClick={() => setShowCart(!showCart)}
                  className={`relative transition-colors hover:scale-110 ${
                    lastScrollY > 100
                      ? "text-gray-800 hover:text-red-600"
                      : "text-white hover:text-red-400"
                  }`}
                >
                  <ShoppingCart size={20} />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                      {cartItems.length}
                    </span>
                  )}
                </button>
              </div>

              <button
                onClick={() => handleNavigation("/account")}
                className={`transition-colors hover:scale-110 ${
                  lastScrollY > 100
                    ? "text-gray-800 hover:text-red-600"
                    : "text-white hover:text-red-400"
                }`}
              >
                <User size={20} />
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center justify-between h-16">
            <button
              onClick={() => setMobileMenu(true)}
              className={`transition-colors ${lastScrollY > 100 ? "text-gray-900" : "text-white"}`}
            >
              <Menu size={24} />
            </button>

            <button
              onClick={() => handleNavigation("/")}
              className={`font-serif text-xl ${lastScrollY > 100 ? "text-gray-900" : "text-white"}`}
            >
              NARA
            </button>

            <button
              onClick={() => setShowCart(!showCart)}
              className={`relative transition-colors ${lastScrollY > 100 ? "text-gray-900" : "text-white"}`}
            >
              <ShoppingCart size={22} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Modal - Moved below navbar and fixed */}
      {showCart && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowCart(false)}
          />
          <div
            ref={cartRef}
            className="fixed top-20 right-4 w-96 max-w-[calc(100vw-2rem)] bg-white shadow-2xl border border-gray-100 rounded-xl overflow-hidden z-50 max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 bg-gray-50 sticky top-0">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Your Cart</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {cartItems.length}{" "}
                    {cartItems.length === 1 ? "item" : "items"}
                  </p>
                </div>
                <button
                  onClick={() => setShowCart(false)}
                  className="text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Items List */}
            <div className="max-h-96 overflow-y-auto">
              {cartItems.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <ShoppingCart size={24} className="text-gray-400" />
                  </div>
                  <p className="text-gray-500">Your cart is empty</p>
                  <button
                    onClick={() => {
                      setShowCart(false);
                      handleNavigation("/shop");
                    }}
                    className="mt-4 text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-6 border-b border-gray-100 hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex gap-4">
                      <div className="w-16 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900 text-sm mb-1">
                              {item.name}
                            </h4>
                            <p className="text-xs text-gray-500">
                              {item.color} • Size {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors ml-2"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  Math.max(1, item.quantity - 1),
                                )
                              }
                              className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="text-sm font-medium text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 bg-gray-50 sticky bottom-0">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-sm text-gray-600">Subtotal</div>
                  <div className="text-lg font-medium text-gray-900">
                    ${cartTotal.toFixed(2)}
                  </div>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => handleNavigation("/checkout")}
                    className="w-full bg-black text-white py-3.5 text-sm font-medium rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 group"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                  <button
                    onClick={() => {
                      setShowCart(false);
                      handleNavigation("/cart");
                    }}
                    className="w-full border border-gray-300 text-gray-700 py-3.5 text-sm font-medium rounded-lg hover:border-gray-400 transition-colors"
                  >
                    View Cart
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Search Modal */}
      {showSearch && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowSearch(false)}
          />
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white rounded-xl shadow-2xl z-50 p-6 mx-4">
            <div className="flex items-center justify-between mb-4">
              <input
                type="text"
                placeholder="Search for products, collections..."
                className="w-full text-xl outline-none placeholder-gray-300"
                autoFocus
              />
              <button
                onClick={() => setShowSearch(false)}
                className="text-gray-400 hover:text-gray-700 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="text-sm text-gray-500 mb-4">Popular searches</div>
            <div className="flex flex-wrap gap-2">
              {[
                "Silk Dresses",
                "Wool Blazers",
                "Cashmere",
                "Linen",
                "Leather Bags",
              ].map((term) => (
                <button
                  key={term}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                  onClick={() => {
                    setShowSearch(false);
                    handleNavigation(`/search?q=${term}`);
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Mobile Menu */}
      {mobileMenu && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setMobileMenu(false)}
          />
          <div className="fixed top-0 left-0 h-full w-80 bg-white z-50 overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="font-serif text-xl text-gray-900">NARA</div>
                <button
                  onClick={() => setMobileMenu(false)}
                  className="text-gray-400 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation */}
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <div
                    key={link.label}
                    className="border-b border-gray-100 last:border-0"
                  >
                    {link.dropdown ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileDropdown(
                              mobileDropdown === link.label ? null : link.label,
                            )
                          }
                          className="w-full flex items-center justify-between py-4 text-left text-gray-900 hover:text-red-600 transition-colors"
                        >
                          <span className="font-medium">{link.label}</span>
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-300 ${
                              mobileDropdown === link.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {mobileDropdown === link.label && (
                          <div className="pb-4 pl-4 space-y-2">
                            {link.dropdown.map((item) => (
                              <button
                                key={item.name}
                                onClick={() => handleDropdownItemClick(item)}
                                className="block w-full text-left py-2 text-gray-600 hover:text-red-600 transition-colors text-sm"
                              >
                                {item.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <button
                        onClick={() => handleNavClick(link)}
                        className="w-full flex items-center justify-between py-4 text-left text-gray-900 hover:text-red-600 transition-colors"
                      >
                        <span className="font-medium">{link.label}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Account Section */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <User size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Account</div>
                    <button
                      onClick={() => {
                        setMobileMenu(false);
                        handleNavigation("/account");
                      }}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      Sign in / Register
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Contact Modal */}
      {showContact && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setShowContact(false)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-serif text-gray-900">
                    Contact Us
                  </h3>
                  <button
                    onClick={() => setShowContact(false)}
                    className="text-gray-400 hover:text-gray-700 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
                <p className="text-gray-600 mt-2 text-sm">
                  We'd love to hear from you
                </p>
              </div>

              {/* Contact Info */}
              <div className="p-6">
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">
                        Our Store
                      </h4>
                      <p className="text-gray-600 text-sm">
                        123 Fashion Avenue
                        <br />
                        New York, NY 10001
                        <br />
                        United States
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone size={20} className="text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Phone</h4>
                      <p className="text-gray-600 text-sm">+1 (555) 123-4567</p>
                      <p className="text-gray-500 text-xs mt-1">
                        Mon-Fri: 9am-6pm EST
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail size={20} className="text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Email</h4>
                      <p className="text-gray-600 text-sm">
                        hello@nara-fashion.com
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">
                        Store Hours
                      </h4>
                      <div className="text-gray-600 text-sm space-y-1">
                        <p>Monday - Friday: 10am - 8pm</p>
                        <p>Saturday: 10am - 7pm</p>
                        <p>Sunday: 11am - 6pm</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="text-gray-500 text-sm text-center">
                    Visit our store or contact us for personal styling sessions
                  </p>
                  <button
                    onClick={() => setShowContact(false)}
                    className="w-full mt-6 bg-black text-white py-3 rounded-lg font-medium hover:bg-red-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
