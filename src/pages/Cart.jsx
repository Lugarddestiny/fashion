import React, { useState } from "react";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  Shield,
  Truck,
  Lock,
  ChevronRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [shippingMethod, setShippingMethod] = useState("standard");

  // Calculate totals
  const subtotal = cartTotal;
  const shipping =
    shippingMethod === "express" ? 15 : shippingMethod === "next-day" ? 25 : 5;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax - (promoApplied ? subtotal * 0.1 : 0);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "WELCOME10") {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const handleContinueShopping = () => {
    navigate("/shop");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="bg-white rounded-2xl p-12 max-w-lg mx-auto">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart size={40} className="text-gray-400" />
              </div>
              <h2 className="text-2xl font-light text-gray-900 mb-3">
                Your cart is empty
              </h2>
              <p className="text-gray-500 mb-8">
                Looks like you haven't added anything to your cart yet.
              </p>
              <button
                onClick={handleContinueShopping}
                className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-lg hover:bg-red-600 transition-colors"
              >
                Continue Shopping
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-light text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-500">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in
            your cart
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items - Left Column */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Cart Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-gray-100 bg-gray-50 text-sm font-medium text-gray-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Cart Items */}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="p-6 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col md:grid md:grid-cols-12 md:gap-4 gap-4">
                    {/* Product Info */}
                    <div className="md:col-span-6 flex gap-4">
                      <div className="w-20 h-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2">
                          {item.color} • Size {item.size}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-1 text-sm text-gray-400 hover:text-red-600 transition-colors md:hidden"
                        >
                          <Trash2 size={14} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                      <span className="text-sm text-gray-500 md:hidden">
                        Price:
                      </span>
                      <span className="font-medium text-gray-900">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-center">
                      <span className="text-sm text-gray-500 md:hidden">
                        Quantity:
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              Math.max(1, item.quantity - 1),
                            )
                          }
                          className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                      <span className="text-sm text-gray-500 md:hidden">
                        Total:
                      </span>
                      <span className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="hidden md:block text-gray-400 hover:text-red-600 transition-colors ml-4"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <div className="p-6 bg-gray-50">
                <button
                  onClick={handleContinueShopping}
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors group"
                >
                  <ChevronRight
                    size={16}
                    className="rotate-180 group-hover:-translate-x-1 transition-transform"
                  />
                  <span>Continue Shopping</span>
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary - Right Column */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="text-sm text-gray-600 mb-2 block">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
                  />
                  <button
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      promoApplied
                        ? "bg-green-100 text-green-700 cursor-default"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {promoApplied ? "Applied" : "Apply"}
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-xs text-green-600 mt-2">
                    10% discount applied!
                  </p>
                )}
              </div>

              {/* Shipping Method */}
              <div className="mb-6">
                <label className="text-sm text-gray-600 mb-2 block">
                  Shipping Method
                </label>
                <div className="space-y-2">
                  {[
                    {
                      id: "standard",
                      label: "Standard Shipping",
                      price: 5,
                      time: "5-7 business days",
                    },
                    {
                      id: "express",
                      label: "Express Shipping",
                      price: 15,
                      time: "2-3 business days",
                    },
                    {
                      id: "next-day",
                      label: "Next Day Delivery",
                      price: 25,
                      time: "1 business day",
                    },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                        shippingMethod === method.id
                          ? "border-gray-900 bg-gray-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value={method.id}
                          checked={shippingMethod === method.id}
                          onChange={(e) => setShippingMethod(e.target.value)}
                          className="w-4 h-4 text-gray-900 focus:ring-gray-900"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {method.label}
                          </div>
                          <div className="text-xs text-gray-500">
                            {method.time}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        ${method.price}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-gray-900">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax (8%)</span>
                  <span className="text-gray-900">${tax.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount (10%)</span>
                    <span>-${(subtotal * 0.1).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-medium pt-3 border-t border-gray-100">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-black text-white py-4 rounded-lg font-medium hover:bg-red-600 transition-colors mt-6 flex items-center justify-center gap-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center gap-6 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Lock size={14} />
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield size={14} />
                    <span>Buyer Protection</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Truck size={14} />
                    <span>Free Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CartPage;
