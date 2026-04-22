import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiStar,
  FiShield,
  FiClock,
  FiMapPin,
} from "react-icons/fi";
import { MdDirectionsCar, MdSpeed, MdSupportAgent } from "react-icons/md";
import HeroScene from "../components/HeroScene";
import CarCard from "../components/CarCard";
import { cars, testimonials } from "../data/cars";

const stats = [
  { value: "500+", label: "Premium Cars", icon: MdDirectionsCar },
  { value: "10K+", label: "Happy Clients", icon: FiStar },
  { value: "6", label: "Locations", icon: FiMapPin },
  { value: "24/7", label: "Support", icon: MdSupportAgent },
];

const features = [
  {
    icon: FiShield,
    title: "Fully Insured",
    description:
      "All our vehicles come with comprehensive insurance coverage for your peace of mind.",
    color: "#00e5c3",
  },
  {
    icon: MdSpeed,
    title: "Latest Models",
    description:
      "Drive the newest 2025 models from the world's most prestigious manufacturers.",
    color: "#7b5cfa",
  },
  {
    icon: FiClock,
    title: "24/7 Support",
    description:
      "Our dedicated team is available around the clock to assist you whenever you need.",
    color: "#ff6b6b",
  },
  {
    icon: FiMapPin,
    title: "Multiple Locations",
    description:
      "Pick up and drop off at any of our 6 convenient locations across Nigeria.",
    color: "#ffd93d",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [searchData, setSearchData] = useState({
    location: "",
    pickupDate: "",
    returnDate: "",
    category: "All",
  });

  const categories = ["All", "Economy", "SUV", "Luxury", "Sports"];
  const featuredCars =
    activeCategory === "All"
      ? cars.slice(0, 8)
      : cars.filter((c) => c.category === activeCategory).slice(0, 8);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#060810]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060810]/30 via-transparent to-[#060810] z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060810]/60 via-transparent to-[#060810]/60 z-10" />

        {/* Hero content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#00e5c3]/10 border border-[#00e5c3]/20 rounded-full text-[#00e5c3] text-sm font-medium mb-6 animate-pulse">
            <span className="w-2 h-2 bg-[#00e5c3] rounded-full" />
            Premium Car Rental Service in Nigeria
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight tracking-tight">
            Drive Your
            <span className="block bg-gradient-to-r from-[#00e5c3] via-[#7b5cfa] to-[#00e5c3] bg-clip-text text-transparent animate-pulse">
              Dream Car
            </span>
            Today
          </h1>

          <p className="text-lg md:text-xl text-[#8892aa] mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience the ultimate in luxury, performance and comfort with our
            exclusive fleet of 2025 premium vehicles. From economy to exotic —
            we have the perfect car for every occasion.
          </p>

          {/* Search bar */}
          <div className="bg-[#0d1117]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 mb-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#5a6480] uppercase tracking-wider px-1">
                  Location
                </label>
                <select
                  value={searchData.location}
                  onChange={(e) =>
                    setSearchData({ ...searchData, location: e.target.value })
                  }
                  className="bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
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
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#5a6480] uppercase tracking-wider px-1">
                  Pick Up Date
                </label>
                <input
                  type="date"
                  value={searchData.pickupDate}
                  onChange={(e) =>
                    setSearchData({ ...searchData, pickupDate: e.target.value })
                  }
                  className="bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#5a6480] uppercase tracking-wider px-1">
                  Return Date
                </label>
                <input
                  type="date"
                  value={searchData.returnDate}
                  onChange={(e) =>
                    setSearchData({ ...searchData, returnDate: e.target.value })
                  }
                  className="bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#5a6480] uppercase tracking-wider px-1">
                  Category
                </label>
                <Link
                  to="/cars"
                  className="bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-sm rounded-xl px-4 py-3 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#00e5c3]/25 transition-all duration-200"
                >
                  Search Cars <FiArrowRight />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-[#5a6480]">
            <span className="flex items-center gap-2">
              <FiShield className="text-[#00e5c3]" /> Fully Insured
            </span>
            <span className="flex items-center gap-2">
              <FiClock className="text-[#00e5c3]" /> 24/7 Support
            </span>
            <span className="flex items-center gap-2">
              <MdDirectionsCar className="text-[#00e5c3]" /> 2025 Models
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#5a6480]">
          <span className="text-xs uppercase tracking-widest">Scroll Down</span>
          <div className="w-5 h-8 border border-[#5a6480]/30 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-[#00e5c3] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="w-12 h-12 rounded-2xl bg-[#00e5c3]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#00e5c3]/20 transition-colors duration-300">
                  <stat.icon className="text-[#00e5c3] text-xl" />
                </div>
                <div className="text-3xl lg:text-4xl font-black text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-[#5a6480] text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
              Our <span className="text-[#00e5c3]">Fleet</span>
            </h2>
            <p className="text-[#8892aa] max-w-2xl mx-auto">
              Choose from our exclusive collection of 2025 premium vehicles
              across all categories
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[#00e5c3] text-[#060810] shadow-lg shadow-[#00e5c3]/25"
                    : "bg-[#0d1117] border border-white/10 text-[#8892aa] hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#7b5cfa] text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
            >
              View All Cars <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-[#0d1117]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
              Why Choose <span className="text-[#00e5c3]">DriveEasy</span>
            </h2>
            <p className="text-[#8892aa] max-w-2xl mx-auto">
              We set the standard for premium car rental in Nigeria
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 hover:border-[#00e5c3]/20 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300"
                  style={{ backgroundColor: feature.color + "20" }}
                >
                  <feature.icon
                    style={{ color: feature.color }}
                    className="text-xl"
                  />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#5a6480] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            What Our <span className="text-[#00e5c3]">Clients Say</span>
          </h2>
          <p className="text-[#8892aa] mb-12">
            Real experiences from our valued customers
          </p>

          <div className="bg-[#0d1117] border border-white/5 rounded-3xl p-8 lg:p-12 relative">
            <div className="text-6xl text-[#00e5c3]/20 font-serif absolute top-6 left-8">
              "
            </div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00e5c3] to-[#7b5cfa] flex items-center justify-center mx-auto mb-4 border-2 border-[#00e5c3]/30">
              <span className="text-[#060810] text-2xl font-black">
                {testimonials[currentTestimonial].name.charAt(0)}
              </span>
            </div>
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(testimonials[currentTestimonial].rating)].map(
                (_, i) => (
                  <FiStar key={i} className="text-[#ffd93d] fill-current" />
                ),
              )}
            </div>
            <p className="text-white text-lg leading-relaxed mb-6 italic">
              "{testimonials[currentTestimonial].review}"
            </p>
            <div>
              <div className="text-white font-bold">
                {testimonials[currentTestimonial].name}
              </div>
              <div className="text-[#5a6480] text-sm">
                {testimonials[currentTestimonial].role}
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentTestimonial
                      ? "w-6 bg-[#00e5c3]"
                      : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-[#0d1117] to-[#131922] border border-white/5 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00e5c3]/5 via-transparent to-[#7b5cfa]/5" />
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
                Ready to <span className="text-[#00e5c3]">Drive?</span>
              </h2>
              <p className="text-[#8892aa] mb-8 text-lg">
                Book your dream car today and experience the DriveEasy
                difference
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/cars"
                  className="px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
                >
                  Browse Cars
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
      </section>
    </div>
  );
}
