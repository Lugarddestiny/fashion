import React, { useState } from "react";
import {
  X,
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
} from "lucide-react";

const ContactModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contactDetails = [
    {
      icon: <Mail size={20} />,
      title: "Email",
      details: ["hello@yobazar.com", "support@yobazar.com"],
      action: "mailto:hello@yobazar.com",
    },
    {
      icon: <Phone size={20} />,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      action: "tel:+15551234567",
    },
    {
      icon: <MapPin size={20} />,
      title: "Visit Us",
      details: ["123 Fashion Street", "New York, NY 10001"],
      action: "https://maps.google.com",
    },
    {
      icon: <Clock size={20} />,
      title: "Hours",
      details: ["Mon-Fri: 9AM-6PM", "Sat-Sun: 10AM-4PM"],
    },
  ];

  const socialLinks = [
    { icon: <Instagram size={20} />, name: "Instagram", url: "#" },
    { icon: <Facebook size={20} />, name: "Facebook", url: "#" },
  ];

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="text-gray-700 hover:text-red-600 transition-colors text-sm"
      >
        Contact
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-light text-gray-900">
                  Get in Touch
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-gray-600 text-sm mt-2">
                We're here to help you
              </p>
            </div>

            {/* Contact Details */}
            <div className="p-6 space-y-6">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-600 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">
                      {item.title}
                    </h4>
                    {item.details.map((detail, idx) => (
                      <div key={idx} className="text-gray-600 text-sm">
                        {item.action ? (
                          <a
                            href={item.action}
                            className="hover:text-red-600 transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="p-6 border-t border-gray-100">
              <h4 className="font-medium text-gray-900 mb-4">
                Connect With Us
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:border-red-600 hover:text-red-600 transition-colors"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
              <p className="text-center text-sm text-gray-600">
                We typically respond within 24 hours
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactModal;
