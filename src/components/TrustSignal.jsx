import React from "react";
import { Truck, Users, Award, Shield, Star } from "lucide-react";

const TrustSignals = () => {
  const signals = [
    {
      icon: <Truck size={20} />,
      text: "Free Shipping",
      subtext: "Nationwide",
    },
    {
      icon: <Users size={20} />,
      text: "5,000+",
      subtext: "Customers",
    },
    {
      icon: <Award size={20} />,
      text: "Premium",
      subtext: "Quality",
    },
    {
      icon: <Shield size={20} />,
      text: "Secure",
      subtext: "Checkout",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Mobile: 4 boxes, Desktop: single row */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
          {/* Mobile Grid - 2x2 */}
          <div className="grid grid-cols-2 gap-6 md:hidden">
            {signals.map((signal, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl flex items-center gap-3"
              >
                {/* Icon */}
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 flex-shrink-0">
                  {signal.icon}
                </div>

                {/* Text */}
                <div>
                  <div className="font-medium text-gray-900 text-sm">
                    {signal.text}
                  </div>
                  <div className="text-xs text-gray-600">{signal.subtext}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Row */}
          <div className="hidden md:flex items-center justify-between">
            {signals.map((signal, index) => (
              <div
                key={index}
                className="flex items-center gap-4 flex-1 min-w-0"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-700 flex-shrink-0">
                  {signal.icon}
                </div>

                {/* Text */}
                <div>
                  <div className="text-lg font-medium text-gray-900">
                    {signal.text}
                  </div>
                  <div className="text-sm text-gray-600">{signal.subtext}</div>
                </div>

                {/* Vertical divider */}
                {index < signals.length - 1 && (
                  <div className="h-8 w-px bg-gray-300 ml-8 flex-shrink-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
