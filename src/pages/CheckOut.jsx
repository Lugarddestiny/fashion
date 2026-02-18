import React, { useState } from "react";
import {
  ArrowLeft,
  Lock,
  Truck,
  CreditCard,
  MapPin,
  User,
  Mail,
  Phone,
  ChevronRight,
  Shield,
  Package,
  Clock,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [sameAsShipping, setSameAsShipping] = useState(true);

  const [formData, setFormData] = useState({
    // Contact
    email: "",
    phone: "",

    // Shipping
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",

    // Billing
    billingFirstName: "",
    billingLastName: "",
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingZipCode: "",
    billingCountry: "US",

    // Payment
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",

    // Shipping Method
    shippingMethod: "standard",

    // Additional
    orderNotes: "",
    saveInfo: false,
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateStep = (stepNumber) => {
    const newErrors = {};

    if (stepNumber === 1) {
      if (!formData.email) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Email is invalid";

      if (!formData.phone) newErrors.phone = "Phone is required";

      if (!formData.firstName) newErrors.firstName = "First name is required";
      if (!formData.lastName) newErrors.lastName = "Last name is required";
      if (!formData.address) newErrors.address = "Address is required";
      if (!formData.city) newErrors.city = "City is required";
      if (!formData.state) newErrors.state = "State is required";
      if (!formData.zipCode) newErrors.zipCode = "ZIP code is required";
    }

    if (stepNumber === 2) {
      if (!formData.cardNumber)
        newErrors.cardNumber = "Card number is required";
      if (!formData.cardName) newErrors.cardName = "Name on card is required";
      if (!formData.expiry) newErrors.expiry = "Expiry date is required";
      if (!formData.cvv) newErrors.cvv = "CVV is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePreviousStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (validateStep(2)) {
      // Process order
      console.log("Order placed:", formData);
      navigate("/order-confirmation");
    }
  };

  // Calculate totals
  const subtotal = cartTotal;
  const shipping =
    formData.shippingMethod === "express"
      ? 15
      : formData.shippingMethod === "next-day"
        ? 25
        : 5;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-6 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/cart")}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl md:text-3xl font-light text-gray-900">
              Checkout
            </h1>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between max-w-2xl mx-auto mt-8">
            {[
              { number: 1, label: "Shipping", icon: <Truck size={16} /> },
              { number: 2, label: "Payment", icon: <CreditCard size={16} /> },
              { number: 3, label: "Review", icon: <Package size={16} /> },
            ].map((s) => (
              <div key={s.number} className="flex flex-col items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full text-sm transition-colors ${
                    step >= s.number
                      ? "bg-black text-white"
                      : step === s.number - 1
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {step > s.number ? "✓" : s.icon}
                </div>
                <span
                  className={`text-xs mt-2 ${
                    step >= s.number ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Forms - Left Column */}
          <div className="lg:w-2/3">
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <div className="space-y-6">
                {/* Contact Information */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-medium text-gray-900 flex items-center gap-2">
                      <User size={18} />
                      Contact Information
                    </h2>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors ${
                          errors.email
                            ? "border-red-500"
                            : "border-gray-200 focus:border-gray-400"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                          errors.phone
                            ? "border-red-500"
                            : "border-gray-200 focus:border-gray-400"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-medium text-gray-900 flex items-center gap-2">
                      <MapPin size={18} />
                      Shipping Address
                    </h2>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.firstName
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.firstName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.lastName
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.lastName}
                          </p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-sm text-gray-600 mb-1 block">
                          Company (Optional)
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-sm text-gray-600 mb-1 block">
                          Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Street address"
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.address
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.address && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.address}
                          </p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <input
                          type="text"
                          name="apartment"
                          value={formData.apartment}
                          onChange={handleInputChange}
                          placeholder="Apartment, suite, etc. (optional)"
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          City <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.city
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.city && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          State <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.state
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.state && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.state}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          ZIP Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.zipCode
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.zipCode && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.zipCode}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          Country
                        </label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                        >
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="UK">United Kingdom</option>
                          <option value="AU">Australia</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shipping Method */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-medium text-gray-900 flex items-center gap-2">
                      <Truck size={18} />
                      Shipping Method
                    </h2>
                  </div>

                  <div className="p-6">
                    <div className="space-y-3">
                      {[
                        {
                          id: "standard",
                          name: "Standard Shipping",
                          price: 5,
                          time: "5-7 business days",
                          description: "Free returns",
                        },
                        {
                          id: "express",
                          name: "Express Shipping",
                          price: 15,
                          time: "2-3 business days",
                          description: "Tracked delivery",
                        },
                        {
                          id: "next-day",
                          name: "Next Day Delivery",
                          price: 25,
                          time: "Tomorrow",
                          description: "Guaranteed next day",
                        },
                      ].map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                            formData.shippingMethod === method.id
                              ? "border-gray-900 bg-gray-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="shippingMethod"
                              value={method.id}
                              checked={formData.shippingMethod === method.id}
                              onChange={handleInputChange}
                              className="w-4 h-4 text-gray-900 mt-1"
                            />
                            <div>
                              <div className="font-medium text-gray-900">
                                {method.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {method.time}
                              </div>
                              <div className="text-xs text-gray-400 mt-1">
                                {method.description}
                              </div>
                            </div>
                          </div>
                          <div className="font-medium text-gray-900">
                            ${method.price}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Order Notes */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-medium text-gray-900">
                      Order Notes (Optional)
                    </h2>
                  </div>

                  <div className="p-6">
                    <textarea
                      name="orderNotes"
                      value={formData.orderNotes}
                      onChange={handleInputChange}
                      placeholder="Special instructions for delivery"
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                    />
                  </div>
                </div>

                {/* Continue Button */}
                <div className="flex justify-end">
                  <button
                    onClick={handleNextStep}
                    className="bg-black text-white px-8 py-4 rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center gap-2"
                  >
                    <span>Continue to Payment</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Information */}
            {step === 2 && (
              <div className="space-y-6">
                {/* Payment Method */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-medium text-gray-900 flex items-center gap-2">
                      <CreditCard size={18} />
                      Payment Method
                    </h2>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Card Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                          errors.cardNumber
                            ? "border-red-500"
                            : "border-gray-200 focus:border-gray-400"
                        }`}
                      />
                      {errors.cardNumber && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">
                        Name on Card <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        placeholder="As shown on card"
                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                          errors.cardName
                            ? "border-red-500"
                            : "border-gray-200 focus:border-gray-400"
                        }`}
                      />
                      {errors.cardName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.cardName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          Expiry Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.expiry
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.expiry && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.expiry}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                          CVV <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                            errors.cvv
                              ? "border-red-500"
                              : "border-gray-200 focus:border-gray-400"
                          }`}
                        />
                        {errors.cvv && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.cvv}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-4">
                      <img
                        src="https://raw.githubusercontent.com/muhammederdem/credit-card-form/master/src/assets/images/visa.png"
                        alt="Visa"
                        className="h-6"
                      />
                      <img
                        src="https://raw.githubusercontent.com/muhammederdem/credit-card-form/master/src/assets/images/mastercard.png"
                        alt="Mastercard"
                        className="h-6"
                      />
                      <img
                        src="https://raw.githubusercontent.com/muhammederdem/credit-card-form/master/src/assets/images/amex.png"
                        alt="Amex"
                        className="h-6"
                      />
                    </div>
                  </div>
                </div>

                {/* Billing Address */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-medium text-gray-900">
                      Billing Address
                    </h2>
                  </div>

                  <div className="p-6">
                    <label className="flex items-center gap-3 mb-4">
                      <input
                        type="checkbox"
                        checked={sameAsShipping}
                        onChange={(e) => setSameAsShipping(e.target.checked)}
                        className="w-4 h-4 text-gray-900 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        Same as shipping address
                      </span>
                    </label>

                    {!sameAsShipping && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <input
                            type="text"
                            name="billingFirstName"
                            value={formData.billingFirstName}
                            onChange={handleInputChange}
                            placeholder="First Name"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="billingLastName"
                            value={formData.billingLastName}
                            onChange={handleInputChange}
                            placeholder="Last Name"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <input
                            type="text"
                            name="billingAddress"
                            value={formData.billingAddress}
                            onChange={handleInputChange}
                            placeholder="Address"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="billingCity"
                            value={formData.billingCity}
                            onChange={handleInputChange}
                            placeholder="City"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="billingState"
                            value={formData.billingState}
                            onChange={handleInputChange}
                            placeholder="State"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="billingZipCode"
                            value={formData.billingZipCode}
                            onChange={handleInputChange}
                            placeholder="ZIP Code"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          />
                        </div>
                        <div>
                          <select
                            name="billingCountry"
                            value={formData.billingCountry}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                          >
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="UK">United Kingdom</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Save Info */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="saveInfo"
                      checked={formData.saveInfo}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-gray-900 rounded"
                    />
                    <span className="text-sm text-gray-700">
                      Save this information for next time
                    </span>
                  </label>
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={handlePreviousStep}
                    className="flex-1 border border-gray-300 text-gray-700 py-4 rounded-lg font-medium hover:border-gray-400 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-black text-white py-4 rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock size={18} />
                    <span>Place Order</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary - Right Column */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Items */}
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {item.color} • Size {item.size}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-gray-500">
                          Qty: {item.quantity}
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
                  />
                  <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
                    Apply
                  </button>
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
                <div className="flex justify-between text-base font-medium pt-3 border-t border-gray-100">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center gap-6 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Lock size={14} />
                    <span>Secure</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield size={14} />
                    <span>Protected</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>30-day returns</span>
                  </div>
                </div>
              </div>

              {/* Help Text */}
              <p className="text-xs text-gray-400 text-center mt-4">
                By placing your order, you agree to our Terms of Service and
                Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
