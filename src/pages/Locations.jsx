import React, { useState } from "react";
import { FiMapPin, FiPhone, FiClock, FiNavigation } from "react-icons/fi";
import { MdDirectionsCar } from "react-icons/md";
import { Link } from "react-router-dom";
import { locations } from "../data/cars";

const locationDetails = [
  {
    id: 1,
    name: "Lagos Airport",
    address: "Murtala Muhammed International Airport, Lagos",
    phone: "+234 801 234 5678",
    hours: "24 hours / 7 days",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    cars: 85,
    rating: 4.9,
    features: [
      "Airport Pickup",
      "24/7 Service",
      "Express Checkout",
      "VIP Lounge",
    ],
    color: "#00e5c3",
  },
  {
    id: 2,
    name: "Abuja Airport",
    address: "Nnamdi Azikiwe International Airport, Abuja",
    phone: "+234 802 345 6789",
    hours: "24 hours / 7 days",
    image:
      "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800&q=80",
    cars: 62,
    rating: 4.8,
    features: ["Airport Pickup", "24/7 Service", "Fast Track", "Concierge"],
    color: "#7b5cfa",
  },
  {
    id: 3,
    name: "Victoria Island",
    address: "123 Adeola Odeku Street, Victoria Island, Lagos",
    phone: "+234 803 456 7890",
    hours: "Mon-Sat: 7am - 9pm",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    cars: 94,
    rating: 5.0,
    features: [
      "Home Delivery",
      "Corporate Accounts",
      "Valet Service",
      "Premium Fleet",
    ],
    color: "#ff6b6b",
  },
  {
    id: 4,
    name: "Lekki",
    address: "45 Lekki-Epe Expressway, Lekki Phase 1, Lagos",
    phone: "+234 804 567 8901",
    hours: "Mon-Sun: 7am - 8pm",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    cars: 71,
    rating: 4.9,
    features: [
      "Island Delivery",
      "Weekend Specials",
      "Long Term Rates",
      "SUV Specialist",
    ],
    color: "#ffd93d",
  },
  {
    id: 5,
    name: "Port Harcourt",
    address: "Port Harcourt International Airport, Rivers State",
    phone: "+234 805 678 9012",
    hours: "24 hours / 7 days",
    image:
      "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=800&q=80",
    cars: 48,
    rating: 4.7,
    features: [
      "Airport Pickup",
      "Oil Sector Accounts",
      "24/7 Service",
      "Executive Fleet",
    ],
    color: "#00e5c3",
  },
  {
    id: 6,
    name: "Ikeja",
    address: "67 Allen Avenue, Ikeja GRA, Lagos",
    phone: "+234 806 789 0123",
    hours: "Mon-Sun: 6am - 10pm",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
    cars: 79,
    rating: 4.8,
    features: [
      "Mainland Hub",
      "Economy Fleet",
      "Corporate Rates",
      "Free Delivery",
    ],
    color: "#7b5cfa",
  },
];

export default function Locations() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6">
            Our <span className="text-[#00e5c3]">Locations</span>
          </h1>
          <p className="text-[#8892aa] text-xl max-w-2xl mx-auto">
            6 convenient pickup and drop-off locations across Nigeria
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            { value: "6", label: "Locations", icon: FiMapPin },
            { value: "439+", label: "Total Cars", icon: MdDirectionsCar },
            { value: "24/7", label: "Support", icon: FiClock },
            { value: "3", label: "Airport Hubs", icon: FiNavigation },
          ].map(function (stat, i) {
            return (
              <div
                key={i}
                className="bg-[#0d1117] border border-white/5 rounded-2xl p-5 text-center"
              >
                <stat.icon className="text-[#00e5c3] text-2xl mx-auto mb-2" />
                <p className="text-white font-black text-2xl">{stat.value}</p>
                <p className="text-[#5a6480] text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {locationDetails.map(function (loc) {
            return (
              <div
                key={loc.id}
                onClick={function () {
                  setSelected(selected === loc.id ? null : loc.id);
                }}
                className={`bg-[#0d1117] border rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 ${
                  selected === loc.id
                    ? "border-[#00e5c3]/40 shadow-2xl shadow-[#00e5c3]/10"
                    : "border-white/5 hover:border-white/20"
                }`}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    onError={function (e) {
                      e.target.src =
                        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent" />
                  <div className="absolute top-3 right-3 px-2 py-1 bg-[#060810]/80 backdrop-blur-sm rounded-lg border border-white/10">
                    <span className="text-[#ffd93d] text-xs font-bold">
                      ⭐ {loc.rating}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold border"
                      style={{
                        backgroundColor: loc.color + "20",
                        color: loc.color,
                        borderColor: loc.color + "40",
                      }}
                    >
                      {loc.cars} Cars Available
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-white font-black text-xl mb-1">
                    {loc.name}
                  </h3>
                  <div className="flex items-start gap-2 text-[#5a6480] text-sm mb-3">
                    <FiMapPin
                      className="text-[#00e5c3] flex-shrink-0 mt-0.5"
                      size={12}
                    />
                    <span>{loc.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#5a6480] text-sm mb-3">
                    <FiPhone
                      className="text-[#00e5c3] flex-shrink-0"
                      size={12}
                    />
                    <span>{loc.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#5a6480] text-sm mb-4">
                    <FiClock
                      className="text-[#00e5c3] flex-shrink-0"
                      size={12}
                    />
                    <span>{loc.hours}</span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {loc.features.map(function (feature, i) {
                      return (
                        <span
                          key={i}
                          className="px-2 py-1 bg-[#131922] border border-white/5 rounded-lg text-[#5a6480] text-xs"
                        >
                          {feature}
                        </span>
                      );
                    })}
                  </div>

                  {/* Expanded content */}
                  {selected === loc.id && (
                    <div className="border-t border-white/5 pt-4 mt-2">
                      <div className="grid grid-cols-2 gap-3">
                        <Link
                          to={"/booking?location=" + loc.name}
                          className="py-3 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-sm rounded-xl text-center hover:shadow-lg hover:shadow-[#00e5c3]/25 transition-all duration-200"
                          onClick={function (e) {
                            e.stopPropagation();
                          }}
                        >
                          Book Here
                        </Link>
                        <button
                          onClick={function (e) {
                            e.stopPropagation();
                            window.open(
                              "https://maps.google.com/?q=" +
                                encodeURIComponent(loc.address),
                              "_blank",
                            );
                          }}
                          className="py-3 bg-[#131922] border border-white/10 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-white/5 transition-all duration-200"
                        >
                          <FiNavigation size={14} />
                          Directions
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Home Delivery Banner */}
        <div className="bg-gradient-to-br from-[#0d1117] to-[#131922] border border-white/5 rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00e5c3]/5 via-transparent to-[#7b5cfa]/5" />
          <div className="relative z-10">
            <div className="text-5xl mb-4">🚗</div>
            <h2 className="text-white font-black text-3xl mb-3">
              We Also Deliver{" "}
              <span className="text-[#00e5c3]">To Your Door</span>
            </h2>
            <p className="text-[#8892aa] mb-8 max-w-2xl mx-auto">
              Can not make it to one of our locations? No problem! We offer home
              and office delivery anywhere in Lagos, Abuja and Port Harcourt for
              a small additional fee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
              >
                Book With Delivery
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
