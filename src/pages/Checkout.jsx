import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiCreditCard, FiLock, FiCheck } from "react-icons/fi";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { formData, selectedCar, days, total } = location.state || {};

  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const validPromos = { DRIVE10: 10, EASY20: 20, VIP30: 30 };

  const discount = promoApplied ? total * (validPromos[promoCode] / 100) : 0;
  const finalTotal = total - discount;

  const formatCardNumber = function (value) {
    return value
      .replace(/\s/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim()
      .slice(0, 19);
  };

  const formatExpiry = function (value) {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1/$2")
      .slice(0, 5);
  };

  const handleCardChange = function (e) {
    const { name, value } = e.target;
    let formatted = value;
    if (name === "cardNumber") formatted = formatCardNumber(value);
    if (name === "expiry") formatted = formatExpiry(value);
    if (name === "cvv") formatted = value.slice(0, 4);
    setCardData(function (prev) {
      return { ...prev, [name]: formatted };
    });
  };

  const applyPromo = function () {
    if (validPromos[promoCode]) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code");
      setPromoApplied(false);
    }
  };

  const handlePayment = function () {
    setProcessing(true);
    setTimeout(function () {
      setProcessing(false);
      setSuccess(true);
    }, 3000);
  };

  if (!selectedCar) {
    return (
      <div className="min-h-screen bg-[#060810] pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🚗</div>
          <h2 className="text-white text-2xl font-bold mb-4">
            No booking found
          </h2>
          <button
            onClick={function () {
              navigate("/booking");
            }}
            className="px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-xl"
          >
            Start Booking
          </button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#060810] pt-24 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-[#0d1117] border border-[#00e5c3]/20 rounded-3xl p-12">
            <div className="w-20 h-20 bg-[#00e5c3]/10 border-2 border-[#00e5c3] rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <FiCheck className="text-[#00e5c3] text-3xl" />
            </div>
            <h2 className="text-3xl font-black text-white mb-4">
              Booking Confirmed!
            </h2>
            <p className="text-[#8892aa] mb-6">
              Your {selectedCar.name} has been booked successfully. A
              confirmation has been sent to {formData?.email}.
            </p>
            <div className="bg-[#131922] rounded-2xl p-4 mb-8 text-left">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#5a6480]">Booking ID</span>
                <span className="text-[#00e5c3] font-bold">
                  #DE{Math.floor(Math.random() * 90000) + 10000}
                </span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#5a6480]">Car</span>
                <span className="text-white">{selectedCar.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#5a6480]">Duration</span>
                <span className="text-white">{days} days</span>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span className="text-[#5a6480]">Total Paid</span>
                <span className="text-[#00e5c3]">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={function () {
                  window.print();
                }}
                className="w-full py-3 bg-[#131922] border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all duration-200"
              >
                🖨️ Print Receipt
              </button>
              <button
                onClick={function () {
                  navigate("/");
                }}
                className="w-full py-3 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-xl hover:shadow-lg hover:shadow-[#00e5c3]/25 transition-all duration-200"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">
            Secure <span className="text-[#00e5c3]">Checkout</span>
          </h1>
          <div className="flex items-center justify-center gap-2 text-[#5a6480] text-sm">
            <FiLock className="text-[#00e5c3]" />
            <span>Your payment is secured with 256-bit SSL encryption</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
              <FiCreditCard className="text-[#00e5c3]" />
              Payment Details
            </h2>

            {/* Demo notice */}
            <div className="bg-[#00e5c3]/5 border border-[#00e5c3]/20 rounded-xl p-3 mb-6 text-center">
              <p className="text-[#00e5c3] text-xs font-medium">
                🔒 Demo Mode — No real payment will be charged
              </p>
            </div>

            {/* Card preview */}
            <div className="bg-gradient-to-br from-[#1a1f2e] to-[#0d1117] border border-white/10 rounded-2xl p-6 mb-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#00e5c3]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#7b5cfa]/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-10 h-7 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md" />
                  <span className="text-white/40 text-sm font-bold">VISA</span>
                </div>
                <p className="text-white font-mono text-lg tracking-widest mb-4">
                  {cardData.cardNumber || "•••• •••• •••• ••••"}
                </p>
                <div className="flex justify-between">
                  <div>
                    <p className="text-white/40 text-xs mb-1">CARD HOLDER</p>
                    <p className="text-white text-sm font-medium">
                      {cardData.cardName || "YOUR NAME"}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-1">EXPIRES</p>
                    <p className="text-white text-sm font-medium">
                      {cardData.expiry || "MM/YY"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={cardData.cardNumber}
                  onChange={handleCardChange}
                  placeholder="1234 5678 9012 3456"
                  className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white font-mono text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  name="cardName"
                  value={cardData.cardName}
                  onChange={handleCardChange}
                  placeholder="John Doe"
                  className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiry"
                    value={cardData.expiry}
                    onChange={handleCardChange}
                    placeholder="MM/YY"
                    className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white font-mono text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                    CVV
                  </label>
                  <input
                    type="password"
                    name="cvv"
                    value={cardData.cvv}
                    onChange={handleCardChange}
                    placeholder="•••"
                    className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white font-mono text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Promo code */}
            <div className="mt-6">
              <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                Promo Code
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={promoCode}
                  onChange={function (e) {
                    setPromoCode(e.target.value.toUpperCase());
                  }}
                  placeholder="Enter promo code"
                  className="flex-1 bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                />
                <button
                  onClick={applyPromo}
                  className="px-5 py-3 bg-[#00e5c3]/10 border border-[#00e5c3]/30 text-[#00e5c3] font-bold text-sm rounded-xl hover:bg-[#00e5c3]/20 transition-all duration-200"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="text-green-400 text-xs mt-2">
                  ✓ Promo code applied! {validPromos[promoCode]}% discount
                </p>
              )}
              {promoError && (
                <p className="text-red-400 text-xs mt-2">✗ {promoError}</p>
              )}
              <p className="text-[#5a6480] text-xs mt-2">
                Try: DRIVE10, EASY20, VIP30
              </p>
            </div>

            <button
              onClick={handlePayment}
              disabled={processing}
              className={`mt-6 w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                processing
                  ? "bg-[#131922] text-[#5a6480] cursor-not-allowed"
                  : "bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-0.5"
              }`}
            >
              {processing ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#5a6480] border-t-white rounded-full animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <FiLock />
                  Pay ${finalTotal.toFixed(2)} Now
                </>
              )}
            </button>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-6">
                Order Summary
              </h3>
              <img
                src={selectedCar.image}
                alt={selectedCar.name}
                className="w-full h-44 object-cover rounded-xl mb-4"
                onError={function (e) {
                  e.target.src =
                    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80";
                }}
              />
              <h4 className="text-white font-bold text-lg">
                {selectedCar.name}
              </h4>
              <p className="text-[#5a6480] text-sm mb-6">
                {selectedCar.year} • {selectedCar.category}
              </p>

              <div className="space-y-3 border-t border-white/5 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#5a6480]">
                    Car rental ({days} days)
                  </span>
                  <span className="text-white">
                    ${selectedCar.price * days}
                  </span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400">
                      Discount ({validPromos[promoCode]}%)
                    </span>
                    <span className="text-green-400">
                      -${discount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-xl border-t border-white/5 pt-3">
                  <span className="text-white">Total</span>
                  <span className="text-[#00e5c3]">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                {[
                  "Free cancellation up to 24h before pickup",
                  "No hidden fees",
                  "24/7 roadside assistance",
                ].map(function (item) {
                  return (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#5a6480]"
                    >
                      <FiCheck className="text-[#00e5c3] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
