import React, { useState, useEffect } from "react";
import { X, Mail, Tag } from "lucide-react";

const ExclusiveModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    // Show modal after user has been on page for 30 seconds
    const timer = setTimeout(() => setIsOpen(true), 30000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white shadow-2xl">
        {/* Header with accent */}
        <div className="h-2 bg-gradient-to-r from-gray-900 to-gray-600" />

        <div className="p-8">
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-gray-300 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>

          {/* Content */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-full mb-5">
              <Mail size={28} className="text-gray-700" />
            </div>

            <h2 className="text-2xl font-light text-gray-900 mb-3">
              Stay in the loop
            </h2>

            <p className="text-gray-500 text-sm max-w-sm mx-auto">
              Subscribe to receive updates on new arrivals, exclusive sales, and
              styling inspiration.
            </p>
          </div>

          {/* Offer */}
          <div className="bg-gray-50 p-6 mb-6">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Tag size={16} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">
                First purchase offer
              </span>
            </div>

            <div className="text-center">
              <span className="text-4xl font-light text-gray-900">10%</span>
              <span className="text-sm text-gray-500 ml-1">off</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full px-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-gray-400 transition-colors"
              required
            />

            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3 text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs text-gray-400 text-center mt-4">
            By subscribing, you agree to our privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExclusiveModal;
