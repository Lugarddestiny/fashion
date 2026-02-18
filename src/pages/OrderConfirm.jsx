import React from "react";
import {
  CheckCircle,
  Package,
  Truck,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const OrderConfirmationPage = () => {
  const navigate = useNavigate();

  // In a real app, you'd get this from your order context/state
  const orderNumber =
    "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase();
  const orderDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Success Header */}
      <div className="pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-light text-gray-900 mb-3">
            Thank You for Your Order!
          </h1>

          <p className="text-gray-500 mb-4">
            A confirmation email has been sent to your email address.
          </p>

          <div className="inline-block bg-gray-100 rounded-lg px-6 py-3">
            <span className="text-sm text-gray-500 mr-2">Order Number:</span>
            <span className="font-mono font-medium text-gray-900">
              {orderNumber}
            </span>
          </div>

          <p className="text-sm text-gray-400 mt-4">Placed on {orderDate}</p>
        </div>
      </div>

      {/* Order Details */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={24} className="text-gray-700" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Order Confirmed</h3>
            <p className="text-sm text-gray-500">We've received your order</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck size={24} className="text-gray-700" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Processing</h3>
            <p className="text-sm text-gray-500">Preparing your items</p>
          </div>

          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={24} className="text-gray-700" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Email Sent</h3>
            <p className="text-sm text-gray-500">Check your inbox</p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Order Summary
          </h2>

          <div className="space-y-4 mb-6">
            {/* Sample items - in real app, these come from your cart/order */}
            <div className="flex gap-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-20 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=100"
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">
                  Premium Cotton Shirt
                </h4>
                <p className="text-sm text-gray-500">Size: M • Color: Black</p>
                <p className="text-sm font-medium text-gray-900 mt-1">$89.99</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-gray-100">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-900">$89.99</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className="text-gray-900">$5.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax</span>
              <span className="text-gray-900">$7.20</span>
            </div>
            <div className="flex justify-between text-base font-medium pt-3 border-t border-gray-100">
              <span className="text-gray-900">Total</span>
              <span className="text-gray-900">$102.19</span>
            </div>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Shipping Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Shipping Address</p>
              <p className="text-gray-900">
                John Doe
                <br />
                123 Main Street
                <br />
                New York, NY 10001
                <br />
                United States
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Shipping Method</p>
              <p className="text-gray-900">
                Standard Shipping (5-7 business days)
              </p>
              <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                <Clock size={14} />
                Estimated delivery: Mar 15-17, 2024
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/shop")}
            className="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
          >
            <span>Continue Shopping</span>
            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => window.print()}
            className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:border-gray-400 transition-colors"
          >
            Print Receipt
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderConfirmationPage;
