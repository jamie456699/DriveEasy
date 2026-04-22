import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiStar, FiUsers, FiHeart } from "react-icons/fi";
import { MdSpeed } from "react-icons/md";
import { BsFuelPump } from "react-icons/bs";
import { GiGearStick } from "react-icons/gi";

export default function CarCard({ car }) {
  const [wishlist, setWishlist] = useState(false);
  const [imgError, setImgError] = useState(false);

  const fallback =
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80";

  return (
    <div className="bg-[#0d1117] border border-white/5 rounded-2xl overflow-hidden group hover:border-[#00e5c3]/20 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#00e5c3]/10 transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={imgError ? fallback : car.image}
          alt={car.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              car.category === "Economy"
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : car.category === "SUV"
                  ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  : car.category === "Luxury"
                    ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
            }`}
          >
            {car.category}
          </span>
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => setWishlist(!wishlist)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#060810]/80 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:scale-110"
        >
          <FiHeart
            className={`text-sm transition-colors duration-200 ${wishlist ? "text-red-500 fill-current" : "text-white/60"}`}
          />
        </button>

        {/* Year badge */}
        <div className="absolute bottom-3 right-3">
          <span className="px-2 py-1 bg-[#00e5c3]/20 border border-[#00e5c3]/30 rounded-lg text-[#00e5c3] text-xs font-bold">
            {car.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Name & Rating */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-white font-bold text-lg leading-tight">
              {car.name}
            </h3>
            <p className="text-[#5a6480] text-xs mt-0.5">{car.year} Model</p>
          </div>
          <div className="flex items-center gap-1 bg-[#131922] rounded-lg px-2 py-1">
            <FiStar className="text-[#ffd93d] text-xs fill-current" />
            <span className="text-white text-xs font-bold">{car.rating}</span>
            <span className="text-[#5a6480] text-xs">({car.reviews})</span>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex flex-col items-center gap-1 bg-[#131922] rounded-xl p-2">
            <FiUsers className="text-[#00e5c3] text-sm" />
            <span className="text-white text-xs font-medium">{car.seats}</span>
            <span className="text-[#5a6480] text-xs">Seats</span>
          </div>
          <div className="flex flex-col items-center gap-1 bg-[#131922] rounded-xl p-2">
            <GiGearStick className="text-[#7b5cfa] text-sm" />
            <span className="text-white text-xs font-medium">
              {car.transmission.slice(0, 4)}
            </span>
            <span className="text-[#5a6480] text-xs">Trans</span>
          </div>
          <div className="flex flex-col items-center gap-1 bg-[#131922] rounded-xl p-2">
            <BsFuelPump className="text-[#ff6b6b] text-sm" />
            <span className="text-white text-xs font-medium">
              {car.fuel.slice(0, 6)}
            </span>
            <span className="text-[#5a6480] text-xs">Fuel</span>
          </div>
        </div>

        {/* Price & Book */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#5a6480] text-xs">From</span>
            <div className="flex items-baseline gap-1">
              <span className="text-[#00e5c3] text-2xl font-black">
                ${car.price}
              </span>
              <span className="text-[#5a6480] text-xs">/day</span>
            </div>
          </div>
          <Link
            to={`/booking?car=${car.id}`}
            className="px-5 py-2.5 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-0.5 transition-all duration-200"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
