import React, { useState } from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import CarCard from "../components/CarCard";
import { cars, categories } from "../data/cars";

const priceRanges = [
  { label: "All Prices", min: 0, max: 9999 },
  { label: "$0 - $50/day", min: 0, max: 50 },
  { label: "$51 - $200/day", min: 51, max: 200 },
  { label: "$201 - $500/day", min: 201, max: 500 },
  { label: "$500+/day", min: 500, max: 9999 },
];

export default function Cars() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(priceRanges[0]);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = cars
    .filter(function (car) {
      const matchSearch = car.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || car.category === category;
      const matchPrice =
        car.price >= priceRange.min && car.price <= priceRange.max;
      return matchSearch && matchCategory && matchPrice;
    })
    .sort(function (a, b) {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">
            Our <span className="text-[#00e5c3]">Fleet</span>
          </h1>
          <p className="text-[#8892aa] max-w-2xl mx-auto">
            Browse our exclusive collection of 2025 premium vehicles
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480]" />
              <input
                type="text"
                placeholder="Search cars..."
                value={search}
                onChange={function (e) {
                  setSearch(e.target.value);
                }}
                className="w-full bg-[#131922] border border-white/5 rounded-xl pl-11 pr-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={function (e) {
                setCategory(e.target.value);
              }}
              className="bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
            >
              {categories.map(function (cat) {
                return <option key={cat}>{cat}</option>;
              })}
            </select>

            {/* Price Range */}
            <select
              onChange={function (e) {
                setPriceRange(priceRanges[e.target.value]);
              }}
              className="bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
            >
              {priceRanges.map(function (range, i) {
                return (
                  <option key={i} value={i}>
                    {range.label}
                  </option>
                );
              })}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={function (e) {
                setSortBy(e.target.value);
              }}
              className="bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
            >
              <option value="default">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map(function (cat) {
            return (
              <button
                key={cat}
                onClick={function () {
                  setCategory(cat);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  category === cat
                    ? "bg-[#00e5c3] text-[#060810] shadow-lg shadow-[#00e5c3]/25"
                    : "bg-[#0d1117] border border-white/10 text-[#8892aa] hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-[#5a6480] text-sm">
            Showing{" "}
            <span className="text-white font-bold">{filtered.length}</span>{" "}
            vehicles
          </p>
        </div>

        {/* Cars Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-white text-xl font-bold mb-2">No cars found</h3>
            <p className="text-[#5a6480]">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(function (car) {
              return <CarCard key={car.id} car={car} />;
            })}
          </div>
        )}
      </div>
    </div>
  );
}
