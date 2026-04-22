import React, { useState } from "react";
import { cars, categories } from "../data/cars";

export default function Calculator() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [category, setCategory] = useState("All");
  const [days, setDays] = useState(1);
  const [extras, setExtras] = useState([]);

  const extraOptions = [
    { id: "insurance", label: "Full Insurance", price: 20 },
    { id: "gps", label: "GPS Navigation", price: 10 },
    { id: "driver", label: "Personal Driver", price: 50 },
    { id: "childSeat", label: "Child Seat", price: 8 },
    { id: "wifi", label: "Mobile WiFi", price: 12 },
  ];

  const filteredCars =
    category === "All"
      ? cars
      : cars.filter(function (c) {
          return c.category === category;
        });

  const extrasTotal = extras.reduce(function (sum, id) {
    const extra = extraOptions.find(function (e) {
      return e.id === id;
    });
    return sum + (extra ? extra.price * days : 0);
  }, 0);

  const carTotal = selectedCar ? selectedCar.price * days : 0;
  const total = carTotal + extrasTotal;
  const tax = total * 0.075;
  const grandTotal = total + tax;

  const handleExtra = function (id) {
    setExtras(function (prev) {
      return prev.includes(id)
        ? prev.filter(function (e) {
            return e !== id;
          })
        : [...prev, id];
    });
  };

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">
            Price <span className="text-[#00e5c3]">Calculator</span>
          </h1>
          <p className="text-[#8892aa]">Calculate your rental cost instantly</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Inputs */}
          <div className="space-y-6">
            {/* Category Filter */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Select Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map(function (cat) {
                  return (
                    <button
                      key={cat}
                      onClick={function () {
                        setCategory(cat);
                        setSelectedCar(null);
                      }}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                        category === cat
                          ? "bg-[#00e5c3] text-[#060810]"
                          : "bg-[#131922] border border-white/10 text-[#8892aa] hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Car Selection */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Select Car</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {filteredCars.map(function (car) {
                  return (
                    <div
                      key={car.id}
                      onClick={function () {
                        setSelectedCar(car);
                      }}
                      className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                        selectedCar?.id === car.id
                          ? "border-[#00e5c3] bg-[#00e5c3]/5"
                          : "border-white/5 hover:border-white/20"
                      }`}
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-16 h-10 object-cover rounded-lg flex-shrink-0"
                        onError={function (e) {
                          e.target.src =
                            "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&q=80";
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-semibold text-sm truncate">
                          {car.name}
                        </p>
                        <p className="text-[#5a6480] text-xs">{car.category}</p>
                      </div>
                      <span className="text-[#00e5c3] font-bold text-sm flex-shrink-0">
                        ${car.price}/day
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Days Slider */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">
                Rental Duration:{" "}
                <span className="text-[#00e5c3]">
                  {days} {days === 1 ? "day" : "days"}
                </span>
              </h3>
              <input
                type="range"
                min="1"
                max="30"
                value={days}
                onChange={function (e) {
                  setDays(parseInt(e.target.value));
                }}
                className="w-full accent-[#00e5c3] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#5a6480] mt-2">
                <span>1 day</span>
                <span>15 days</span>
                <span>30 days</span>
              </div>
              <div className="grid grid-cols-5 gap-2 mt-4">
                {[1, 3, 7, 14, 30].map(function (d) {
                  return (
                    <button
                      key={d}
                      onClick={function () {
                        setDays(d);
                      }}
                      className={`py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                        days === d
                          ? "bg-[#00e5c3] text-[#060810]"
                          : "bg-[#131922] text-[#5a6480] hover:text-white border border-white/5"
                      }`}
                    >
                      {d}d
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Extras */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Add Extras</h3>
              <div className="space-y-3">
                {extraOptions.map(function (extra) {
                  const selected = extras.includes(extra.id);
                  return (
                    <div
                      key={extra.id}
                      onClick={function () {
                        handleExtra(extra.id);
                      }}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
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
                        <span className="text-white text-sm">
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
          </div>

          {/* Right - Summary */}
          <div>
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 sticky top-24">
              <h3 className="text-white font-bold text-xl mb-6">
                Price Breakdown
              </h3>

              {selectedCar ? (
                <div>
                  <div className="flex items-center gap-4 p-4 bg-[#131922] rounded-xl mb-6">
                    <img
                      src={selectedCar.image}
                      alt={selectedCar.name}
                      className="w-20 h-14 object-cover rounded-lg"
                      onError={function (e) {
                        e.target.src =
                          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&q=80";
                      }}
                    />
                    <div>
                      <p className="text-white font-bold">{selectedCar.name}</p>
                      <p className="text-[#5a6480] text-sm">
                        {selectedCar.year} • {selectedCar.category}
                      </p>
                      <p className="text-[#00e5c3] font-bold">
                        ${selectedCar.price}/day
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5a6480]">
                        Car rental ({days} days)
                      </span>
                      <span className="text-white font-medium">
                        ${carTotal}
                      </span>
                    </div>
                    {extras.map(function (id) {
                      const extra = extraOptions.find(function (e) {
                        return e.id === id;
                      });
                      return extra ? (
                        <div key={id} className="flex justify-between text-sm">
                          <span className="text-[#5a6480]">
                            {extra.label} ({days} days)
                          </span>
                          <span className="text-white font-medium">
                            ${extra.price * days}
                          </span>
                        </div>
                      ) : null;
                    })}
                    <div className="flex justify-between text-sm border-t border-white/5 pt-3">
                      <span className="text-[#5a6480]">Subtotal</span>
                      <span className="text-white font-medium">${total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5a6480]">Tax (7.5%)</span>
                      <span className="text-white font-medium">
                        ${tax.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xl font-black border-t border-white/5 pt-3">
                      <span className="text-white">Total</span>
                      <span className="text-[#00e5c3]">
                        ${grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Per day breakdown */}
                  <div className="bg-[#131922] rounded-xl p-4 mb-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-[#5a6480] text-xs mb-1">Per Day</p>
                        <p className="text-white font-bold">
                          ${(grandTotal / days).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#5a6480] text-xs mb-1">Per Week</p>
                        <p className="text-white font-bold">
                          ${((grandTotal / days) * 7).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#5a6480] text-xs mb-1">
                          Total Days
                        </p>
                        <p className="text-[#00e5c3] font-bold">{days}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={function () {
                      window.location.href = "/booking?car=" + selectedCar.id;
                    }}
                    className="block w-full py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-sm rounded-xl text-center hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {"Book This Car — $" + grandTotal.toFixed(2)}
                  </button>
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🚗</div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Select a car
                  </h3>
                  <p className="text-[#5a6480] text-sm">
                    Choose a car from the left to calculate your rental cost
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
