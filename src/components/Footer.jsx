import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="text-2xl font-light mb-4">
              Yo<span className="text-red-600">Bazar</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Premium fashion for the modern individual.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4 text-gray-300">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  New Arrivals
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Best Sellers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Dresses
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Tops
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Bottoms
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-4 text-gray-300">Support</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Size Guide
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Order Tracking
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4 text-gray-300">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin size={16} />
                123 Fashion St, New York
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={16} />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={16} />
                hello@yobazar.com
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-800 mb-8"></div>

        {/* Payment & Trust Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Payment Methods */}
          <div>
            <div className="text-sm text-gray-400 mb-3">Secure Payment</div>
            <div className="flex gap-4">
              {/* Payment Logos */}
              <div className="bg-white text-black w-12 h-8 rounded flex items-center justify-center text-sm font-bold">
                VISA
              </div>
              <div className="bg-white text-black w-12 h-8 rounded flex items-center justify-center text-sm font-bold">
                MC
              </div>
              <div className="bg-white text-black w-12 h-8 rounded flex items-center justify-center text-sm font-bold">
                PP
              </div>
              <div className="bg-white text-black w-12 h-8 rounded flex items-center justify-center text-sm font-bold">
                AE
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="text-sm text-gray-400">
            <div className="flex flex-wrap gap-6">
              <span>✓ SSL Secure</span>
              <span>✓ 30-Day Returns</span>
              <span>✓ Free Shipping Over $100</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between text-sm text-gray-400">
            <div>
              © {new Date().getFullYear()} YoBazar. All rights reserved.
            </div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
