import React from "react";
import { Mail } from "lucide-react";

const Newsletter = () => {
  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail size={28} className="text-red-600" />
          </div>

          {/* Title */}
          <h3 className="text-3xl font-light text-gray-900 mb-3">
            Join Our Newsletter
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Get exclusive updates, early access to sales, and style inspiration
            delivered to your inbox.
          </p>

          {/* Form */}
          <div className="max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600"
                required
              />
              <button
                type="submit"
                className="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>

            {/* Privacy Note */}
            <p className="text-xs text-gray-500 mt-4">
              By subscribing, you agree to our Privacy Policy. Unsubscribe
              anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
