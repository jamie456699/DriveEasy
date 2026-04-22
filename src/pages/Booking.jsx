import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  FiCalendar,
  FiMapPin,
  FiUser,
  FiPhone,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { cars } from "../data/cars";

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const carId = searchParams.get("car");

  const [selectedCar, setSelectedCar] = useState(
    carId ? cars.find((c) => c.id === parseInt(carId)) : null,
  );
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    pickupLocation: "",
    dropoffLocation: "",
    pickupDate: "",
    returnDate: "",
    extras: [],
  });

  const extras = [
    { id: "insurance", label: "Full Insurance", price: 20 },
    { id: "gps", label: "GPS Navigation", price: 10 },
    { id: "driver", label: "Personal Driver", price: 50 },
    { id: "childSeat", label: "Child Seat", price: 8 },
    { id: "wifi", label: "Mobile WiFi", price: 12 },
  ];

  const getDays = function () {
    if (!formData.pickupDate || !formData.returnDate) return 0;
    const diff = new Date(formData.returnDate) - new Date(formData.pickupDate);
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const getExtrasTotal = function () {
    return formData.extras.reduce(function (sum, id) {
      const extra = extras.find(function (e) {
        return e.id === id;
      });
      return sum + (extra ? extra.price * getDays() : 0);
    }, 0);
  };

  const getTotal = function () {
    if (!selectedCar) return 0;
    return selectedCar.price * getDays() + getExtrasTotal();
  };

  const handleExtra = function (id) {
    setFormData(function (prev) {
      const exists = prev.extras.includes(id);
      return {
        ...prev,
        extras: exists
          ? prev.extras.filter(function (e) {
              return e !== id;
            })
          : [...prev.extras, id],
      };
    });
  };

  const handleChange = function (e) {
    setFormData(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = function () {
    navigate("/checkout", {
      state: { formData, selectedCar, days: getDays(), total: getTotal() },
    });
  };

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">
            Book Your <span className="text-[#00e5c3]">Car</span>
          </h1>
          <p className="text-[#8892aa]">
            Complete your reservation in just a few steps
          </p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map(function (s) {
            return (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    step >= s
                      ? "bg-[#00e5c3] text-[#060810]"
                      : "bg-[#131922] text-[#5a6480] border border-white/10"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-24 h-0.5 mx-2 transition-all duration-300 ${step > s ? "bg-[#00e5c3]" : "bg-white/10"}`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Step 1 - Select Car */}
            {step === 1 && (
              <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
                <h2 className="text-white font-bold text-xl mb-6">
                  Step 1: Select Your Car
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
                  {cars.map(function (car) {
                    return (
                      <div
                        key={car.id}
                        onClick={function () {
                          setSelectedCar(car);
                        }}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                          selectedCar?.id === car.id
                            ? "border-[#00e5c3] bg-[#00e5c3]/5"
                            : "border-white/5 hover:border-white/20"
                        }`}
                      >
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-16 h-12 object-cover rounded-lg"
                          onError={function (e) {
                            e.target.src =
                              "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&q=80";
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-semibold text-sm truncate">
                            {car.name}
                          </p>
                          <p className="text-[#5a6480] text-xs">
                            {car.category} • {car.year}
                          </p>
                          <p className="text-[#00e5c3] font-bold text-sm">
                            ${car.price}/day
                          </p>
                        </div>
                        {selectedCar?.id === car.id && (
                          <div className="w-5 h-5 rounded-full bg-[#00e5c3] flex items-center justify-center flex-shrink-0">
                            <span className="text-[#060810] text-xs">✓</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={function () {
                    if (selectedCar) setStep(2);
                  }}
                  disabled={!selectedCar}
                  className={`mt-6 w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                    selectedCar
                      ? "bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] hover:shadow-lg hover:shadow-[#00e5c3]/25"
                      : "bg-[#131922] text-[#5a6480] cursor-not-allowed"
                  }`}
                >
                  Continue <FiArrowRight />
                </button>
              </div>
            )}

            {/* Step 2 - Details */}
            {step === 2 && (
              <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
                <h2 className="text-white font-bold text-xl mb-6">
                  Step 2: Booking Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      name: "firstName",
                      label: "First Name",
                      type: "text",
                      icon: FiUser,
                      placeholder: "John",
                    },
                    {
                      name: "lastName",
                      label: "Last Name",
                      type: "text",
                      icon: FiUser,
                      placeholder: "Doe",
                    },
                    {
                      name: "email",
                      label: "Email Address",
                      type: "email",
                      icon: FiMail,
                      placeholder: "john@example.com",
                    },
                    {
                      name: "phone",
                      label: "Phone Number",
                      type: "tel",
                      icon: FiPhone,
                      placeholder: "+234 801 234 5678",
                    },
                  ].map(function (field) {
                    return (
                      <div key={field.name}>
                        <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                          {field.label}
                        </label>
                        <div className="relative">
                          <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480] text-sm" />
                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            className="w-full bg-[#131922] border border-white/5 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                          />
                        </div>
                      </div>
                    );
                  })}

                  <div>
                    <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                      Pickup Location
                    </label>
                    <div className="relative">
                      <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480] text-sm" />
                      <select
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        className="w-full bg-[#131922] border border-white/5 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                      >
                        <option value="">Select Location</option>
                        <option>Lagos Airport</option>
                        <option>Abuja Airport</option>
                        <option>Victoria Island</option>
                        <option>Lekki</option>
                        <option>Port Harcourt</option>
                        <option>Ikeja</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                      Drop-off Location
                    </label>
                    <div className="relative">
                      <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480] text-sm" />
                      <select
                        name="dropoffLocation"
                        value={formData.dropoffLocation}
                        onChange={handleChange}
                        className="w-full bg-[#131922] border border-white/5 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                      >
                        <option value="">Select Location</option>
                        <option>Lagos Airport</option>
                        <option>Abuja Airport</option>
                        <option>Victoria Island</option>
                        <option>Lekki</option>
                        <option>Port Harcourt</option>
                        <option>Ikeja</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480] text-sm" />
                      <input
                        type="date"
                        name="pickupDate"
                        value={formData.pickupDate}
                        onChange={handleChange}
                        className="w-full bg-[#131922] border border-white/5 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                      Return Date
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480] text-sm" />
                      <input
                        type="date"
                        name="returnDate"
                        value={formData.returnDate}
                        onChange={handleChange}
                        className="w-full bg-[#131922] border border-white/5 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Extras */}
                <div className="mb-6">
                  <h3 className="text-white font-bold mb-4">Add Extras</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {extras.map(function (extra) {
                      const selected = formData.extras.includes(extra.id);
                      return (
                        <div
                          key={extra.id}
                          onClick={function () {
                            handleExtra(extra.id);
                          }}
                          className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                            selected
                              ? "border-[#00e5c3] bg-[#00e5c3]/5"
                              : "border-white/5 hover:border-white/20"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${selected ? "bg-[#00e5c3] border-[#00e5c3]" : "border-white/20"}`}
                            >
                              {selected && (
                                <span className="text-[#060810] text-xs font-bold">
                                  ✓
                                </span>
                              )}
                            </div>
                            <span className="text-white text-sm font-medium">
                              {extra.label}
                            </span>
                          </div>
                          <span className="text-[#00e5c3] text-sm font-bold">
                            +${extra.price}/day
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={function () {
                      setStep(1);
                    }}
                    className="flex-1 py-4 rounded-xl font-bold text-sm bg-[#131922] text-white border border-white/10 hover:bg-white/5 transition-all duration-200"
                  >
                    Back
                  </button>
                  <button
                    onClick={function () {
                      if (getDays() > 0) setStep(3);
                    }}
                    className="flex-1 py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] hover:shadow-lg hover:shadow-[#00e5c3]/25 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    Continue <FiArrowRight />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 - Review */}
            {step === 3 && (
              <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
                <h2 className="text-white font-bold text-xl mb-6">
                  Step 3: Review & Confirm
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="bg-[#131922] rounded-xl p-4">
                    <h3 className="text-[#5a6480] text-xs uppercase tracking-wider mb-3">
                      Personal Details
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-[#5a6480]">Name: </span>
                        <span className="text-white">
                          {formData.firstName} {formData.lastName}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#5a6480]">Email: </span>
                        <span className="text-white">{formData.email}</span>
                      </div>
                      <div>
                        <span className="text-[#5a6480]">Phone: </span>
                        <span className="text-white">{formData.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#131922] rounded-xl p-4">
                    <h3 className="text-[#5a6480] text-xs uppercase tracking-wider mb-3">
                      Rental Details
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-[#5a6480]">Pickup: </span>
                        <span className="text-white">
                          {formData.pickupLocation}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#5a6480]">Drop-off: </span>
                        <span className="text-white">
                          {formData.dropoffLocation}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#5a6480]">From: </span>
                        <span className="text-white">
                          {formData.pickupDate}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#5a6480]">To: </span>
                        <span className="text-white">
                          {formData.returnDate}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#5a6480]">Duration: </span>
                        <span className="text-white">{getDays()} days</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={function () {
                      setStep(2);
                    }}
                    className="flex-1 py-4 rounded-xl font-bold text-sm bg-[#131922] text-white border border-white/10 hover:bg-white/5 transition-all duration-200"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] hover:shadow-lg hover:shadow-[#00e5c3]/25 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    Proceed to Payment <FiArrowRight />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-6">
                Order Summary
              </h3>

              {selectedCar ? (
                <div>
                  <img
                    src={selectedCar.image}
                    alt={selectedCar.name}
                    className="w-full h-40 object-cover rounded-xl mb-4"
                    onError={function (e) {
                      e.target.src =
                        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80";
                    }}
                  />
                  <h4 className="text-white font-bold">{selectedCar.name}</h4>
                  <p className="text-[#5a6480] text-sm mb-4">
                    {selectedCar.year} • {selectedCar.category}
                  </p>

                  <div className="space-y-3 border-t border-white/5 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5a6480]">
                        Car rental ({getDays()} days)
                      </span>
                      <span className="text-white">
                        ${selectedCar.price * getDays()}
                      </span>
                    </div>
                    {formData.extras.map(function (id) {
                      const extra = extras.find(function (e) {
                        return e.id === id;
                      });
                      return extra ? (
                        <div key={id} className="flex justify-between text-sm">
                          <span className="text-[#5a6480]">{extra.label}</span>
                          <span className="text-white">
                            ${extra.price * getDays()}
                          </span>
                        </div>
                      ) : null;
                    })}
                    <div className="flex justify-between font-bold text-lg border-t border-white/5 pt-3">
                      <span className="text-white">Total</span>
                      <span className="text-[#00e5c3]">${getTotal()}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-[#5a6480]">
                  <div className="text-4xl mb-3">🚗</div>
                  <p className="text-sm">Select a car to see pricing</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
